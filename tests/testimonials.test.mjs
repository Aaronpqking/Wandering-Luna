import test from 'node:test';
import assert from 'node:assert/strict';
import { testimonialsFor } from '../lib/testimonials.ts';

test('staging sample reviews stay out of production and unknown build targets', () => {
  const preview = testimonialsFor('preview', 'production', []);
  assert.ok(preview.length);
  for (const [target, mode] of [['production', 'production'], ['production', 'development'], [undefined, 'production'], ['other', 'production']]) {
    const publicReviews = testimonialsFor(target, mode, []);
    for (const sample of preview) assert.ok(!publicReviews.includes(sample));
  }
});
