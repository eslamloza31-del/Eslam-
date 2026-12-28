import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDefaultPortfolioState,
  validatePortfolioUpdate,
  validateSafeUrl,
} from './portfolioSchema.ts';

test('default portfolio state seeds exact verified data and validates cleanly', () => {
  const seed = createDefaultPortfolioState();
  assert.equal(seed.branding.images.length, 11);
  assert.equal(seed.branding.images[0].src, '/assets/aistudio/D1C037FE-B28C-4A71-ACF9-62ABE66A1474_afa72539.jpeg');
  assert.equal(seed.branding.images[1].src, '/assets/aistudio/6BF77F69-E971-4A5A-91A2-EB27707B2590_584e3ec3.jpeg');
  assert.equal(seed.branding.images[2].src, '/assets/aistudio/761B6C77-17C9-4126-8DA0-8FD887102465_f59441be.jpeg');
  assert.equal(seed.branding.images[2].title?.en, 'Bitez | Food Delivery');
  assert.equal(seed.branding.images[2].challenge?.en, 'Stand out in a crowded market.');
  assert.equal(seed.branding.images[2].solution?.en, 'A bold burgundy palette and a memorable spiral symbol.');
  assert.equal(seed.branding.images[2].aspect, 'portrait');
  assert.equal(seed.branding.images[3].src, '/assets/aistudio/1E9D5AE0-E0C5-4784-88A6-A73522B309E6_fb5af899.jpeg');
  assert.equal(seed.branding.images[3].title?.en, 'Velo | Delivery Services');
  assert.equal(seed.branding.images[3].challenge?.en, 'Build trust and reliability.');
  assert.equal(seed.branding.images[3].solution?.en, 'A consistent green system, from app to vehicles.');
  assert.equal(seed.branding.images[3].aspect, 'portrait');
  assert.equal(seed.branding.images[4].src, '/assets/aistudio/A4E99034-3400-4A94-9354-C5E97D339AFC_17171c42.jpeg');
  assert.equal(seed.branding.images[4].title?.en, 'Sunny Soul | Family Photography');
  assert.equal(seed.branding.images[4].challenge?.en, 'Capture warmth and connection.');
  assert.equal(seed.branding.images[4].solution?.en, 'Playful lettering and family illustrations.');
  assert.equal(seed.branding.images[4].aspect, 'portrait');
  assert.equal(seed.branding.images[5].src, '/assets/aistudio/9F9382E7-C8AE-4784-A624-538C29241E07_56952232.jpeg');
  assert.equal(seed.branding.images[5].title?.en, 'Flour Fold | Bakery & Coffee');
  assert.equal(seed.branding.images[5].challenge?.en, 'Give the brand a friendly personality.');
  assert.equal(seed.branding.images[5].solution?.en, 'A smiling, walking croissant mascot.');
  assert.equal(seed.branding.images[5].aspect, 'portrait');
  assert.equal(seed.branding.images[6].src, '/assets/aistudio/95742439-1E90-426B-938A-70F35303F78D_9cebca33.jpeg');
  assert.equal(seed.branding.images[6].title?.en, 'Nordic | Creative Studio');
  assert.equal(seed.branding.images[6].challenge?.en, 'Express clarity through simplicity.');
  assert.equal(seed.branding.images[6].solution?.en, 'A wave symbol and calm, natural colors.');
  assert.equal(seed.branding.images[6].aspect, 'portrait');
  assert.equal(seed.branding.images[7].src, '/assets/aistudio/A3FA4E94-946A-48B4-BEB0-FEF723A4F017_b333af49.jpeg');
  assert.equal(seed.branding.images[7].title?.en, 'Sola Roast | Coffee Roastery');
  assert.equal(seed.branding.images[7].challenge?.en, 'Make coffee the heart of the identity.');
  assert.equal(seed.branding.images[7].solution?.en, 'A coffee bean built into the logotype.');
  assert.equal(seed.branding.images[7].aspect, 'portrait');
  assert.equal(seed.branding.images[8].src, '/assets/aistudio/96290D22-BD8D-47D0-BD03-8BC32F150F72_4b74ff78.jpeg');
  assert.equal(seed.branding.images[8].title?.en, 'Verna Studio | Design Studio');
  assert.equal(seed.branding.images[8].challenge?.en, 'Showcase creative energy.');
  assert.equal(seed.branding.images[8].solution?.en, 'Fluid lettering and high-contrast colors.');
  assert.equal(seed.branding.images[8].aspect, 'portrait');
  assert.equal(seed.branding.images[9].src, '/assets/aistudio/2F712179-4E73-4612-9BA8-7EA8DEC5FDF8_54edb9a1.jpeg');
  assert.equal(seed.branding.images[9].title?.en, 'Clara M | Clinical Psychologist');
  assert.equal(seed.branding.images[9].challenge?.en, 'Create a sense of safety and calm.');
  assert.equal(seed.branding.images[9].solution?.en, 'Earthy tones and soft, flowing lines.');
  assert.equal(seed.branding.images[9].aspect, 'portrait');
  assert.equal(seed.branding.images[10].src, '/assets/aistudio/9556AE40-4C3E-4082-8DF5-9F9A165A3306_c3eced73.jpeg');
  assert.equal(seed.branding.images[10].title?.en, 'Raw Truth | Fashion Brand Identity');
  assert.equal(seed.branding.images[10].overview?.en, 'A visual identity for a denim-inspired fashion brand built on honesty, confidence and boldness.');
  assert.equal(seed.branding.images[10].challenge?.en, 'Create a strong, recognizable identity that stays consistent across clothing, fragrance and advertising.');
  assert.equal(seed.branding.images[10].solution?.en, 'An interlocking RT monogram, supported by a shield badge and expressive script lettering.');
  assert.equal(seed.branding.images[10].palette?.length, 5);
  assert.equal(seed.branding.images[10].palette?.[0].hex, '#D11A2A');
  assert.equal(seed.branding.images[10].applications?.en, 'Denim jacket, bucket hat, perfume bottle and billboard.');
  assert.equal(seed.branding.images[10].scope?.en, 'Logo Design · Visual Identity · Apparel · Packaging');
  assert.equal(seed.branding.images[10].aspect, 'portrait');
  assert.equal(seed.reach.instagramReelTarget, 103);
  assert.equal(seed.reach.youtubeViewsTarget, 20);
  assert.equal(seed.reach.youtubeSubsTarget, 41);
  assert.equal(seed.contact.displayPhone, '01146912822');
  assert.equal(seed.contact.emailAddress, 'eslamessammohamedd@gmail.com');
  assert.equal(seed.skills.length, 11);

  const result = validatePortfolioUpdate(seed);
  assert.equal(result.ok, true);
});

