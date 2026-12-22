import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_ROLE_LABEL,
  ABOUT_TEXT,
  ABOUT_TITLE,
  EDITABLE_ACHIEVEMENTS,
  filterProjects,
  getMenuLinkTransitionDelay,
  HERO_CLEAN_PORTRAIT_SRC,
  HERO_DISCIPLINE_LINE,
  HERO_POSTER_SRC,
  HERO_TITLE_LINES,
  NAV_ITEMS,
  POSTER_VARIANTS,
  SELECTED_PROJECTS,
  SERVICE_ITEMS,
  SOCIAL_REACH_DATA,
  validateContactForm,
  WHATSAPP_CONTACT,
} from './landingData';

test('poster assets use both attached local Eslam Essam files', () => {
  assert.equal(
    HERO_CLEAN_PORTRAIT_SRC,
    '/assets/aistudio/797D41BC-4D99-4EB5-88AA-78CF0AF17B67_f24dde78.jpeg',
  );
  assert.equal(HERO_POSTER_SRC, '/assets/aistudio/IMG_7191_66111481.png');
  assert.deepEqual(
    POSTER_VARIANTS.map((item) => item.id),
    ['clean', 'outlined'],
  );
});

test('hero and phase 2 about biography match brief verbatim', () => {
  assert.deepEqual(HERO_TITLE_LINES, ['ESLAM', 'ESSAM']);
  assert.equal(
    HERO_DISCIPLINE_LINE,
    'DIGITAL MARKETING • FILMMAKER • GRAPHIC DESIGNER',
  );
  assert.equal(ABOUT_TITLE, 'WHO I AM');
  assert.equal(ABOUT_ROLE_LABEL, 'Digital Marketing & Creative Technology Specialist');
  assert.equal(
    ABOUT_TEXT,
    'I’m Eslam Essam, a multidisciplinary creative professional working across digital marketing, graphic design, branding, photography, filmmaking, web design and UX/UI. I combine creative thinking, visual storytelling and technology to develop meaningful visual and digital experiences.',
  );
});

test('selected projects contain all 6 required real categories without invented metrics', () => {
  assert.deepEqual(
    SELECTED_PROJECTS.map((project) => project.title),
    [
      'Ivy Cyrene Hotels',
      '11M+ Video Project',
      'Adawati',
      'Branding & Visual Identity',
      'Photography & Filmmaking Collection',
      'Graphic Design Collection',
    ],
  );
  const videoProject = SELECTED_PROJECTS.find((p) => p.id === '11m-video-project');
  assert.ok(videoProject?.verifiedResult?.includes('11,000,000'));
  for (const project of SELECTED_PROJECTS) {
    assert.ok(project.mediaSlots.length > 0);
    if (project.id !== '11m-video-project') {
      assert.equal(project.verifiedResult, undefined);
    }
  }
});

test('filterProjects accurately filters by category and returns all on ALL', () => {
  assert.equal(filterProjects(SELECTED_PROJECTS, 'ALL').length, 6);
  assert.deepEqual(
    filterProjects(SELECTED_PROJECTS, 'HOSPITALITY').map((p) => p.id),
    ['ivy-cyrene-hotels'],
  );
  assert.deepEqual(
    filterProjects(SELECTED_PROJECTS, 'PLATFORM').map((p) => p.id),
    ['adawati'],
  );
});

test('editable achievements and social reach data contain exact verified figures without invented links', () => {
  assert.deepEqual(
    EDITABLE_ACHIEVEMENTS.map((item) => item.value),
    ['11M+', '~41K'],
  );
  assert.equal(SOCIAL_REACH_DATA.instagram.handle, '@eslamessssam');
  assert.equal(
    SOCIAL_REACH_DATA.instagram.profileUrl,
    'https://www.instagram.com/eslamessssam/',
  );
  assert.equal(SOCIAL_REACH_DATA.instagram.metric.target, 103);
  assert.ok(
    SOCIAL_REACH_DATA.instagram.metric.accuracyNote.includes('ONE Instagram Reel'),
  );
  assert.equal(SOCIAL_REACH_DATA.youtube.profileUrl, '');
  assert.deepEqual(
    SOCIAL_REACH_DATA.youtube.metrics.map((m) => `${m.prefix}${m.target}${m.suffix}`),
    ['11M+', '~41K'],
  );
});

test('services list contains all 8 required disciplines in order', () => {
  assert.deepEqual(
    SERVICE_ITEMS.map((item) => item.title),
    [
      'Digital Marketing',
      'Graphic Design',
      'Branding',
      'Photography',
      'Videography & Filmmaking',
      'Web Design',
      'UX/UI Design',
      'Creative Content Production',
    ],
  );
});

test('mobile menu delays stagger cleanly and reset when closed', () => {
  assert.deepEqual(
    NAV_ITEMS.map((_, i) => getMenuLinkTransitionDelay(i, true)),
    ['80ms', '130ms', '180ms', '230ms', '280ms'],
  );
  assert.equal(getMenuLinkTransitionDelay(2, false), '0ms');
});

test('contact form validation rejects incomplete inputs and accepts valid details', () => {
  assert.ok(validateContactForm({ name: '', email: 'a@b.com', message: 'Hello world!' }));
  assert.ok(validateContactForm({ name: 'Eslam', email: 'bad-email', message: 'Hello world!' }));
  assert.ok(validateContactForm({ name: 'Eslam', email: 'a@b.com', message: 'short' }));
  assert.equal(
    validateContactForm({
      name: 'Eslam',
      email: 'eslam@example.com',
      message: 'Let us discuss a visual direction project.',
    }),
    '',
  );
});

test('WhatsApp contact details match exact number and wa.me URL', () => {
  assert.equal(WHATSAPP_CONTACT.displayPhone, '01146912822');
  assert.equal(WHATSAPP_CONTACT.url, 'https://wa.me/201146912822');
  assert.equal(WHATSAPP_CONTACT.heading, 'LET’S WORK TOGETHER');
  assert.equal(WHATSAPP_CONTACT.buttonLabel, 'LET’S TALK ON WHATSAPP');
});
