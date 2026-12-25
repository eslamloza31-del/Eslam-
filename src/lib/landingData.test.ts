import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_ROLE_LABEL,
  ABOUT_TEXT,
  ABOUT_TITLE,
  BRANDING_PROJECT_IMAGES,
  BRANDING_PROJECT_PLACEHOLDER,
  EDITABLE_ACHIEVEMENTS,
  EDUCATION_TRAINING_ITEMS,
  EMAIL_CONTACT,
  EXPERIENCE_ITEMS,
  FILMMAKING_YOUTUBE_FILMS,
  FILMMAKING_YOUTUBE_SHORTS,
  filterProjects,
  getMenuLinkTransitionDelay,
  HERO_CLEAN_PORTRAIT_SRC,
  HERO_DISCIPLINE_LINE,
  HERO_POSTER_SRC,
  HERO_TITLE_LINES,
  INSTAGRAM_CONTACT,
  LANGUAGE_ITEMS,
  NAV_ITEMS,
  POSTER_VARIANTS,
  SELECTED_PROJECTS,
  SERVICE_ITEMS,
  SKILLS_LIST,
  SOCIAL_REACH_DATA,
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

test('selected projects contain all 4 remaining categories without invented copy or internal labels', () => {
  assert.deepEqual(
    SELECTED_PROJECTS.map((project) => project.title),
    [
      'Ivy Cyrene Hotels',
      'Branding & Visual Identity',
      'Photography & Filmmaking Collection',
      'Graphic Design Collection',
    ],
  );
  for (const project of SELECTED_PROJECTS) {
    assert.ok(project.mediaSlots.length > 0);
    assert.equal(project.challenge, undefined);
    assert.equal(project.approach, undefined);
    if (project.id === 'branding-visual-identity') {
      assert.deepEqual(
        project.mediaSlots.map((slot) => slot.src),
        [
          '/assets/aistudio/D1C037FE-B28C-4A71-ACF9-62ABE66A1474_afa72539.jpeg',
          '/assets/aistudio/6BF77F69-E971-4A5A-91A2-EB27707B2590_584e3ec3.jpeg',
          '/assets/aistudio/761B6C77-17C9-4126-8DA0-8FD887102465_f59441be.jpeg',
          '/assets/aistudio/1E9D5AE0-E0C5-4784-88A6-A73522B309E6_fb5af899.jpeg',
          '/assets/aistudio/A4E99034-3400-4A94-9354-C5E97D339AFC_17171c42.jpeg',
          '/assets/aistudio/9F9382E7-C8AE-4784-A624-538C29241E07_56952232.jpeg',
          '/assets/aistudio/95742439-1E90-426B-938A-70F35303F78D_9cebca33.jpeg',
          '/assets/aistudio/A3FA4E94-946A-48B4-BEB0-FEF723A4F017_b333af49.jpeg',
          '/assets/aistudio/96290D22-BD8D-47D0-BD03-8BC32F150F72_4b74ff78.jpeg',
          '/assets/aistudio/2F712179-4E73-4612-9BA8-7EA8DEC5FDF8_54edb9a1.jpeg',
          '/assets/aistudio/9556AE40-4C3E-4082-8DF5-9F9A165A3306_c3eced73.jpeg',
        ],
      );
      assert.equal(BRANDING_PROJECT_IMAGES.length, 11);
      assert.equal(BRANDING_PROJECT_PLACEHOLDER.title, 'ivy Hotel');
      assert.equal(BRANDING_PROJECT_PLACEHOLDER.description, '');
    } else if (project.id === 'ivy-cyrene-hotels') {
      assert.equal(project.mediaSlots.length, 2);
      assert.equal(project.mediaSlots[0].kind, 'video');
      assert.equal(project.mediaSlots[0].src, 'https://youtu.be/18NJYHtFNeI');
      assert.equal(project.mediaSlots[0].poster, '/assets/aistudio/ivy-cyrene-sharm-poster.jpg');
      assert.equal(project.mediaSlots[0].aspect, 'landscape');
      assert.equal(project.mediaSlots[1].kind, 'video');
      assert.equal(project.mediaSlots[1].src, 'https://youtu.be/BIicOwX70us');
      assert.equal(project.mediaSlots[1].poster, '/assets/aistudio/ivy-cyrene-island-poster.jpg');
      assert.equal(project.mediaSlots[1].aspect, 'landscape');
    } else if (project.id === 'photography-filmmaking-collection') {
      assert.equal(project.mediaSlots.length, 2);
      assert.equal(project.mediaSlots[0].kind, 'video');
      assert.equal(project.mediaSlots[0].src, '/assets/aistudio/ivy-hotels-film.mp4');
      assert.equal(project.mediaSlots[0].poster, '/assets/aistudio/ivy-hotels-film-poster.jpg');
      assert.equal(project.mediaSlots[0].aspect, 'landscape');
      assert.equal(project.mediaSlots[1].kind, 'video');
      assert.equal(project.mediaSlots[1].src, '/assets/aistudio/ivy-halloween-reel.mp4');
      assert.equal(project.mediaSlots[1].poster, '/assets/aistudio/ivy-halloween-reel-poster.jpg');
      assert.equal(project.mediaSlots[1].aspect, 'portrait');
    } else if (project.id === 'graphic-design-collection') {
      assert.equal(project.mediaSlots.length, 12);
      assert.equal(project.mediaSlots[0].label, 'Visit Siwa');
      assert.equal(project.mediaSlots[0].src, '/assets/aistudio/IMG_7302_5542842a.jpeg');
      assert.equal(project.mediaSlots[5].label, 'Jewel of Jordan');
      assert.equal(project.mediaSlots[5].src, '/assets/aistudio/2D3C67E4-B3BF-4D5B-BF0D-59D32D62A857_bd571f60.jpeg');
      assert.equal(project.mediaSlots[11].label, 'Chill');
      assert.equal(project.mediaSlots[11].src, '/assets/aistudio/99584D71-AAB1-4731-B9F6-DD351F83F9A7_519cd893.jpeg');
      for (const slot of project.mediaSlots) {
        assert.equal(slot.kind, 'image');
        assert.equal(slot.aspect, 'portrait');
        assert.ok(slot.src?.startsWith('/assets/aistudio/'));
      }
    } else {
      for (const slot of project.mediaSlots) {
        assert.equal(slot.label, 'Coming soon');
        assert.equal(slot.src, undefined);
      }
    }
    assert.equal(project.verifiedResult, undefined);
  }
});

