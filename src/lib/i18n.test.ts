import test from 'node:test';
import assert from 'node:assert/strict';
import { getTextDirection, resolveStoredLanguage } from './i18n';
import {
  EDUCATION_TRAINING_ITEMS,
  EXPERIENCE_ITEMS,
  LANGUAGE_ITEMS,
  NAV_ITEMS,
  PROJECT_FILTERS,
  SELECTED_PROJECTS,
  SERVICE_ITEMS,
  SKILLS_LIST,
} from './landingData';
import { TRANSLATIONS } from './translations';

test('i18n helpers default to English LTR and map Arabic to RTL', () => {
  assert.equal(resolveStoredLanguage(null), 'en');
  assert.equal(resolveStoredLanguage(undefined), 'en');
  assert.equal(resolveStoredLanguage('fr'), 'en');
  assert.equal(resolveStoredLanguage('ar'), 'ar');
  assert.equal(getTextDirection('en'), 'ltr');
  assert.equal(getTextDirection('ar'), 'rtl');
});

test('every nav item, filter, project, service, experience, education, and language entry exists in both en and ar', () => {
  for (const lang of ['en', 'ar'] as const) {
    const t = TRANSLATIONS[lang];
    for (const item of NAV_ITEMS) {
      assert.ok(t.nav[item.id].length > 0, `${lang}.nav.${item.id}`);
    }
    for (const filter of PROJECT_FILTERS) {
      assert.ok(t.work.filters[filter.id].length > 0, `${lang}.filters.${filter.id}`);
    }
    for (const project of SELECTED_PROJECTS) {
      assert.ok(t.work.projects[project.id]?.title.length > 0, `${lang}.projects.${project.id}`);
      assert.ok(t.work.projects[project.id]?.category.length > 0);
    }
    for (const service of SERVICE_ITEMS) {
      assert.ok(t.services.items[service.code]?.title.length > 0);
      assert.ok(t.services.items[service.code]?.summary.length > 0);
    }
    for (const exp of EXPERIENCE_ITEMS) {
      assert.ok(t.experience.items[exp.code]?.organization.length > 0);
      assert.ok(t.experience.items[exp.code]?.period.length > 0);
    }
    for (const edu of EDUCATION_TRAINING_ITEMS) {
      assert.ok(t.education.items[edu.code]?.title.length > 0);
    }
    for (const language of LANGUAGE_ITEMS) {
      assert.ok(t.languages.items[language.code]?.language.length > 0);
      assert.ok(t.languages.items[language.code]?.proficiency.length > 0);
    }
    assert.ok(t.work.brandingShowcase.sectionTitle.length > 0);
    assert.ok(t.work.brandingShowcase.projectTitle.length > 0);
    assert.ok(t.work.brandingShowcase.enlargeLabel.length > 0);
    assert.equal(t.work.brandingShowcase.imageAlts.length, 11);
    for (const alt of t.work.brandingShowcase.imageAlts) {
      assert.ok(alt.length > 0);
    }
    assert.ok(t.work.brandingShowcase.challengeLabel.length > 0);
    assert.ok(t.work.brandingShowcase.solutionLabel.length > 0);
    assert.ok(t.work.brandingShowcase.overviewLabel.length > 0);
    assert.ok(t.work.brandingShowcase.paletteLabel.length > 0);
    assert.ok(t.work.brandingShowcase.applicationsLabel.length > 0);
    assert.ok(t.work.brandingShowcase.scopeLabel.length > 0);
    assert.ok(t.work.filmmakingShowcase.filmsHeading.length > 0);
    assert.ok(t.work.filmmakingShowcase.shortsHeading.length > 0);
    assert.ok(t.work.filmmakingShowcase.filmItemLabel.length > 0);
    assert.ok(t.work.filmmakingShowcase.shortItemLabel.length > 0);
    assert.ok(t.work.filmmakingShowcase.playVideoAria.length > 0);
    assert.ok(t.work.filmmakingShowcase.closeVideoAria.length > 0);
    assert.ok(t.work.graphicDesignShowcase.sectionTitle.length > 0);
    assert.ok(t.work.graphicDesignShowcase.postersCount.length > 0);
    assert.ok(t.work.graphicDesignShowcase.enlargeLabel.length > 0);
    assert.ok(t.work.logoDesignShowcase.sectionTitle.length > 0);
    assert.ok(t.work.logoDesignShowcase.logosCount.length > 0);
    assert.ok(t.work.logoDesignShowcase.enlargeLabel.length > 0);
    assert.ok(t.work.menuDesignShowcase.sectionTitle.length > 0);
    assert.ok(t.work.menuDesignShowcase.menusCount.length > 0);
    assert.ok(t.work.menuDesignShowcase.enlargeLabel.length > 0);
    assert.ok(t.work.flyerDesignShowcase.sectionTitle.length > 0);
    assert.ok(t.work.flyerDesignShowcase.flyersCount.length > 0);
    assert.ok(t.work.flyerDesignShowcase.allCategoriesLabel.length > 0);
    assert.ok(t.work.flyerDesignShowcase.enlargeLabel.length > 0);
    assert.ok(t.work.uxShowcase.sectionTitle.length > 0);
    assert.ok(t.work.uxShowcase.openPdfLabel.length > 0);
    assert.ok(t.work.uxShowcase.downloadPdfLabel.length > 0);
    assert.ok(t.work.uxShowcase.projectsHeading.length > 0);
    assert.ok(t.work.uxShowcase.projectsCount.length > 0);
    assert.ok(t.work.uxShowcase.allCategoriesLabel.length > 0);
    assert.ok(t.work.uxShowcase.featuredLabel.length > 0);
  }
});

test('Arabic translation preserves proper names in English and exact numeric constraints', () => {
  const ar = TRANSLATIONS.ar;
  assert.equal(ar.work.projects['ivy-cyrene-hotels'].title, 'Ivy Cyrene Hotels');
  assert.equal(ar.experience.items['01'].organization, 'Ivy Cyrene Hotels');
  assert.equal(ar.experience.items['02'].organization, 'CBC');
  assert.ok(ar.achievements.instagramLabel.includes('Instagram'));
  assert.ok(ar.achievements.instagramAccuracy.includes('103,000'));
  assert.ok(ar.achievements.youtubeViewsContext.includes('20'));
  assert.ok(ar.contact.whatsappButton.includes('WhatsApp'));
  assert.equal(ar.contact.instagramButton, 'Instagram');
  assert.ok(SKILLS_LIST.includes('Photoshop'));
});