test('validateSafeUrl allows safe schemes and local asset paths and rejects unsafe URLs', () => {
  assert.equal(validateSafeUrl('https://www.instagram.com/eslamessssam/'), true);
  assert.equal(validateSafeUrl('mailto:eslamessammohamedd@gmail.com'), true);
  assert.equal(validateSafeUrl('/assets/aistudio/photo.jpeg'), true);
  assert.equal(validateSafeUrl('', true), true);
  assert.equal(validateSafeUrl('', false), false);
  assert.equal(validateSafeUrl('javascript:alert(1)'), false);
  assert.equal(validateSafeUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(validateSafeUrl('/assets/../etc/passwd'), false);
});

test('validatePortfolioUpdate rejects tampered unsafe URLs and negative counters', () => {
  const badUrl = createDefaultPortfolioState();
  badUrl.contact.whatsappUrl = 'javascript:alert(1)';
  assert.equal(validatePortfolioUpdate(badUrl).ok, false);

  const badImg = createDefaultPortfolioState();
  badImg.branding.images[0].src = '/assets/../../secret.txt';
  assert.equal(validatePortfolioUpdate(badImg).ok, false);

  const badCount = createDefaultPortfolioState();
  badCount.reach.youtubeViewsTarget = -5;
  assert.equal(validatePortfolioUpdate(badCount).ok, false);

  const seed = createDefaultPortfolioState();
  const ivyProj = seed.projects.find((p) => p.id === 'ivy-cyrene-hotels');
  assert.ok(ivyProj?.videos && ivyProj.videos.length === 2);
  assert.equal(ivyProj.videos[0].src, 'https://youtu.be/18NJYHtFNeI');
  assert.equal(ivyProj.videos[0].poster, '/assets/aistudio/ivy-cyrene-sharm-poster.jpg');
  assert.equal(ivyProj.videos[0].aspect, 'landscape');
  assert.equal(ivyProj.videos[1].src, 'https://youtu.be/BIicOwX70us');
  assert.equal(ivyProj.videos[1].poster, '/assets/aistudio/ivy-cyrene-island-poster.jpg');
  assert.equal(ivyProj.videos[1].aspect, 'landscape');

  const photoProj = seed.projects.find((p) => p.id === 'photography-filmmaking-collection');
  assert.ok(photoProj?.videos && photoProj.videos.length === 2);
  assert.equal(photoProj.videos[0].src, '/assets/aistudio/ivy-hotels-film.mp4');
  assert.equal(photoProj.videos[0].poster, '/assets/aistudio/ivy-hotels-film-poster.jpg');
  assert.equal(photoProj.videos[0].aspect, 'landscape');
  assert.equal(photoProj.videos[1].src, '/assets/aistudio/ivy-halloween-reel.mp4');
  assert.equal(photoProj.videos[1].poster, '/assets/aistudio/ivy-halloween-reel-poster.jpg');
  assert.equal(photoProj.videos[1].aspect, 'portrait');

  const badVideo = createDefaultPortfolioState();
  const badPhotoProj = badVideo.projects.find((p) => p.id === 'photography-filmmaking-collection');
  assert.ok(badPhotoProj?.videos?.[0]);
  badPhotoProj.videos[0].src = 'javascript:alert(1)';
  assert.equal(validatePortfolioUpdate(badVideo).ok, false);

  const badAspect = createDefaultPortfolioState();
  const badAspectProj = badAspect.projects.find((p) => p.id === 'photography-filmmaking-collection');
  assert.ok(badAspectProj?.videos?.[1]);
  (badAspectProj.videos[1] as { aspect?: string }).aspect = 'ultrawide';
  assert.equal(validatePortfolioUpdate(badAspect).ok, false);

  assert.ok(seed.uxCaseStudy);
  assert.equal(seed.uxCaseStudy.pdfUrl, '/assets/aistudio/IVY-Hotel-OS-revised_5c944b91.pdf');
  assert.equal(seed.uxCaseStudy.slides.length, 10);
  assert.equal(seed.uxCaseStudy.slides[0].src, '/assets/aistudio/ivy-hotel-os-revised/page-01.jpg');
  assert.equal(seed.uxCaseStudy.categories?.length, 2);
  assert.equal(seed.uxCaseStudy.projects?.length, 9);
  assert.equal(seed.uxCaseStudy.projects?.[0].title.en, 'IVY Hotels & Resorts');
  assert.equal(seed.uxCaseStudy.projects?.[0].categoryId, 'mobile-apps');
  assert.equal(seed.uxCaseStudy.projects?.[0].src, '/assets/aistudio/2D980A58-96D6-4F1D-9B20-07A882ACA2FA_7f0d22b6.jpeg');
  assert.equal(seed.uxCaseStudy.projects?.[1].title.en, 'Nest & Co. | Real Estate');
  assert.equal(seed.uxCaseStudy.projects?.[2].title.en, 'GLOW° | Beauty Studio');
  assert.equal(seed.uxCaseStudy.projects?.[3].title.en, 'ZENCHA | Matcha Store');
  assert.equal(seed.uxCaseStudy.projects?.[4].title.en, 'FloraVibe | Plant Store');
  assert.equal(seed.uxCaseStudy.projects?.[5].title.en, 'Velvet Cup | Coffee');
  assert.equal(seed.uxCaseStudy.projects?.[6].title.en, 'Coffee Ordering App');
  assert.equal(seed.uxCaseStudy.projects?.[7].title.en, 'VORA | Fashion Store');
  assert.equal(seed.uxCaseStudy.projects?.[7].categoryId, 'web-design');
  assert.equal(seed.uxCaseStudy.projects?.[8].title.en, 'L’Arôme | Restaurant');

  const badUx = createDefaultPortfolioState();
  assert.ok(badUx.uxCaseStudy);
  badUx.uxCaseStudy.pdfUrl = 'javascript:alert(1)';
  assert.equal(validatePortfolioUpdate(badUx).ok, false);

  const badUxProj = createDefaultPortfolioState();
  assert.ok(badUxProj.uxCaseStudy?.projects?.[0]);
  badUxProj.uxCaseStudy.projects[0].src = 'javascript:alert(1)';
  assert.equal(validatePortfolioUpdate(badUxProj).ok, false);

  assert.ok(seed.graphicDesign);
  assert.equal(seed.graphicDesign.categories.length, 3);
  assert.equal(seed.graphicDesign.posters.length, 12);
  assert.equal(seed.graphicDesign.posters[0].title.en, 'Visit Siwa');
  assert.equal(seed.graphicDesign.posters[0].categoryId, 'tourism');
  assert.equal(seed.graphicDesign.posters[5].title.en, 'Jewel of Jordan');
  assert.equal(seed.graphicDesign.posters[5].categoryId, 'arabic-typography');
  assert.equal(seed.graphicDesign.posters[11].title.en, 'Chill');
  assert.equal(seed.graphicDesign.posters[11].categoryId, 'art-editorial');

  const badGd = createDefaultPortfolioState();
  assert.ok(badGd.graphicDesign);
  badGd.graphicDesign.posters[0].src = 'javascript:alert(1)';
  assert.equal(validatePortfolioUpdate(badGd).ok, false);

  assert.ok(seed.logoDesign);
  assert.equal(seed.logoDesign.logos.length, 6);
  assert.equal(seed.logoDesign.logos[0].title.en, 'Asala');
  assert.equal(seed.logoDesign.logos[0].src, '/assets/aistudio/57AC08AC-1E69-4811-96C6-959FD3F78E1E_bd983a0b.jpeg');
  assert.equal(seed.logoDesign.logos[1].title.en, 'Yasmina');
  assert.equal(seed.logoDesign.logos[2].title.en, 'Zamara | Rooftop & Bar');
  assert.equal(seed.logoDesign.logos[3].title.en, 'Elixir | Bistro');
  assert.equal(seed.logoDesign.logos[4].title.en, 'Harmony | Animal Behaviourist');
  assert.equal(seed.logoDesign.logos[5].title.en, 'Zaya');

  const badLogo = createDefaultPortfolioState();
  assert.ok(badLogo.logoDesign);
  badLogo.logoDesign.logos[0].src = 'javascript:alert(1)';
  assert.equal(validatePortfolioUpdate(badLogo).ok, false);

  const badHex = createDefaultPortfolioState();
  assert.ok(badHex.branding.images[10].palette?.[0]);
  badHex.branding.images[10].palette[0].hex = 'not-a-hex';
  assert.equal(validatePortfolioUpdate(badHex).ok, false);

  assert.ok(seed.menuDesign);
  assert.equal(seed.menuDesign.menus.length, 9);
  assert.equal(seed.menuDesign.menus[0].title.en, 'Fast Food Menu');
  assert.equal(seed.menuDesign.menus[0].src, '/assets/aistudio/0CFFC68A-A9AE-4F6D-8CFC-DA31BF031880_f2ac29fc.jpeg');
  assert.equal(seed.menuDesign.menus[1].title.en, 'Artisan Pizza Menu');
  assert.equal(seed.menuDesign.menus[2].title.en, 'Snacks Menu');
  assert.equal(seed.menuDesign.menus[3].title.en, 'L’Olivo | Mediterranean Kitchen');
  assert.equal(seed.menuDesign.menus[4].title.en, 'The Green Basil | Bistro & Kitchen');
  assert.equal(seed.menuDesign.menus[5].title.en, 'Thyme & Hearth');
  assert.equal(seed.menuDesign.menus[6].title.en, 'La Trinchera | Burgers');
  assert.equal(seed.menuDesign.menus[7].title.en, 'Brasa & Alma | Grill');
  assert.equal(seed.menuDesign.menus[8].title.en, 'Fresh Dishes Menu');

  const badMenu = createDefaultPortfolioState();
  assert.ok(badMenu.menuDesign);
  badMenu.menuDesign.menus[0].src = 'javascript:alert(1)';
  assert.equal(validatePortfolioUpdate(badMenu).ok, false);

  assert.ok(seed.flyerDesign);
  assert.equal(seed.flyerDesign.categories.length, 2);
  assert.equal(seed.flyerDesign.flyers.length, 9);
  assert.equal(seed.flyerDesign.flyers[0].title.en, 'Sync Sundays');
  assert.equal(seed.flyerDesign.flyers[0].categoryId, 'nightlife-events');
  assert.equal(seed.flyerDesign.flyers[0].src, '/assets/aistudio/0387DB7B-4853-4749-AF15-991619A8857E_55bfe6bd.jpeg');
  assert.equal(seed.flyerDesign.flyers[1].title.en, 'Holiday Party');
  assert.equal(seed.flyerDesign.flyers[2].title.en, 'Viernes');
  assert.equal(seed.flyerDesign.flyers[3].title.en, 'Friday 11th');
  assert.equal(seed.flyerDesign.flyers[4].title.en, 'Chill Out');
  assert.equal(seed.flyerDesign.flyers[5].title.en, 'Creative Conference');
  assert.equal(seed.flyerDesign.flyers[6].title.en, 'Tyler: A New Era of Color');
  assert.equal(seed.flyerDesign.flyers[6].categoryId, 'art-campaigns');
  assert.equal(seed.flyerDesign.flyers[7].title.en, 'The Corporate');
  assert.equal(seed.flyerDesign.flyers[8].title.en, 'Peugeot 504');

  const badFlyer = createDefaultPortfolioState();
  assert.ok(badFlyer.flyerDesign);
  badFlyer.flyerDesign.flyers[0].src = 'javascript:alert(1)';
  assert.equal(validatePortfolioUpdate(badFlyer).ok, false);
});
