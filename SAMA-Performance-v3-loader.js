/* SAMA Performance V3 loader — paste this inline in Salla custom JavaScript.
   Keep the independent launch-notice script below it. */
(function(){
'use strict';
if(window.__SAMA_V3_BOOT__)return;
window.__SAMA_V3_BOOT__=true;
const home=/^\/(?:ar|en)?\/?$/.test(location.pathname);
const q = (s, r = document) => r.querySelector(s);
const qa = (s, r = document) => Array.from(r.querySelectorAll(s));
const ar = () =>
(document.documentElement.lang || '').toLowerCase().startsWith('ar')
|| document.body?.classList.contains('rtl');
const t = (a, b) => ar() ? a : b;
const make = (tag, cls, txt) => {
const e = document.createElement(tag);
if (cls) e.className = cls;
if (txt) e.textContent = txt;
return e;
};
const section = id =>
q('main section[component-id="' + id + '"]');
function category(id) {
const a = qa('header a[href]').find(x => {
try {
let u = new URL(x.href);
return u.origin === location.origin &&
u.pathname.replace(/\/$/, '').endsWith('/c' + id);
} catch (_) {
return false;
}
});
const locale = ar() ? '/ar' : '/en';
return a?.href || (Object.values(C).includes(id) ? locale + '/-/c' + id : '');
}
const C = {
laptop: '2143151889',
desktop: '1342945559',
monitor: '284656158',
printer: '319803400',
ink: '1550794675',
access: '459744531',
computer: '1825898249'
};
const cdn =
'https://cdn.files.salla.network/products/1231139076/';
// The hero no longer depends on which product component hydrates first.
const HOME_ART = Object.freeze({
  laptop: cdn + 'e25dad60-ffc6-4273-856a-d6ae4c4adcef-thumbnail.webp',
  desktop: cdn + '6a7ba8f0-3d15-4dfd-8a08-90fe0089e4c3-standard.webp',
  monitor: cdn + '9e9c5ab2-7cbd-44ed-bf57-006983196b32-standard.webp',
  printer: cdn + 'fc16da11-8495-46a8-9169-d391f0d2f210-standard.webp',
  access: cdn + '0f9e3901-25f6-4186-917c-9bc4fd83623c-standard.webp',
  ink: ''
});
function preloadHero() {
  if (!document.body?.classList.contains('index') || !document.head || q('#sama-v2-hero')) return;
  if (qa('link[rel="preload"][as="image"]', document.head).some(x=>x.href===HOME_ART.laptop)) return;
  const link = make('link');
  link.rel = 'preload'; link.as = 'image';
  link.setAttribute('fetchpriority','high');
  link.href = HOME_ART.laptop;
  document.head.append(link);
}
function picture(src, alt = '', high = false) {
const im = make('img');
im.alt = alt;
im.width = 300;
im.height = 300;
im.loading = high ? 'eager' : 'lazy';
im.decoding = 'async';
im.fetchPriority = high ? 'high' : 'low';
im.src = src;
return im;
}
function buttonLabel(txt) {
return make('span', 'sama-v2-btn', txt);
}
function heading(title) {
const h = make('div', 'sama-v2-head');
h.append(make('h2', '', title));
return h;
}
function newBlock(cls, id) {
const e = make('section', 's-block sama-v2-block ' + cls);
e.id = id;
return e;
}
function promo(cls, title, cta, href, src, fallback) {
const a = make('a', cls);
a.href = href;
const text = make('div');
text.append(
make('h3', '', title),
buttonLabel(cta)
);
a.append(text);
a.append(
src
? picture(src)
: make(
'span',
'sama-v2-ink-note',
fallback || t('أحبار', 'INK')
)
);
return a;
}
function createHome() {
if (
!document.body.classList.contains('index') ||
q('#sama-v2-hero')
) return;
if (getComputedStyle(document.body).getPropertyValue('--sama-v2-css').trim() !== '1') return;
const main = q('#main-content');
if (!main) return;
const urls = Object.fromEntries(
Object.entries(C).map(
([k, v]) => [k, category(v)]
)
);
if (!Object.values(urls).every(Boolean)) return;
preloadHero();
const hero = newBlock(
'sama-v2-hero',
'sama-v2-hero'
);
const big = make('a', 'sama-v2-mainbanner');
big.href = urls.computer;
const info = make('div');
info.append(
make(
'h2',
'',
t(
'تقنية ترتقي بأعمالك',
'Technology that elevates your work'
)
),
make(
'p',
'',
t(
'أجهزة كمبيوتر وشاشات وملحقات للعمل والدراسة.',
'Computers, displays and accessories for work and study.'
)
),
buttonLabel(t('تسوق الآن', 'Shop now'))
);
const art = make('div', 'sama-v2-art');
art.append(
picture(HOME_ART.laptop, '', true)
);
big.append(info, art);
const mini = make('div', 'sama-v2-miniwrap');
mini.append(
promo(
'sama-v2-mini',
t(
'طابعات للمكتب والمنزل',
'Printers for home & office'
),
t('تسوق الطابعات', 'Shop printers'),
urls.printer,
HOME_ART.printer
),
promo(
'sama-v2-mini sama-v2-ink',
t(
'أحبار ولوازم الطباعة',
'Ink & printing supplies'
),
t('تسوق الأحبار', 'Shop ink'),
urls.ink,
HOME_ART.ink,
t('لوازم الطباعة', 'PRINT')
)
);
hero.append(big, mini);
const cats = newBlock(
'sama-v2-categories',
'sama-v2-categories'
);
cats.append(
heading(
t('تسوق حسب التصنيف', 'Shop by category')
)
);
const cg = make('div', 'sama-v2-category-grid');
const categories = [
['laptop', 'لابتوبات', 'Laptops'],
['desktop', 'أجهزة الكمبيوتر', 'Desktop PCs'],
['monitor', 'الشاشات', 'Monitors'],
['printer', 'الطابعات', 'Printers'],
['ink', 'الأحبار والمستلزمات', 'Ink & supplies'],
['access', 'كيبورد وماوس', 'Keyboards & mice']
];
categories.forEach(([key, arabic, english]) => {
const a = make('a', 'sama-v2-category');
a.href = urls[key];
const src = HOME_ART[key];
a.append(
src
? picture(src)
: make(
'span',
'sama-v2-ink-note',
t('أحبار', 'INK')
),
make('span', '', t(arabic, english))
);
cg.append(a);
});
cats.append(cg);
const promos = newBlock(
'sama-v2-promos',
'sama-v2-promos'
);
promos.append(
promo(
'sama-v2-promo',
t(
'لابتوبات للأعمال والإنتاجية',
'Laptops for work & productivity'
),
t('تسوق الآن', 'Shop now'),
urls.laptop,
HOME_ART.laptop
),
promo(
'sama-v2-promo',
t(
'حلول الطباعة للمكاتب',
'Office printing solutions'
),
t('تسوق الآن', 'Shop now'),
urls.printer,
HOME_ART.printer
)
);
main.prepend(hero,cats,promos);
const old=section('854076693');
if(old) old.hidden=true;
for (const id of ['364698343', '1986191848']) {
const s = section(id);
if (s) s.hidden = true;
}
document.body.classList.add('sama-v2-home');
document.documentElement.classList.remove('sama-v2-loading','sama-v2-failed');
}

const root=document.documentElement;
let observer;
function mount(){
  if(!home||!document.body?.classList.contains('salla-1298199463')||
     !document.body.classList.contains('index')||!q('#main-content'))return false;
  try{createHome();}catch(error){console.warn('[SAMA early home]',error);}
  if(!q('#sama-v2-hero'))return false;
  observer?.disconnect();
  root.classList.remove('sama-v3-loading');
  return true;
}
if(home){
  root.classList.add('sama-v3-loading');
  // Discover the LCP image before the complete enhancement script arrives.
  if(!qa('link[rel="preload"][as="image"]',document.head).some(x=>x.href===HOME_ART.laptop)){
    const link=make('link');
    link.rel='preload';link.as='image';link.setAttribute('fetchpriority','high');
    link.href=HOME_ART.laptop;
    document.head.append(link);
  }
  if(!mount()){
    observer=new MutationObserver(mount);
    observer.observe(root,{childList:true,subtree:true});
    document.addEventListener('DOMContentLoaded',mount,{once:true});
    setTimeout(()=>{observer?.disconnect();if(!mount())root.classList.remove('sama-v3-loading');},7000);
  }
}
if(document.getElementById('sama-performance'))return;
const script=make('script');
script.id='sama-performance';
script.async=true;
script.src='https://cdn.jsdelivr.net/gh/MonaHasanin/SAMA@93d2d3dee846b890d97c47f9ac60ab6a7dc110cf/SAMA-Performance-v3.js';
script.onerror=()=>{
  root.classList.remove('sama-v3-loading','sama-v2-loading');
  if(!q('#sama-v2-hero'))root.classList.add('sama-v2-failed');
  script.remove();
  const fallback=make('script');
  fallback.id='sama-performance';
  fallback.async=true;
  fallback.src='https://cdn.jsdelivr.net/gh/MonaHasanin/SAMA@fe30aa8ba66abb37be39cb876de41664a5cdaa4e/SAMA-Performance-v2.js';
  document.head.append(fallback);
};
document.head.append(script);
})();
