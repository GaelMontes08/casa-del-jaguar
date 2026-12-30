import assert from 'node:assert/strict';
import test from 'node:test';
import {
  aggregateRatingFromReviews,
  guestReviews,
  REVIEW_BEST_RATING,
  REVIEW_WORST_RATING,
} from '../src/data/reviews.ts';

test('aggregateRating is computed from the guest reviews Google already sees', () => {
  const aggregate = aggregateRatingFromReviews(guestReviews);
  const expectedAverage =
    Math.round(
      (guestReviews.reduce((sum, review) => sum + review.rating, 0) /
        guestReviews.length) *
        10
    ) / 10;

  assert.equal(aggregate['@type'], 'AggregateRating');
  assert.equal(aggregate.reviewCount, guestReviews.length);
  assert.equal(aggregate.ratingValue, expectedAverage);
  assert.equal(aggregate.bestRating, REVIEW_BEST_RATING);
  assert.equal(aggregate.worstRating, REVIEW_WORST_RATING);
  assert.ok(
    guestReviews.length > 1,
    'Search Console flags multiple reviews without aggregateRating'
  );
  for (const review of guestReviews) {
    assert.ok(
      review.rating >= REVIEW_WORST_RATING &&
        review.rating <= REVIEW_BEST_RATING
    );
  }
});
