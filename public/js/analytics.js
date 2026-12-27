(function () {
  var defaultPurchaseValue = 2000;
  var seenPurchases = {};
  var lastCheckout = 0;

  function language() {
    var lang = (document.documentElement.getAttribute('lang') || 'es').toLowerCase();
    return lang.indexOf('en') === 0 ? 'en' : 'es';
  }

  function send(name, params) {
    if (typeof gtag !== 'function') return;
    var payload = {
      page_location: window.location.href,
      language: language(),
    };
    if (params) {
      for (var key in params) {
        if (Object.prototype.hasOwnProperty.call(params, key)) payload[key] = params[key];
      }
    }
    gtag('event', name, payload);
  }

  function beginCheckout() {
    var now = Date.now();
    if (now - lastCheckout < 15000) return;
    lastCheckout = now;
    send('begin_checkout');
  }

  function purchase(orderId, amount) {
    if (!orderId) return;
    var id = String(orderId);
    if (seenPurchases[id]) return;
    seenPurchases[id] = true;
    var value = Number(amount);
    if (!(value > 0)) value = defaultPurchaseValue;
    send('purchase', {
      value: value,
      currency: 'USD',
      transaction_id: id,
    });
  }

  function leadMethod(href) {
    var url = String(href || '');
    if (/wa\.me|api\.whatsapp\.com/i.test(url)) return 'whatsapp';
    if (url.indexOf('mailto:') === 0) return 'email';
    if (url.indexOf('tel:') === 0) return 'phone';
    return '';
  }

  function isPayPalSurface(node) {
    return !!(node && node.closest && node.closest('[data-paypal-deposit], .paypal-hosted, [id^="paypal-container-"]'));
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var link = target.closest('a[href]');
    if (link) {
      var method = leadMethod(link.getAttribute('href'));
      if (method) {
        send('generate_lead', { method: method });
        return;
      }
    }
    if (isPayPalSurface(target)) beginCheckout();
  }, true);

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || form.nodeName !== 'FORM') return;
    if (form.id === 'contact-form' || form.id === 'bookingForm') {
      send('generate_lead', { method: 'form' });
    }
  }, true);

  window.addEventListener('blur', function () {
    var el = document.activeElement;
    if (!el || el.tagName !== 'IFRAME') return;
    if (isPayPalSurface(el)) {
      beginCheckout();
      return;
    }
    var hint = (el.getAttribute('name') || '') + (el.id || '') + (el.getAttribute('title') || '') + (el.src || '');
    if (/paypal/i.test(hint)) beginCheckout();
  });

  function readJson(text) {
    try {
      return JSON.parse(text);
    } catch (error) {
      return null;
    }
  }

  function orderIdFrom(value) {
    if (!value) return '';
    if (typeof value === 'object') {
      return value.orderID || value.orderId || value.context_id || '';
    }
    var data = readJson(value);
    if (data) return orderIdFrom(data);
    var match = /"(?:orderID|orderId|context_id)"\s*:\s*"([^"]+)"/.exec(String(value));
    return match ? match[1] : '';
  }

  function amountFrom(data) {
    if (!data || typeof data !== 'object') return 0;
    var unit = data.purchase_units && data.purchase_units[0];
    var capture = unit && unit.payments && unit.payments.captures && unit.payments.captures[0];
    var raw = (capture && capture.amount && capture.amount.value)
      || (unit && unit.amount && unit.amount.value)
      || (data.amount && data.amount.value)
      || data.value;
    var value = Number(raw);
    return value > 0 ? value : 0;
  }

  function watchPayPal(url, body, responseText, status) {
    var u = String(url || '');
    if (u.indexOf('paypal.com') === -1 || status < 200 || status >= 300) return;
    var created = u.indexOf('/create-context') !== -1;
    var paid = /\/pay(\?|$)/.test(u);
    if (!created && !paid) return;
    if (created) {
      beginCheckout();
      return;
    }
    purchase(orderIdFrom(body) || orderIdFrom(readJson(responseText)), amountFrom(readJson(responseText)));
  }

  var currentPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  var isBookingPath = currentPath === '/booking' || currentPath === '/en/booking';

  if (isBookingPath && window.XMLHttpRequest && !XMLHttpRequest.prototype.__cjTracked) {
    XMLHttpRequest.prototype.__cjTracked = true;
    var open = XMLHttpRequest.prototype.open;
    var sendRequest = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (method, url) {
      this.__cjUrl = url;
      return open.apply(this, arguments);
    };
    XMLHttpRequest.prototype.send = function (body) {
      var xhr = this;
      var url = xhr.__cjUrl;
      xhr.addEventListener('load', function () {
        try {
          watchPayPal(url, body, xhr.responseText, xhr.status);
        } catch (error) {
          void error;
        }
      });
      return sendRequest.apply(this, arguments);
    };
  }

  if (isBookingPath && typeof window.fetch === 'function' && !window.fetch.__cjTracked) {
    var originalFetch = window.fetch;
    var trackedFetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var result = originalFetch.apply(this, arguments);
      if (String(url).indexOf('paypal.com') !== -1) {
        result.then(function (response) {
          response.clone().text().then(function (text) {
            try {
              watchPayPal(url, init && init.body, text, response.status);
            } catch (error) {
              void error;
            }
          }, function () {});
        }, function () {});
      }
      return result;
    };
    trackedFetch.__cjTracked = true;
    window.fetch = trackedFetch;
  }

  function patchPayPal() {
    var paypal = window.paypal;
    if (!paypal || paypal.__cjPatched || typeof paypal.Buttons !== 'function') return;
    var Buttons = paypal.Buttons;
    paypal.Buttons = function (options) {
      var opts = options || {};
      var onClick = opts.onClick;
      var createOrder = opts.createOrder;
      var onApprove = opts.onApprove;
      opts.onClick = function () {
        try { beginCheckout(); } catch (ignore) { void ignore; }
        if (typeof onClick === 'function') return onClick.apply(this, arguments);
      };
      if (typeof createOrder === 'function') {
        opts.createOrder = function () {
          var created = createOrder.apply(this, arguments);
          Promise.resolve(created).then(function () {
            try { beginCheckout(); } catch (ignore) { void ignore; }
          }, function () {});
          return created;
        };
      }
      if (typeof onApprove === 'function') {
        opts.onApprove = function (data) {
          try { purchase(orderIdFrom(data), amountFrom(data)); } catch (ignore) { void ignore; }
          return onApprove.apply(this, arguments);
        };
      }
      return Buttons.call(this, opts);
    };
    paypal.__cjPatched = true;
  }

  if (isBookingPath) {
    var patchTries = 0;
    var patchTimer = setInterval(function () {
      patchTries += 1;
      patchPayPal();
      if ((window.paypal && window.paypal.__cjPatched) || patchTries > 40) clearInterval(patchTimer);
    }, 250);
  }
})();