test('filterProjects accurately filters by category and returns all on ALL', () => {
  assert.equal(filterProjects(SELECTED_PROJECTS, 'ALL').length, 4);
  assert.deepEqual(
    filterProjects(SELECTED_PROJECTS, 'HOSPITALITY').map((p) => p.id),
    ['ivy-cyrene-hotels'],
  );
  assert.deepEqual(
    filterProjects(SELECTED_PROJECTS, 'BRANDING').map((p) => p.id),
    ['branding-visual-identity'],
  );
});

test('social reach data uses exact figures without internal notes or invented links', () => {
  assert.deepEqual(
    EDITABLE_ACHIEVEMENTS.map((item) => item.value),
    ['20M+', '~41K'],
  );
  for (const item of EDITABLE_ACHIEVEMENTS) {
    assert.equal('editableNote' in item, false);
  }

  assert.equal(SOCIAL_REACH_DATA.instagram.handle, '@eslamessssam');
  assert.equal(
    SOCIAL_REACH_DATA.instagram.profileUrl,
    'https://www.instagram.com/eslamessssam/',
  );
  assert.equal(
    `${SOCIAL_REACH_DATA.instagram.metric.prefix}${SOCIAL_REACH_DATA.instagram.metric.target}${SOCIAL_REACH_DATA.instagram.metric.suffix}`,
    '~103K',
  );
  assert.ok(
    SOCIAL_REACH_DATA.instagram.metric.accuracyNote.includes('ONE Instagram Reel'),
  );
  assert.equal('editableNote' in SOCIAL_REACH_DATA.instagram, false);

  assert.equal(SOCIAL_REACH_DATA.youtube.profileUrl, 'https://youtube.com/@eslamessssam');
  assert.deepEqual(
    SOCIAL_REACH_DATA.youtube.metrics.map((m) => `${m.prefix}${m.target}${m.suffix}`),
    ['20M+', '~41K'],
  );
  assert.ok(SOCIAL_REACH_DATA.youtube.metrics[0].context.includes('Over 20 million'));
  assert.equal('editableNote' in SOCIAL_REACH_DATA.youtube, false);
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
    ['80ms', '130ms', '180ms', '230ms', '280ms', '330ms', '380ms', '430ms', '480ms'],
  );
  assert.equal(getMenuLinkTransitionDelay(2, false), '0ms');
});

