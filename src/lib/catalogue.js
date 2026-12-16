export const categories = {
  all: { fa: 'همه تجربه‌ها', en: 'All experiences', ar: 'كل التجارب' },
  immersive: { fa: 'بازی‌های ماجراجویی', en: 'Immersive', ar: 'المغامرات' },
  active: { fa: 'رقابتی و گروهی', en: 'Active & social', ar: 'جماعية وتنافسية' },
  kids: { fa: 'دنیای کودک', en: 'Kids & family', ar: 'الأطفال والعائلة' },
};
const artwork = {
  'لیزر-تگ': '/seo-lasertag.webp',
  'لیزر-ماز': '/laser-maze-detail.webp',
  'بسکتبال-شهربازی': '/basketball-action.webp',
  'فان-تاچ': '/ft1.webp',
  'اتاق-فرار': '/escaperoom_hero.webp',
  'خانه-کودک': '/kids-club-softplay.webp',
  'حریم-وحشت': '/horrorzone.webp',
  'سینما-وحشت': '/horrorcinema.webp',
  'تیراندازی-چهار-نفره': '/ta2.webp',
  'آتش-نشان': '/atashneshan.png',
  'بیل-مکانیکی': '/bil1.webp',
}
const items = [
  ['لیزر-تگ','immersive','tag','#6195ff', ['لیزر تگ','Laser tag','ليزر تاغ'], ['تجربه‌ای گروهی در یک دنیای نور و هیجان.','Team play, immersive arenas and a little friendly competition.','لعب جماعي في عالم من الضوء والحماس.']],
  ['لیزر-ماز','immersive','maze','#b8ef79', ['لیزر ماز','Laser maze','متاهة الليزر'], ['چالش عبور از پرتوها؛ تمرکز، حرکت و هیجان.','A challenge of movement, focus and laser beams.','تحدٍ للحركة والتركيز بين أشعة الليزر.']],
  ['بسکتبال-شهربازی','active','basket','#ffbd59', ['بسکتبال شهربازی','Basketball arena','كرة سلة الملاهي'], ['رقابت‌های کوتاه و پرانرژی که دوباره شروع می‌شوند.','Quick rounds. Big energy. One more shot.','جولات سريعة وطاقة كبيرة ومنافسة متجددة.']],
  ['فان-تاچ','active','touch','#c4a4ff', ['فان تاچ','Fun Touch','فان تاتش'], ['دیوار نور، سرعت واکنش و یک رقابت متفاوت.','An interactive wall that turns reactions into competition.','جدار تفاعلي يحول سرعة الاستجابة إلى منافسة.']],
  ['اتاق-فرار','immersive','door','#f68e76', ['اتاق فرار','Escape room','غرفة الهروب'], ['داستانی که مهمانان شما بخشی از آن می‌شوند.','A story your visitors can step inside.','قصة يصبح زوارك جزءًا منها.']],
  ['خانه-کودک','kids','blocks','#77d5c2', ['خانه کودک','Kids’ play space','مساحة لعب الأطفال'], ['فضایی برای کشف، حرکت و بازی در کنار هم.','A space for little explorers and big imaginations.','مساحة للاكتشاف والحركة والخيال.']],
  ['حریم-وحشت','immersive','door','#fa829d', ['حریم وحشت','Horror zone','حريم الرعب'], ['فضاسازی و روایت برای تجربه‌ای فراموش‌نشدنی.','Atmosphere and storytelling for a memorable experience.','أجواء وسرد قصصي لتجربة لا تُنسى.']],
  ['سینما-وحشت','immersive','cinema','#e39cff', ['سینما وحشت','Horror cinema','سينما الرعب'], ['ترکیب سینما و هیجان در یک تجربه جمعی.','Cinema meets suspense in a shared experience.','السينما والتشويق في تجربة جماعية.']],
  ['تیراندازی-چهار-نفره','active','target','#76c9fa', ['تیراندازی چهار نفره','Four-player shooting','رماية لأربعة لاعبين'], ['تمرکز و رقابت، برای چهار بازیکن در کنار هم.','Four players. Shared focus. Friendly rivalry.','أربعة لاعبين وتركيز ومنافسة مشتركة.']],
  ['آتش-نشان','kids','target','#ffad7a', ['بازی آتش‌نشان','Firefighter game','لعبة الإطفاء'], ['بازی تعاملی با حال‌وهوای یک مأموریت قهرمانانه.','An interactive game with a heroic mission.','لعبة تفاعلية بروح المهمة البطولية.']],
  ['بیل-مکانیکی','kids','blocks','#edcf64', ['بیل مکانیکی کودک','Kids’ excavator','حفارة الأطفال'], ['تجربه کنترل و کشف برای ماجراجویان کوچک.','Hands-on discovery for young adventurers.','اكتشاف عملي للمغامرين الصغار.']],
];
export function getCatalogue(locale = 'fa') {
  const index = { fa: 0, en: 1, ar: 2 }[locale] ?? 0;
  return items.map(([slug,category,art,color,names,descriptions], i) => ({
    id: `catalogue-${i+1}`, slug, category, art, color, name: names[index], short_description: descriptions[index],
    images: [artwork[slug]], background_video: null,
  }));
}
export function filterCatalogue(items, query = '', category = 'all') {
  const normalize = text => String(text).normalize('NFKC').toLocaleLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک');
  const term = normalize(query.trim());
  return items.filter(item => (category === 'all' || item.category === category) && normalize(`${item.name} ${item.short_description} ${item.slug}`).includes(term));
}
export function mergeCatalogue(products, locale) {
  const base = getCatalogue(locale), bySlug = new Map(base.map(item => [item.slug, item]));
  for (const product of products || []) bySlug.set(product.slug, { ...bySlug.get(product.slug), art: 'touch', color: '#6195ff', category: 'active', ...bySlug.get(product.slug), ...product });
  return [...bySlug.values()];
}
