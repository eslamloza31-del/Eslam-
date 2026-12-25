import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractYouTubeId,
  getYouTubeEmbedUrl,
  getYouTubeWatchUrl,
} from './videoUrl.ts';

test('extractYouTubeId parses valid YouTube links and builds safe URLs', () => {
  assert.equal(
    extractYouTubeId('https://youtu.be/18NJYHtFNeI?si=DrN3s6-ILYfs4qv6'),
    '18NJYHtFNeI',
  );
  assert.equal(
    extractYouTubeId('https://www.youtube.com/watch?v=18NJYHtFNeI&feature=share'),
    '18NJYHtFNeI',
  );
  assert.equal(
    extractYouTubeId('https://www.youtube.com/embed/18NJYHtFNeI'),
    '18NJYHtFNeI',
  );
  assert.equal(
    extractYouTubeId('https://www.youtube.com/shorts/18NJYHtFNeI'),
    '18NJYHtFNeI',
  );
  assert.equal(
    getYouTubeEmbedUrl('https://youtu.be/18NJYHtFNeI?si=DrN3s6-ILYfs4qv6'),
    'https://www.youtube.com/embed/18NJYHtFNeI?rel=0',
  );
  assert.equal(
    getYouTubeWatchUrl('https://youtu.be/18NJYHtFNeI?si=DrN3s6-ILYfs4qv6'),
    'https://youtu.be/18NJYHtFNeI',
  );
});

test('extractYouTubeId rejects non-YouTube URLs, local files, and unsafe schemes', () => {
  assert.equal(extractYouTubeId('/assets/aistudio/ivy-hotels-film.mp4'), null);
  assert.equal(extractYouTubeId('javascript:alert(1)'), null);
  assert.equal(extractYouTubeId('https://evil.com/watch?v=18NJYHtFNeI'), null);
  assert.equal(extractYouTubeId('https://youtu.be/short'), null);
  assert.equal(extractYouTubeId(''), null);
});