test('experience, skills, education, and languages match provided details exactly', () => {
  assert.deepEqual(
    EXPERIENCE_ITEMS.map((item) => [item.organization, item.period]),
    [
      ['Ivy Cyrene Hotels', '2023–Present'],
      ['CBC', '2021–2022'],
      ['Freelance', '2017–2022'],
    ],
  );
  assert.equal(EXPERIENCE_ITEMS[0].location, 'Sharm El Sheikh');
  assert.equal(EXPERIENCE_ITEMS[1].summary, undefined);
  assert.equal(EXPERIENCE_ITEMS[2].role, undefined);

  assert.deepEqual(SKILLS_LIST, [
    'Photoshop',
    'Illustrator',
    'After Effects',
    'Premiere Pro',
    'Lightroom',
    'Cinema 4D',
    'Figma',
    'CapCut',
    'Word',
    'Excel',
    'PowerPoint',
  ]);
  for (const skill of SKILLS_LIST) {
    assert.equal(skill.includes('%'), false);
  }

  assert.deepEqual(
    EDUCATION_TRAINING_ITEMS.map((item) => [item.title, item.institution ?? '']),
    [
      ['Higher Diploma in Tourism & Hotel Management', ''],
      ['Web Design Training', 'Canadian University in Egypt'],
      ['Adobe Photoshop Training', 'Adobe Campaign Egypt'],
      ['Graphic Design Training', 'Russian Cultural Center'],
    ],
  );

  assert.deepEqual(
    LANGUAGE_ITEMS.map((item) => [item.language, item.proficiency]),
    [
      ['Arabic', 'Native'],
      ['English', 'Very good speaking, good reading and writing'],
      ['Russian', 'Good speaking'],
    ],
  );
});

test('contact details match exact WhatsApp, Instagram, and email values', () => {
  assert.equal(WHATSAPP_CONTACT.displayPhone, '01146912822');
  assert.equal(WHATSAPP_CONTACT.url, 'https://wa.me/201146912822');
  assert.equal(WHATSAPP_CONTACT.heading, 'LET’S WORK TOGETHER');
  assert.equal(WHATSAPP_CONTACT.buttonLabel, 'LET’S TALK ON WHATSAPP');

  assert.equal(INSTAGRAM_CONTACT.handle, '@eslamessssam');
  assert.equal(INSTAGRAM_CONTACT.url, 'https://www.instagram.com/eslamessssam/');
  assert.equal(INSTAGRAM_CONTACT.buttonLabel, 'INSTAGRAM');

  assert.equal(EMAIL_CONTACT.address, 'eslamessammohamedd@gmail.com');
  assert.equal(EMAIL_CONTACT.url, 'mailto:eslamessammohamedd@gmail.com');
  assert.equal(EMAIL_CONTACT.buttonLabel, 'SEND AN EMAIL');
});

test('photo & film YouTube collections include exact 3 horizontal films and 6 vertical shorts', () => {
  assert.deepEqual(
    FILMMAKING_YOUTUBE_FILMS.map((item) => item.id),
    ['2Cn1kcdFtf4', 'W36SEDclwag', 'ASqYPZaG8MY'],
  );
  for (const film of FILMMAKING_YOUTUBE_FILMS) {
    assert.equal(film.aspect, 'landscape');
    assert.ok(film.title.en.length > 0);
    assert.ok(film.title.ar.length > 0);
  }

  assert.deepEqual(
    FILMMAKING_YOUTUBE_SHORTS.map((item) => item.id),
    [
      'Lzid2lt7nMY',
      'SWetsYt4bk4',
      'ac4-e-Vszmc',
      'E9h3YHofcIQ',
      '91v1ks-F8GM',
      'tk-OukC3rIs',
    ],
  );
  for (const short of FILMMAKING_YOUTUBE_SHORTS) {
    assert.equal(short.aspect, 'portrait');
    assert.ok(short.title.en.length > 0);
    assert.ok(short.title.ar.length > 0);
  }
});
