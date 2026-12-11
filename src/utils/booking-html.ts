import { escapeHtml } from './html';
import { LIST_PRICE_USD, PROMO_DISCOUNT_USD, PROMO_PRICE_USD } from './promo';

export type BookingHtmlOptions = {
  locale: 'es' | 'en';
  ok: boolean;
  applicationId?: string;
  recognizedPromo?: string | null;
  enteredPromo?: string;
  error?: string;
  clientId?: string;
  buttonId?: string;
};

const SAFE_ID = /^[A-Za-z0-9_-]{8,180}$/;

function money(amount: number): string {
  return `$${amount.toLocaleString('en-US')} USD`;
}

export function bookingPageHtml(options: BookingHtmlOptions): string {
  const es = options.locale !== 'en';
  const title = options.ok
    ? (es ? 'Solicitud recibida' : 'Application received')
    : (es ? 'No se pudo enviar' : 'Could not send');
  const bookingPath = es ? '/booking/' : '/en/booking/';
  const homePath = es ? '/' : '/en/';
  const reference = options.applicationId && /^CDJ-\d{8}-[A-F0-9]{8}$/.test(options.applicationId)
    ? options.applicationId
    : '';
  const recognized = options.recognizedPromo ? escapeHtml(options.recognizedPromo) : '';
  const entered = options.enteredPromo ? escapeHtml(options.enteredPromo) : '';
  const error = escapeHtml(options.error || (es
    ? 'Revisa la solicitud e inténtalo de nuevo.'
    : 'Check the application and try again.'));

  const promo = options.ok && recognized
    ? `<p>${es
      ? `Código <strong>${recognized}</strong>: precio de lista ${money(LIST_PRICE_USD)}, descuento ${money(PROMO_DISCOUNT_USD)}, precio con código <strong>${money(PROMO_PRICE_USD)}</strong>. El equipo lo confirma por escrito.`
      : `Code <strong>${recognized}</strong>: list price ${money(LIST_PRICE_USD)}, discount ${money(PROMO_DISCOUNT_USD)}, price with the code <strong>${money(PROMO_PRICE_USD)}</strong>. The team confirms it in writing.`}</p>`
    : options.ok && entered
      ? `<p>${es
        ? `El código <strong>${entered}</strong> no es DECEMBER2026 ni DICIEMBRE2026. Puedes seguir; el precio de lista sigue siendo ${money(LIST_PRICE_USD)} hasta que el equipo confirme un código por escrito.`
        : `The code <strong>${entered}</strong> is not DECEMBER2026 or DICIEMBRE2026. You can continue; the list price stays ${money(LIST_PRICE_USD)} until the team confirms a code in writing.`}</p>`
      : '';

  const clientId = options.clientId && SAFE_ID.test(options.clientId) ? options.clientId : '';
  const buttonId = options.buttonId && SAFE_ID.test(options.buttonId) ? options.buttonId : '';
  const showPayPal = Boolean(options.ok && reference && clientId && buttonId);
  const containerId = showPayPal ? `paypal-container-${buttonId}` : '';

  const paypal = showPayPal
    ? `<h2>${es ? 'Paso 2. Depósito reembolsable de $100 USD' : 'Step 2. Refundable $100 USD deposit'}</h2>
      <p>${es
        ? 'Usa en PayPal el mismo nombre y el mismo correo de la solicitud. Si PayPal deja escribir una nota, pega la referencia. Este botón no la adjunta solo. El depósito no confirma la plaza. Si la ceremonia no es segura para ti, devolvemos los $100 USD.'
        : 'Use the same name and email in PayPal as on the application. If PayPal lets you add a note, paste the reference. This button does not attach it by itself. The deposit does not confirm the place. If the ceremony is not safe for you, we refund the $100 USD.'}</p>
      <div id="${containerId}"></div>
      <p id="${containerId}-fallback" hidden>${es
        ? 'PayPal no cargó. Escríbenos a'
        : 'PayPal did not load. Email'} <a href="mailto:info@casadeljaguariquitos.com">info@casadeljaguariquitos.com</a>.</p>
      <script>
        (function () {
          var container = document.getElementById(${JSON.stringify(containerId)});
          var fallback = document.getElementById(${JSON.stringify(containerId + '-fallback')});
          var settled = false;
          function showFallback() {
            if (settled) return;
            settled = true;
            if (container) container.hidden = true;
            if (fallback) fallback.hidden = false;
          }
          if (!container) return;
          var sdk = document.createElement('script');
          sdk.src = 'https://www.paypal.com/sdk/js?client-id=' + encodeURIComponent(${JSON.stringify(clientId)}) + '&components=hosted-buttons&disable-funding=venmo&currency=USD';
          sdk.async = true;
          var timer = setTimeout(showFallback, 15000);
          sdk.onload = function () {
            clearTimeout(timer);
            if (settled) return;
            var paypal = window.paypal;
            if (!paypal || typeof paypal.HostedButtons !== 'function') {
              showFallback();
              return;
            }
            Promise.resolve(paypal.HostedButtons({ hostedButtonId: ${JSON.stringify(buttonId)} }).render('#' + ${JSON.stringify(containerId)}))
              .then(function () { settled = true; })
              .catch(showFallback);
          };
          sdk.onerror = function () {
            clearTimeout(timer);
            showFallback();
          };
          document.head.appendChild(sdk);
        })();
      </script>`
    : '';

  const body = options.ok
    ? `<p>${es
      ? 'Recibimos la solicitud de salud. La plaza no está confirmada. Tus respuestas de salud no aparecen en la dirección de esta página.'
      : 'We received the health application. The place is not confirmed. Your health answers are not in this page’s address.'}</p>
      ${reference ? `<p><strong>${es ? 'Referencia' : 'Reference'}:</strong> ${escapeHtml(reference)}</p>` : ''}
      ${promo}
      ${paypal}`
    : `<p>${error}</p>
      <p><a href="${bookingPath}">${es ? 'Volver a la solicitud' : 'Back to the application'}</a></p>`;

  return `<!doctype html>
<html lang="${es ? 'es' : 'en'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${escapeHtml(title)} | Casa del Jaguar</title>
</head>
<body style="margin:0;background:#fffcf6;color:#402A1E;font-family:Georgia,serif;">
  <main style="max-width:40rem;margin:0 auto;padding:2rem 1.25rem 3rem;">
    <p style="font-family:sans-serif;"><a href="${homePath}" style="color:#402A1E;">Casa del Jaguar</a></p>
    <h1>${escapeHtml(title)}</h1>
    <div style="font-family:sans-serif;line-height:1.5;">
      ${body}
    </div>
  </main>
</body>
</html>`;
}
