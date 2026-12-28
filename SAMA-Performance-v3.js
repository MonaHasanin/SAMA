/* SAMA Performance V3 — early homepage, bounded home hydration; existing header and commerce features */
(function () {
'use strict';
if (window.__SAMA_EMERALD_V2__) return;
window.__SAMA_EMERALD_V2__ = true;
const q = (s, r = document) => r.querySelector(s);
const qa = (s, r = document) => Array.from(r.querySelectorAll(s));
const SALLA = 'salla-1298199463';
// Keep header layout independent from the Salla custom-CSS size limit.
const headerCSS = document.createElement('style');
headerCSS.id = 'sama-critical-header-v11';
headerCSS.textContent = `/* SAMA header v1.1: independent of truncated theme custom CSS */
body.salla-1298199463 #sama-desktop-menu{display:none!important;}
body.salla-1298199463 .main-nav-container [data-testid="store-header-logo"]{
  display:flex!important;align-items:center!important;justify-content:center!important;
  flex-shrink:0!important;overflow:hidden!important;box-sizing:border-box;
  width:clamp(104px,35vw,138px)!important;height:clamp(44px,14vw,56px)!important;
  padding:0!important;background:transparent!important;
}
body.salla-1298199463 .main-nav-container [data-testid="store-header-logo"] img{
  display:block!important;width:100%!important;height:100%!important;
  max-width:none!important;max-height:none!important;object-fit:cover!important;
  object-position:center!important;mix-blend-mode:multiply!important;
}
@media (min-width:1024px){
  body.salla-1298199463.sama-v2-header #mainnav{
    height:var(--sama-nav-height,125px)!important;
    min-height:var(--sama-nav-height,125px)!important;
    max-height:none!important;align-items:flex-start!important;
    background:#fff!important;overflow:visible!important;
  }
  body.salla-1298199463.sama-v2-header #mainnav>.inner{
    width:100%!important;min-width:0;overflow:visible!important;
  }
  body.salla-1298199463.sama-v2-header .sama-header-row{
    display:grid!important;grid-template-columns:minmax(150px,auto) minmax(0,1fr) auto!important;
    grid-template-rows:minmax(76px,auto) auto!important;
    column-gap:clamp(10px,2vw,28px)!important;align-items:center!important;
    width:100%;height:auto!important;min-width:0;overflow:visible!important;
  }
  body.salla-1298199463.sama-v2-header .sama-header-leading{display:contents!important;}
  body.salla-1298199463.sama-v2-header .sama-header-leading>.navbar-brand{
    grid-column:1;grid-row:1;justify-self:start;
    width:clamp(150px,13vw,180px)!important;height:clamp(60px,5vw,70px)!important;
  }
  body.salla-1298199463.sama-v2-header .sama-desktop-search{
    grid-column:2;grid-row:1;min-width:0!important;width:100%!important;
    max-width:780px;justify-self:center;
  }
  body.salla-1298199463.sama-v2-header .sama-header-actions{
    grid-column:3;grid-row:1;justify-self:end;min-width:0;
  }
  body.salla-1298199463.sama-v2-header .sama-header-leading>custom-main-menu{
    grid-column:1/-1;grid-row:2;min-width:0;width:100%;border-top:1px solid #edf0ee;
  }
  body.salla-1298199463.sama-v2-header.sama-menu-ready .sama-header-leading:has(>#sama-desktop-menu)>custom-main-menu{display:none!important;}
  body.salla-1298199463.sama-v2-header.sama-menu-ready .sama-header-leading>#sama-desktop-menu{
    display:block!important;grid-column:1/-1;grid-row:2;position:relative;
    width:100%;min-width:0;z-index:40;overflow:visible!important;
    background:#fff;border-top:1px solid #edf0ee;
  }
  #sama-desktop-menu .sama-menu-list{
    display:flex!important;flex-wrap:wrap;align-items:center;justify-content:center;
    gap:0 clamp(4px,1vw,16px);margin:0!important;padding:0!important;min-height:48px;list-style:none!important;
  }
  #sama-desktop-menu .sama-menu-item{
    display:flex!important;align-items:center;position:relative;min-width:0;
    list-style:none!important;margin:0!important;padding:0!important;
  }
  #sama-desktop-menu .sama-menu-link{
    display:flex;align-items:center;min-height:48px;font-size:clamp(12px,1vw,15px);
    line-height:1.4;padding:10px 4px;font-weight:700;color:#172823;
    border-bottom:2px solid transparent;text-decoration:none;white-space:nowrap;
  }
  #sama-desktop-menu .sama-menu-item:hover>.sama-menu-link,
  #sama-desktop-menu .sama-menu-link[aria-current="page"]{border-color:#064936;color:#064936;}
  #sama-desktop-menu .sama-menu-offer>a{color:#b42331;}
  #sama-desktop-menu .sama-menu-toggle{
    display:grid;place-items:center;width:24px;height:34px;border:0;border-radius:6px;
    padding:0;background:transparent;color:#064936;cursor:pointer;font-size:16px;
  }
  #sama-desktop-menu .sama-menu-toggle[aria-expanded="true"]{background:#edf5f0;}
  #sama-desktop-menu .sama-menu-dropdown{
    position:absolute;inset-block-start:100%;inset-inline-start:0;width:232px;
    max-width:calc(100vw - 32px);max-height:min(60vh,380px);overflow:auto;
    margin:0;padding:8px;z-index:100;background:#fff;border:1px solid #e1e6e3;
    border-radius:0 0 10px 10px;box-shadow:0 12px 30px #04372b18;
  }
  #sama-desktop-menu .sama-menu-item:nth-last-child(-n+3) .sama-menu-dropdown{inset-inline-start:auto;inset-inline-end:0;}
  #sama-desktop-menu .sama-menu-dropdown[hidden]{display:none!important;}
  #sama-desktop-menu .sama-menu-dropdown a{
    display:block;color:#172823;font-size:13px;font-weight:600;line-height:1.6;
    padding:10px 12px;white-space:normal;text-decoration:none;border-radius:6px;
  }
  #sama-desktop-menu .sama-menu-dropdown a:hover,#sama-desktop-menu .sama-menu-dropdown a:focus-visible{
    background:#edf5f0;color:#064936;
  }
  #sama-desktop-menu :is(a,button):focus-visible{outline:2px solid #087554;outline-offset:2px;}
}
`;
(document.head || document.documentElement).appendChild(headerCSS);

const ar = () =>
(document.documentElement.lang || '').toLowerCase().startsWith('ar')
|| document.body.classList.contains('rtl');
const t = (a, b) => ar() ? a : b;
const make = (tag, cls, txt) => {
const e = document.createElement(tag);
if (cls) e.className = cls;
if (txt) e.textContent = txt;
return e;
};
const section = id =>
q('main section[component-id="' + id + '"]');
const shadow = id =>
q('[component-name]', section(id) || document.createElement('div'))?.shadowRoot;
const clean = v =>
String(v || '').replace(/\s+/g, ' ').trim();
const internal = val => {
try {
const u = new URL(val, location.href);
return u.origin === location.origin ? u.href : '';
} catch (_) {
return '';
}
};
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
const images = {
laptop: 'ebf7fbf9-18e2-4030-846a-77df9251b665-thumbnail.webp',
desktop: '6a7ba8f0-3d15-4dfd-8a08-90fe0089e4c3-standard.webp',
monitor: '7c4d308a-2321-4b8a-add1-913a49df96a2-thumbnail.webp',
printer: 'e1d29197-d7f6-4f9a-83a6-d4ab172c7209-thumbnail.webp',
access: 'd060efb9-9fcf-4b97-bbed-40ca015c3a23-thumbnail.webp'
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
const tests = {
laptop: /لابتوب|laptop|notebook/i,
desktop: /كمبيوتر|desktop|tower|optiplex/i,
monitor: /^شاشة|^monitor|gaming monitor/i,
printer: /طابعة|printer|فاكس|fax/i,
access: /كيبورد|ماوس|لوحة مفاتيح|keyboard|mouse/i,
ink: /حبر|toner|cartridge|ink/i
};
function products() {
const map = new Map();
for (const host of qa('main [component-name]')) {
if (!host.shadowRoot) continue;
for (const card of qa('.product-card', host.shadowRoot)) {
const a = q('.product-title[href]', card);
const link = a && internal(a.href);
const img = q('img', card);
if (!link ||
!/\/p\d+\/?$/.test(new URL(link).pathname) ||
!img) continue;
const title = clean(a.textContent);
const src =
img.currentSrc ||
img.getAttribute('src') ||
'';
if (!title || !/^https:\/\//i.test(src)) continue;
const price =
clean(q('.current-price', card)?.textContent);
if (!map.has(link)) {
map.set(link, {
link,
title,
src,
price
});
}
}
}
if (map.size >= 4) return [...map.values()];
const locale = ar() ? '/ar' : '/en';
const featured = [
['hp-255-g10-ryzen-5-7535u-8gb-512gb/p1449939828', 'لابتوب HP 255 G10', 'HP 255 G10 laptop', 'e25dad60-ffc6-4273-856a-d6ae4c4adcef'],
['samsung-s3-s33gf-24-fhd-100hz/p1245395452', 'شاشة سامسونج S3', 'Samsung S3 monitor', '9e9c5ab2-7cbd-44ed-bf57-006983196b32'],
['brother-dcp-l2540dw-wireless-laser-printer/p88612472', 'طابعة بروذر DCP-L2540DW', 'Brother DCP-L2540DW printer', 'fc16da11-8495-46a8-9169-d391f0d2f210'],
['philips-spk7347b-wireless-mouse-1200dpi/p1116741060', 'ماوس فيليبس SPK7347B', 'Philips SPK7347B mouse', '0f9e3901-25f6-4186-917c-9bc4fd83623c']
];
const productId = url => new URL(url).pathname.split('/').filter(Boolean).at(-1);
const represented = new Set([...map.keys()].map(productId));
for (const [path, arabic, english, image] of featured) {
const link = new URL(locale + '/' + path, location.origin).href;
if (represented.has(productId(link))) continue;
map.set(link, { link, title: t(arabic, english), src: cdn + image + '-standard.webp' });
}
return [...map.values()];
}
function imageFor(key, list) {
const p = list.find(p =>
tests[key]?.test(p.title) &&
(key !== 'ink' || !tests.printer.test(p.title))
);
return p
? p.src
: images[key]
? cdn + images[key]
: '';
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
const old = section('854076693') || q('.s-block--bundle-hero-slider');
if (!main || (old && old.parentElement !== main)) return;
// A direct native component provides a mount anchor even if the old hero
// is later disabled in Salla, removing its unnecessary eager image request.
const anchor = old || q(':scope > section.s-block[component-id]', main);
if (!anchor) return;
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
anchor.before(hero, cats, promos);
if (old) old.hidden = true;
for (const id of ['364698343', '1986191848']) {
const s = section(id);
if (s) s.hidden = true;
}
document.body.classList.add('sama-v2-home');
document.documentElement.classList.remove('sama-v2-loading','sama-v2-failed');
}
let activeNeed = 'office';
const needs = [
{
key: 'office',
ar: 'للاستخدام المكتبي',
en: 'Office',
cats: ['desktop', 'monitor', 'access', 'printer'],
link: 'computer'
},
{
key: 'business',
ar: 'للأعمال',
en: 'Business',
cats: ['laptop', 'desktop', 'printer', 'monitor'],
link: 'computer'
},
{
key: 'study',
ar: 'للدراسة',
en: 'Study',
cats: ['laptop', 'access', 'monitor'],
link: 'laptop'
},
{
key: 'print',
ar: 'للطباعة',
en: 'Printing',
cats: ['printer', 'ink'],
link: 'printer'
}
];
function chooseItems(list, spec) {
const result = [];
spec.cats.forEach(key => {
const p = list.find(p =>
tests[key].test(p.title) &&
!result.some(x => x.link === p.link)
);
if (p) result.push(p);
});
for (const p of list) {
if (result.length >= 4) break;
if (
spec.cats.some(
key => tests[key].test(p.title)
) &&
!result.some(x => x.link === p.link)
) {
result.push(p);
}
}
return result.slice(0, 4);
}
let lastNeedSignature = '';
function renderNeed(force = false) {
const host = q('#sama-v2-needs');
if (!host) return;
const spec =
needs.find(n => n.key === activeNeed) ||
needs[0];
const selected =
chooseItems(products(), spec);
const signature =
JSON.stringify([activeNeed, selected]);
if (!force && signature === lastNeedSignature) return;
lastNeedSignature = signature;
const panel = q('.sama-v2-product-grid', host);
panel.replaceChildren();
selected.forEach(p => {
const a = make('a', 'sama-v2-card');
a.href = p.link;
a.append(
picture(p.src, p.title),
make('h3', '', p.title)
);
if (p.price) {
const price =
p.price +
(/SAR|ر\.س|ريال/i.test(p.price)
? ''
: ' ' + t('ر.س', 'SAR'));
a.append(
make('div', 'sama-v2-price', price)
);
}
a.append(
buttonLabel(t('عرض المنتج', 'View product'))
);
panel.append(a);
});
const more = q('.sama-v2-needlink', host);
more.href = category(C[spec.link]);
more.textContent = t(
'عرض المزيد من المنتجات',
'View more products'
);
qa('[role=tab]', host).forEach(b => {
b.setAttribute(
'aria-selected',
String(b.dataset.need === spec.key)
);
b.tabIndex =
b.dataset.need === spec.key ? 0 : -1;
});
panel.setAttribute(
'aria-labelledby',
'sama-tab-' + spec.key
);
}
function createNeeds() {
if (
!q('#sama-v2-hero') ||
q('#sama-v2-needs')
) return;
const host = newBlock(
'sama-v2-needs',
'sama-v2-needs'
);
host.append(
heading(t('تسوق حسب احتياجك', 'Shop by need'))
);
const tabs = make('div', 'sama-v2-tabs');
tabs.setAttribute('role', 'tablist');
tabs.setAttribute(
'aria-label',
t('اختر استخدامك', 'Choose your use')
);
const panel = make('div', 'sama-v2-product-grid');
panel.id = 'sama-v2-need-panel';
panel.setAttribute('role', 'tabpanel');
needs.forEach(spec => {
const b = make(
'button',
'',
t(spec.ar, spec.en)
);
b.type = 'button';
b.id = 'sama-tab-' + spec.key;
b.dataset.need = spec.key;
b.setAttribute('role', 'tab');
b.setAttribute('aria-controls', panel.id);
b.addEventListener('click', () => {
activeNeed = spec.key;
renderNeed(true);
});
b.addEventListener('keydown', e => {
if (
!['ArrowLeft', 'ArrowRight', 'Home', 'End']
.includes(e.key)
) return;
e.preventDefault();
const buttons = qa('button', tabs);
const i = buttons.indexOf(b);
let n =
e.key === 'Home'
? 0
: e.key === 'End'
? buttons.length - 1
: (
i +
(
e.key === 'ArrowRight'
? (ar() ? -1 : 1)
: (ar() ? 1 : -1)
) +
buttons.length
) % buttons.length;
buttons[n].focus();
buttons[n].click();
});
tabs.append(b);
});
const more = make('a', 'sama-v2-needlink');
host.append(tabs, panel, more);
q('#sama-v2-promos').after(host);
renderNeed(true);
}
let headerState = null;
function disposeHeaderHeight(state) {
  if (!state) return;
  state.heightObserver?.disconnect();
  state.nav?.style.removeProperty('--sama-nav-height');
}
function syncHeaderHeight(row) {
  const nav = row.closest('#mainnav');
  const inner = nav?.querySelector(':scope > .inner');
  if (!nav || !inner) return {};
  const measure = () => {
    if (!desktop.matches || !row.isConnected) return;
    const height = Math.ceil(Math.max(inner.getBoundingClientRect().height, row.getBoundingClientRect().height));
    if (height > 0) nav.style.setProperty('--sama-nav-height', height + 'px');
  };
  const heightObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null;
  heightObserver?.observe(inner);
  heightObserver?.observe(row);
  requestAnimationFrame(measure);
  return {nav,heightObserver};
}
const desktop =
matchMedia('(min-width:1024px)');
function header() {
if (!desktop.matches) {
if (headerState) {
disposeHeaderHeight(headerState);
const {
search,
marker,
row,
lead,
actions
} = headerState;
if (marker.isConnected) marker.after(search);
marker.remove();
search.classList.remove('sama-desktop-search');
row.classList.remove('sama-header-row');
lead.classList.remove('sama-header-leading');
actions.classList.remove('sama-header-actions');
headerState = null;
}
document.body.classList.remove('sama-v2-header');
return;
}
if (headerState) {
if (headerState.row.isConnected) return;
disposeHeaderHeight(headerState);
headerState = null;
}
const lead =
q('.main-nav-container .navbar-brand')?.parentElement;
const row = lead?.parentElement;
const search = q('.top-navbar .header-search');
if (
!lead ||
!row ||
!search ||
!q('custom-main-menu', lead)
) return;
const actions =
Array.from(row.children).find(x =>
x !== lead &&
(
q('salla-cart-summary', x) ||
q('a[href$="/cart"]', x) ||
q('salla-user-menu', x)
)
);
if (!actions) return;
const marker =
document.createComment('SAMA original search location');
search.before(marker);
search.classList.add('sama-desktop-search');
lead.after(search);
lead.classList.add('sama-header-leading');
row.classList.add('sama-header-row');
actions.classList.add('sama-header-actions');
document.body.classList.add('sama-v2-header');
headerState = {
search,
marker,
row,
lead,
actions,
...syncHeaderHeight(row)
};
}
const CARD_CSS = `

        :host {
            min-width:0;
            max-width:100%;
        }

        *,*::before,*::after {
            box-sizing:border-box;
        }

        .product-card {
            display:flex!important;
            flex-direction:column!important;
            min-width:0!important;
            height:100%!important;
            overflow:hidden;
            border:1px solid #e1e6e3!important;
            border-radius:10px!important;
            background:#fff!important;
            box-shadow:none!important;
            backdrop-filter:none!important;
            transform:none!important;
            padding:12px!important;
            transition:border-color .18s;
        }

        .product-card:hover {
            border-color:#84b5a5!important;
        }

        .product-card .badge {
            background:#eaf3ee!important;
            color:#064936!important;
            border:0!important;
            box-shadow:none!important;
            border-radius:5px!important;
            padding:5px 8px!important;
            font-size:11px!important;
            line-height:1.4!important;
            max-width:calc(100% - 16px);
            white-space:normal!important;
        }

        .product-title {
            color:#172823!important;
            font-size:15px!important;
            font-weight:700!important;
            line-height:1.65!important;
            display:-webkit-box!important;
            -webkit-box-orient:vertical;
            -webkit-line-clamp:2;
            overflow:hidden;
            overflow-wrap:anywhere;
            min-height:3.3em;
        }

        .current-price {
            color:#064936!important;
            font-weight:800!important;
            font-size:21px!important;
            white-space:nowrap;
        }

        .product-card :is(
            .image-wrapper,
            .image-container,
            .image-box
        ) {
            width:100%!important;
            min-width:0!important;
            max-width:100%!important;
            height:auto!important;
            aspect-ratio:5/4!important;
            min-height:0!important;
            display:flex!important;
            align-items:center;
            justify-content:center;
            flex:0 0 auto!important;
            background:white!important;
            margin:0 0 8px!important;
            overflow:hidden;
        }

        .product-card img {
            width:100%!important;
            height:100%!important;
            object-fit:contain!important;
            max-height:230px;
            transform:none!important;
            padding:5px!important;
        }

        .product-card :is(
            .product-info,
            .content,
            .info-box
        ) {
            display:flex!important;
            flex-direction:column!important;
            gap:8px!important;
            flex:1!important;
            width:100%!important;
            min-width:0!important;
            padding:0!important;
            text-align:start!important;
            background:white!important;
        }

        .product-card :is(
            .price-container,
            .price-wrapper,
            .footer-row
        ) {
            margin-top:auto!important;
        }

        .product-card :is(
            .cart-btn,
            .add-to-cart
        ) {
            background:#064936!important;
            border:1px solid #064936!important;
            color:white!important;
            border-radius:8px!important;
            min-height:42px!important;
            width:100%!important;
            padding:9px 6px!important;
            font-size:14px!important;
            font-weight:700!important;
            box-shadow:none!important;
            margin:8px 0 0!important;
        }

        .product-card :is(
            .cart-btn,
            .add-to-cart
        ):disabled {
            opacity:.5!important;
        }

        :is(button,a):focus-visible {
            outline:2px solid #087554!important;
            outline-offset:2px;
        }

        @media(max-width:767px) {

            .product-card {
                padding:9px!important;
            }

            .product-title {
                font-size:13px!important;
            }

            .current-price {
                font-size:17px!important;
            }

            .product-card .badge {
                font-size:10px!important;
            }

            .product-card :is(.cart-btn,.add-to-cart) {
                font-size:12px!important;
            }
        }

        @media(prefers-reduced-motion:reduce) {
            .product-card {
                transition:none!important;
            }
        }

    `;
const SHADOW = {
'tech-products-grid': CARD_CSS + `

            .section-header {
                margin:0 0 16px!important;
                padding:0!important;
                text-align:start!important;
            }

            .section-header h2 {
                color:#172823!important;
                font-weight:800!important;
                font-size:clamp(23px,2.45vw,32px)!important;
                margin:0!important;
            }

            .products-grid {
                display:grid!important;
                grid-template-columns:
                    repeat(4,minmax(0,1fr))!important;
                gap:12px!important;
            }

            @media(max-width:767px) {

                .products-grid {
                    grid-template-columns:
                        repeat(2,minmax(0,1fr))!important;
                    gap:8px!important;
                }
            }

        `,
'latest-products-slider': CARD_CSS + `

            .section-container {
                padding:0!important;
                background:transparent!important;
                border:0!important;
                box-shadow:none!important;
                min-height:0!important;
                overflow:hidden!important;
            }

            .header-wrapper {
                margin:0 0 16px!important;
                padding:0!important;
                align-items:center!important;
                flex-wrap:wrap!important;
                gap:10px!important;
            }

            .headline {
                color:#172823!important;
                font-weight:800!important;
                font-size:clamp(23px,2.45vw,32px)!important;
                line-height:1.4!important;
            }

            .subtitle {
                color:#586660!important;
                font-size:14px!important;
                line-height:1.65!important;
            }

            .view-all-link {
                color:#064936!important;
                background:transparent!important;
                font-weight:700!important;
            }

            .control-btn {
                background:white!important;
                border:1px solid #d8e3de!important;
                border-radius:8px!important;
                color:#064936!important;
                box-shadow:none!important;
            }

            .swiper {
                width:100%!important;
                max-width:100%!important;
                padding:0 0 6px!important;
                margin:0!important;
                overflow:hidden!important;
            }

            .swiper-slide {
                height:auto!important;
                min-width:0!important;
            }

        `,
'side-featured-slider': CARD_CSS + `

            .side-slider-section {
                background:#f5f7f6!important;
                border-radius:12px!important;
                padding:18px!important;
            }

            .container {
                width:100%!important;
                max-width:none!important;
                padding:0!important;
                gap:14px!important;
                align-items:stretch!important;
            }

            .side-content {
                background:#064936!important;
                color:white!important;
                border-radius:10px!important;
                padding:22px!important;
                min-width:0!important;
            }

            .headline {
                font-size:clamp(22px,2.5vw,32px)!important;
                color:white!important;
            }

            .subtitle {
                color:#e7f3ed!important;
                line-height:1.7!important;
            }

            .cta-btn {
                background:white!important;
                color:#064936!important;
                border-radius:8px!important;
            }

            .slider-area,.swiper {
                min-width:0!important;
                max-width:100%!important;
            }

            .swiper-slide {
                height:auto!important;
            }

            @media(max-width:767px) {

                .side-slider-section {
                    padding:10px!important;
                }

                .container {
                    display:flex!important;
                    flex-direction:column!important;
                }

                .side-content,.slider-area {
                    width:100%!important;
                }
            }

        `
};
function directText(node, value) {
if (!node || clean(node.textContent) === value) return;
const n = [...node.childNodes].find(
n => n.nodeType === 3 && clean(n.data)
);
if (n) {
n.data = value;
} else {
node.append(document.createTextNode(value));
}
}
function updateLink(a, url) {
if (
a &&
url &&
a.getAttribute('href') !== url
) {
a.setAttribute('href', url);
}
}
function shadowStyles() {
for (const h of qa('main [component-name]')) {
if (h.closest('section[hidden],section[component-id="854076693"],section[component-id="364698343"],section[component-id="1986191848"]')) continue;
const r = h.shadowRoot;
const css =
SHADOW[h.getAttribute('component-name')];
if (!r || !css) continue;
if (!r.querySelector('#sama-v2-shadow')) {
const style = make('style');
style.id = 'sama-v2-shadow';
style.textContent = css;
r.append(style);
}
for(const img of qa('.product-card img',r)) {
  // Existing explicit dimensions remain untouched. Only promote custom hero.
  if(!img.hasAttribute('decoding')) img.setAttribute('decoding','async');
  if(!img.hasAttribute('loading')) img.setAttribute('loading','lazy');
}
}
const side = shadow('1760506200');
const dupe = shadow('1130676719');
const latest = shadow('678597087');
if (side) {
directText(
q('.headline', side),
t('شاشات مختارة', 'Featured monitors')
);
directText(
q('.subtitle', side),
t(
'شاشات للعمل والدراسة والألعاب.',
'Displays for work, study and gaming.'
)
);
updateLink(
q('.cta-btn', side),
category(C.monitor)
);
}
if (dupe && side) {
const set = r => [
...new Set(
qa('.product-title[href]', r)
.map(a => internal(a.href))
.filter(Boolean)
)
].sort();
const a = set(side);
const b = set(dupe);
if (a.length && b.length && a.length === b.length && a.every((x, i) => x === b[i])) {
section('1130676719').hidden = true;
} else if (a.length && b.length) {
section('1130676719').hidden = false;
directText(
q('.headline', dupe),
t('تسوق الشاشات', 'Shop monitors')
);
updateLink(
q('.view-all-link', dupe),
category(C.monitor)
);
}
}
if (latest) {
directText(
q('.headline', latest),
t('أحدث المنتجات', 'New arrivals')
);
const a = q('.view-all-link', latest);
const all =
dupe && q('.view-all-link', dupe);
if (
all &&
/^(\/ar|\/en)?\/products\/?$/
.test(
new URL(all.href, location.href).pathname
)
) {
updateLink(a, location.origin + (ar() ? '/ar' : '/en') + '/products/c1491726214');
} else if (
a &&
/\/c284656158\/?$/
.test(
new URL(a.href, location.href).pathname
)
) {
updateLink(a, category(C.computer));
directText(
q('span', a),
t(
'عرض أجهزة الكمبيوتر وملحقاتها',
'Shop computers & accessories'
)
);
}
}
// Fix only the known legacy /products link; never change unrelated links.
for (const root of [latest,dupe,side,shadow('111956600')]) {
  if (!root) continue;
  for (const a of qa('a[href]',root)) {
    try {
      const url = new URL(a.href,location.href);
      if (url.origin!==location.origin || !/^(\/ar|\/en)?\/products\/?$/.test(url.pathname)) continue;
      updateLink(a,location.origin+(ar()?'/ar':'/en')+'/products/c1491726214');
      if (!clean(a.textContent) && !a.getAttribute('aria-label')) a.setAttribute('aria-label',t('عرض جميع المنتجات','View all products'));
    } catch (_) {}
  }
}
const r = shadow('854076693');
if (r) {
qa('.slide .btn', r).forEach(a => {
const href =
a.getAttribute('href') || '';
if (
!href ||
/\[object Object\]|%5Bobject|^#$/i.test(href)
) {
updateLink(a, category(C.computer));
}
});
}
}
function tables() {
if (
!document.body.classList.contains('product-single')
) return;
qa('.product__description table').forEach(table => {
if (table.closest('.sama-v2-table')) return;
const wrap = make('div', 'sama-v2-table');
wrap.tabIndex = 0;
wrap.setAttribute('role', 'region');
wrap.setAttribute(
'aria-label',
t('جدول المواصفات', 'Specifications table')
);
table.before(wrap);
wrap.append(table);
});
}
let pendingHeader = 0;
let pendingHome = 0;
let pendingProduct = 0;
let initialized = false;
function safely(fn) {
  try { fn(); } catch (err) { console.warn('[SAMA v3]', err); }
}
function homeRun() {
  pendingHome=0;
  if (!document.body?.classList.contains('index')) return;
  safely(()=>{
    createHome(); // fallback if the inline bootstrap has not already mounted it
    if (q('#sama-v2-hero')) createNeeds();
    shadowStyles();
  });
}
function headerRun() {
  pendingHeader=0;
  if (document.body?.classList.contains(SALLA)) safely(header);
}
function productRun() {
  pendingProduct=0;
  safely(tables);
}
function scheduleHeader() {
  if(!pendingHeader) pendingHeader=setTimeout(()=>requestAnimationFrame(headerRun),80);
}
function scheduleHome() {
  if(!pendingHome) pendingHome=setTimeout(()=>requestAnimationFrame(homeRun),150);
}
function scheduleProduct() {
  if(!pendingProduct) pendingProduct=setTimeout(()=>requestAnimationFrame(productRun),150);
}
function init() {
  if(initialized || !document.body?.classList.contains(SALLA)) return;
  initialized=true;
  headerRun();
  const headerNode=q('.store-header');
  if(headerNode) new MutationObserver(scheduleHeader).observe(headerNode,{childList:true,subtree:true});
  desktop.addEventListener('change',scheduleHeader);
  // Preserve the native desktop menu recovery; don't repeat homepage work on header changes.
  [250,1000,3000].forEach(ms=>setTimeout(scheduleHeader,ms));
  if(document.body.classList.contains('index')) {
    homeRun();
    const main=q('#main-content');
    const nativeIds=['678597087','111956600','1760506200','1130676719'];
    if(main) {
      const observer=new MutationObserver(records=>{
        if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1 &&
          (n.matches?.('[component-name],section[component-id]')||n.querySelector?.('[component-name]'))))) scheduleHome();
      });
      // No document-wide or per-product-card mutation scanning on home.
      observer.observe(main,{childList:true});
      for(const id of nativeIds) {
        const node=section(id);
        if(node) observer.observe(node,{childList:true});
      }
      setTimeout(()=>observer.disconnect(),12000);
    }
    // Stencil/custom element shadow roots hydrate independently of light DOM.
    // A short, bounded set of retries supports slow pages without 24-second polling.
    [200,600,1500,3500,7000].forEach(ms=>setTimeout(scheduleHome,ms));
    addEventListener('load',scheduleHome,{once:true});
  } else if(document.body.classList.contains('product-single')) {
    productRun();
    const main=q('#main-content');
    if(main) {
      const observer=new MutationObserver(scheduleProduct);
      observer.observe(main,{childList:true,subtree:true});
      setTimeout(()=>observer.disconnect(),15000);
    }
    [250,1000,3000].forEach(ms=>setTimeout(scheduleProduct,ms));
  }
  document.documentElement.dataset.samaV2='ready';
  document.documentElement.dataset.samaPerformance='v3';
}
if(document.readyState==='loading') {
  if(document.body?.classList.contains(SALLA)&&q('#main-content')) {
    headerRun();
    if(document.body.classList.contains('index')) homeRun();
  }
  document.addEventListener('DOMContentLoaded',init,{once:true});
} else init();
})();
(function () {
'use strict';
if (window.__SAMA_SLIDER_FIX__) return;
window.__SAMA_SLIDER_FIX__ = true;
const latestId = '678597087';
const screensId = '1760506200';
const watched = new WeakSet();
const common = `

        :host .swiper-wrapper .swiper-slide {
            min-width:0!important;
            height:auto!important;
            margin:0!important;
            padding:0!important;
            box-sizing:border-box!important;
            align-self:stretch!important;
            display:flex!important;
        }

        :host .swiper-wrapper .swiper-slide .product-card {
            display:flex!important;
            flex-direction:column!important;
            width:100%!important;
            min-width:0!important;
            height:auto!important;
            flex:1 1 auto!important;
            position:relative!important;
            overflow:hidden!important;
            padding:12px!important;
            background:#fff!important;
            border:1px solid #e1e6e3!important;
            border-radius:10px!important;
            box-shadow:none!important;
            transform:none!important;
            text-align:start!important;
        }

        :host .swiper-wrapper .swiper-slide .product-card
        :is(.image-container,.image-box) {
            display:flex!important;
            align-items:center!important;
            justify-content:center!important;
            width:100%!important;
            height:auto!important;
            aspect-ratio:5/4!important;
            max-height:210px!important;
            min-height:0!important;
            flex:0 0 auto!important;
            padding:12px 5px 4px!important;
            margin:0 0 10px!important;
            border-radius:8px!important;
            background:#fff!important;
            overflow:hidden!important;
        }

        :host .swiper-wrapper .swiper-slide .product-card img {
            width:100%!important;
            height:100%!important;
            object-fit:contain!important;
            max-height:190px!important;
            transform:none!important;
        }

        :host .swiper-wrapper .swiper-slide .product-card .badge {
            position:absolute!important;
            inset:8px auto auto 8px!important;
            z-index:2!important;
            width:max-content!important;
            max-width:calc(100% - 16px)!important;
            overflow:hidden!important;
            text-overflow:ellipsis!important;
            white-space:nowrap!important;
            padding:4px 7px!important;
            font-size:10px!important;
            line-height:1.5!important;
            border-radius:4px!important;
        }

        :host .swiper-wrapper .swiper-slide .product-card
        :is(.content,.info-box) {
            display:flex!important;
            flex-direction:column!important;
            flex:1 1 auto!important;
            align-items:stretch!important;
            width:100%!important;
            min-width:0!important;
            padding:0!important;
            gap:8px!important;
        }

        :host .swiper-wrapper .swiper-slide .product-card .product-title {
            display:-webkit-box!important;
            -webkit-line-clamp:2!important;
            -webkit-box-orient:vertical!important;
            overflow:hidden!important;
            overflow-wrap:anywhere!important;
            min-height:3.2em!important;
            font-size:14px!important;
            font-weight:700!important;
            line-height:1.6!important;
            color:#172823!important;
            margin:0!important;
        }

        :host .swiper-wrapper .swiper-slide .product-card
        :is(.price-wrapper,.footer-row) {
            display:flex!important;
            flex-wrap:wrap!important;
            align-items:center!important;
            gap:5px!important;
            width:100%!important;
            margin:auto 0 0!important;
        }

        :host .swiper-wrapper .swiper-slide .product-card .current-price {
            font-size:20px!important;
            font-weight:800!important;
            color:#064936!important;
            line-height:1.5!important;
            white-space:nowrap!important;
        }

        :host .swiper-wrapper .swiper-slide .product-card
        :is(.cart-btn,.sama-fix-details) {
            display:flex!important;
            justify-content:center!important;
            align-items:center!important;
            gap:6px!important;
            min-height:40px!important;
            width:100%!important;
            max-width:100%!important;
            font-size:13px!important;
            font-weight:700!important;
            margin:8px 0 0!important;
            padding:9px 5px!important;
            color:#fff!important;
            background:#064936!important;
            border:1px solid #064936!important;
            border-radius:7px!important;
            box-sizing:border-box!important;
            line-height:1.5!important;
            text-align:center!important;
            text-decoration:none!important;
            transform:none!important;
        }

        :host .swiper-wrapper .swiper-slide .product-card .sama-fix-details:hover {
            background:#087554!important;
        }

        @media(max-width:767px) {

            :host .swiper-wrapper .swiper-slide .product-card {
                padding:9px!important;
            }

            :host .swiper-wrapper .swiper-slide .product-card .product-title {
                font-size:12px!important;
                line-height:1.6!important;
            }

            :host .swiper-wrapper .swiper-slide .product-card .current-price {
                font-size:17px!important;
            }

            :host .swiper-wrapper .swiper-slide .product-card
            :is(.cart-btn,.sama-fix-details) {
                font-size:12px!important;
            }
        }
    `;
const latestCSS = `

        :host .section-container .header-wrapper {
            display:flex!important;
            align-items:center!important;
            justify-content:space-between!important;
            height:auto!important;
            margin:0 0 16px!important;
            gap:12px!important;
            flex-wrap:wrap!important;
        }

        :host .section-container .header-wrapper .actions-group {
            display:flex!important;
            align-items:center!important;
            flex-wrap:wrap!important;
            gap:10px!important;
        }

        :host .section-container .header-wrapper .slider-controls {
            display:none!important;
        }

        :host .section-container .swiper {
            width:100%!important;
            max-width:100%!important;
            height:auto!important;
            margin:0!important;
            padding:2px 0 8px!important;
            overflow-x:auto!important;
            overflow-y:hidden!important;
            scroll-snap-type:x mandatory!important;
            overscroll-behavior-inline:contain;
            touch-action:auto!important;
            scrollbar-width:thin;
            scrollbar-color:#c3d6cb transparent;
            box-sizing:border-box!important;
        }

        :host .section-container .swiper .swiper-wrapper {
            display:flex!important;
            flex-direction:row!important;
            flex-wrap:nowrap!important;
            width:100%!important;
            height:auto!important;
            gap:12px!important;
            padding:0!important;
            margin:0!important;
            transform:none!important;
            transition:none!important;
            overflow:visible!important;
        }

        :host .section-container .swiper .swiper-wrapper .swiper-slide {
            flex:0 0 calc((100% - 36px)/4)!important;
            width:calc((100% - 36px)/4)!important;
            max-width:calc((100% - 36px)/4)!important;
            scroll-snap-align:start!important;
        }

        .sama-fix-controls {
            display:flex!important;
            align-items:center!important;
            gap:6px!important;
        }

        .sama-fix-controls button {
            display:grid!important;
            place-items:center!important;
            width:36px!important;
            height:36px!important;
            font-size:22px!important;
            font-weight:700!important;
            background:#fff!important;
            color:#064936!important;
            border:1px solid #dce7e2!important;
            border-radius:7px!important;
            cursor:pointer!important;
        }

        .sama-fix-controls button:focus-visible {
            outline:2px solid #087554!important;
            outline-offset:2px;
        }

        @media(max-width:1023px) {

            :host .section-container .swiper .swiper-wrapper .swiper-slide {
                flex-basis:calc((100% - 24px)/3)!important;
                width:calc((100% - 24px)/3)!important;
                max-width:calc((100% - 24px)/3)!important;
            }
        }

        @media(max-width:767px) {

            :host .section-container .swiper .swiper-wrapper {
                gap:8px!important;
            }

            :host .section-container .swiper .swiper-wrapper .swiper-slide {
                flex-basis:calc((100% - 8px)/2)!important;
                width:calc((100% - 8px)/2)!important;
                max-width:calc((100% - 8px)/2)!important;
            }
        }

    `;
const screensCSS = `

        :host .side-slider-section {
            background:#fff!important;
            padding:0!important;
            border:0!important;
            min-height:0!important;
        }

        :host .side-slider-section .container {
            display:grid!important;
            grid-template-columns:minmax(0,1fr)!important;
            width:100%!important;
            max-width:100%!important;
            gap:14px!important;
            padding:0!important;
            margin:0!important;
        }

        :host .side-slider-section .container .side-content {
            display:grid!important;
            grid-template-columns:minmax(0,1fr) auto!important;
            grid-template-rows:auto auto!important;
            gap:5px 12px!important;
            align-items:center!important;
            width:100%!important;
            min-height:0!important;
            height:auto!important;
            padding:18px 22px!important;
            border-radius:10px!important;
            background:#064936!important;
            box-shadow:none!important;
        }

        :host .side-slider-section .side-content::before {
            display:none!important;
        }

        :host .side-slider-section .side-content .headline {
            grid-column:1!important;
            grid-row:1!important;
            color:#fff!important;
            font-size:clamp(20px,2vw,28px)!important;
            line-height:1.4!important;
            margin:0!important;
        }

        :host .side-slider-section .side-content .subtitle {
            grid-column:1!important;
            grid-row:2!important;
            font-size:14px!important;
            color:#e7f3ed!important;
            margin:0!important;
            line-height:1.6!important;
        }

        :host .side-slider-section .side-content .cta-btn {
            grid-column:2!important;
            grid-row:1 / 3!important;
            justify-self:end!important;
            align-self:center!important;
            width:auto!important;
            padding:10px 14px!important;
            font-size:13px!important;
            white-space:nowrap!important;
            margin:0!important;
        }

        :host .side-slider-section .container .slider-area,
        :host .side-slider-section .slider-area .swiper {
            display:block!important;
            width:100%!important;
            max-width:100%!important;
            min-width:0!important;
            height:auto!important;
            padding:0!important;
            margin:0!important;
            overflow:hidden!important;
            touch-action:auto!important;
        }

        :host .side-slider-section .swiper .swiper-wrapper {
            display:grid!important;
            grid-template-columns:repeat(4,minmax(0,1fr))!important;
            grid-auto-rows:1fr!important;
            gap:12px!important;
            width:100%!important;
            height:auto!important;
            margin:0!important;
            padding:0!important;
            transform:none!important;
            transition:none!important;
            cursor:auto!important;
        }

        :host .side-slider-section .swiper .swiper-wrapper .swiper-slide {
            width:100%!important;
            max-width:100%!important;
            min-width:0!important;
            margin:0!important;
        }

        :host .side-slider-section
        :is(.swiper-pagination,.swiper-button-prev,.swiper-button-next) {
            display:none!important;
        }

        @media(max-width:767px) {

            :host .side-slider-section .swiper .swiper-wrapper {
                grid-template-columns:repeat(2,minmax(0,1fr))!important;
                gap:8px!important;
            }

            :host .side-slider-section .container .side-content {
                padding:14px!important;
            }

            :host .side-slider-section .side-content .subtitle {
                font-size:12px!important;
            }
        }
    `;
function addDetails(root) {
const arabic =
document.body.classList.contains('rtl') ||
document.documentElement.lang.startsWith('ar');
root.querySelectorAll('.product-card').forEach(function(card) {
const existing = card.querySelector('.sama-fix-details');
if (
card.querySelector(
'.cart-btn,.add-to-cart,salla-add-product-button'
)
) {
if (existing) existing.remove();
return;
}
if (existing) return;
const original =
card.querySelector('a.product-title[href]');
const info =
card.querySelector('.content,.info-box');
if (!original || !info) return;
let url;
try {
url = new URL(original.href, location.href);
if (
url.origin !== location.origin ||
!/\/p\d+\/?$/.test(url.pathname)
) return;
} catch (_) {
return;
}
const link = document.createElement('a');
link.className = 'sama-fix-details';
link.href = url.href;
link.textContent =
arabic ? 'عرض المنتج' : 'View product';
info.appendChild(link);
});
}
function addControls(root) {
const area = root.querySelector('.actions-group');
if (
!area ||
area.querySelector('.sama-fix-controls')
) return;
const arabic =
document.body.classList.contains('rtl') ||
document.documentElement.lang.startsWith('ar');
const controls = document.createElement('div');
controls.className = 'sama-fix-controls';
[-1, 1].forEach(function(direction) {
const button = document.createElement('button');
button.type = 'button';
button.textContent =
(direction === 1) === arabic ? '‹' : '›';
button.setAttribute(
'aria-label',
direction === 1
? (arabic
? 'المنتجات التالية'
: 'Next products')
: (arabic
? 'المنتجات السابقة'
: 'Previous products')
);
button.addEventListener('click', function() {
const slider = root.querySelector(
'.section-container .swiper'
);
if (!slider) return;
const slide =
slider.querySelector('.swiper-slide');
if (!slide) return;
const wrapper =
slider.querySelector('.swiper-wrapper');
const gap =
parseFloat(
getComputedStyle(wrapper).columnGap
) || 0;
const step =
slide.getBoundingClientRect().width + gap;
const count = Math.max(
1,
Math.round((slider.clientWidth + gap) / step)
);
const sign =
getComputedStyle(slider).direction === 'rtl'
? -1
: 1;
slider.scrollBy({
left: direction * sign * step * count,
behavior: matchMedia(
'(prefers-reduced-motion: reduce)'
).matches ? 'auto' : 'smooth'
});
});
controls.appendChild(button);
});
area.appendChild(controls);
}
function apply() {
if (
!document.body ||
!document.body.classList.contains('salla-1298199463')
) return;
[latestId, screensId].forEach(function(id) {
const host = document.querySelector(
'main section[component-id="' +
id +
'"] > [component-name]'
);
const root = host && host.shadowRoot;
if (!root) return;
if (!root.querySelector('#sama-v2-slider-fix')) {
const style = document.createElement('style');
style.id = 'sama-v2-slider-fix';
style.textContent =
common +
(id === latestId ? latestCSS : screensCSS);
root.appendChild(style);
}
const slider = root.querySelector('.swiper');
if (
slider &&
slider.swiper &&
slider.swiper.enabled &&
typeof slider.swiper.disable === 'function'
) {
slider.swiper.disable();
}
addDetails(root);
if (id === latestId) {
addControls(root);
}
if (!watched.has(root)) {
watched.add(root);
new MutationObserver(records=>{
  // Re-run only when actual product slides are inserted or replaced.
  if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1 &&
    (n.matches?.('.product-card,.swiper-slide,.swiper-wrapper,.swiper') ||
     n.querySelector?.('.product-card,.swiper-slide'))))) schedule();
}).observe(root,{childList:true,subtree:true});
}
});
}
let frame = 0;
function schedule() {
if (frame) return;
frame = setTimeout(() => requestAnimationFrame(() => {
frame = 0;
apply();
}),100);
}
function init() {
if (!document.body?.classList.contains('index')) return;
apply();
[300,1000,2500,6000,12000].forEach(ms=>setTimeout(schedule,ms));
addEventListener('load',schedule,{once:true});
}
if (document.readyState === 'loading') {
document.addEventListener(
'DOMContentLoaded',
init,
{once:true}
);
} else {
init();
}
})();
(function () {
'use strict';
if (window.__SAMA_MENU_FIX__) return;
window.__SAMA_MENU_FIX__ = true;
const items = [
[
'home',
'الرئيسية',
'Home',
[]
],
[
'2143151889',
'لابتوبات',
'Laptops',
[]
],
[
'1825898249',
'أجهزة الكمبيوتر',
'Computers',
[
'1342945559',
'1518033940'
]
],
[
'284656158',
'الشاشات',
'Monitors',
[]
],
[
'319803400',
'الطابعات والماسحات',
'Printers & scanners',
[
'876641045',
'1234830866',
'768661520',
'103717398'
]
],
[
'1550794675',
'الأحبار واللوازم',
'Ink & supplies',
[
'1442815166',
'1133443513',
'1865426875',
'184182149',
'1690338438',
'917349255',
'1273384588',
'1098296207'
]
],
[
'1051794954',
'الملحقات',
'Accessories',
[
'459744531',
'144588043'
]
],
[
'brands',
'العلامات التجارية',
'Brands',
[]
],
[
'offers',
'التخفيضات',
'Offers',
[]
]
];
function safeURL(a) {
try {
if (!a) return '';
const u = new URL(a.href, location.href);
return u.origin === location.origin &&
!u.hash ? u.href : '';
} catch (_) {
return '';
}
}
function init() {
if (
!document.body ||
!document.body.classList.contains('salla-1298199463')
) return;
const leading =
document.querySelector('.sama-header-leading');
if (!leading) return;
const original =
leading.querySelector('custom-main-menu');
if (!original) return;
if (leading.querySelector('#sama-desktop-menu')) {
document.body.classList.add('sama-menu-ready');
return;
}
const links = Array.from(
original.querySelectorAll('a[href]')
);
const find = id => links.find(a => {
try {
const p = new URL(a.href).pathname.replace(/\/$/,'');
return p.endsWith('/c' + id) ||
(
['brands','offers'].includes(id) &&
p.endsWith('/' + id)
);
} catch (_) {
return false;
}
});
const home =
leading.querySelector('.navbar-brand');
const arabic =
document.body.classList.contains('rtl') ||
document.documentElement.lang.startsWith('ar');
const nav = document.createElement('nav');
nav.id = 'sama-desktop-menu';
nav.setAttribute(
'aria-label',
arabic ? 'أقسام المتجر' : 'Store categories'
);
const list = document.createElement('ul');
list.className = 'sama-menu-list';
const close = except => {
nav.querySelectorAll('.sama-menu-toggle').forEach(b => {
if (b === except) return;
b.setAttribute('aria-expanded','false');
const panel = nav.querySelector(
'#' + b.getAttribute('aria-controls')
);
if (panel) panel.hidden = true;
});
};
for (const [id, ar, en, children] of items) {
const href = safeURL(
id === 'home' ? home : find(id)
);
if (!href) continue;
const li = document.createElement('li');
li.className = 'sama-menu-item' +
(id === 'offers' ? ' sama-menu-offer' : '');
const a = document.createElement('a');
a.className = 'sama-menu-link';
a.href = href;
a.textContent = arabic ? ar : en;
if (
new URL(href).pathname.replace(/\/$/,'') ===
location.pathname.replace(/\/$/,'')
) {
a.setAttribute('aria-current','page');
}
li.appendChild(a);
const subs = children.map(find).filter(
x => safeURL(x)
);
if (subs.length) {
const b = document.createElement('button');
b.type = 'button';
b.className = 'sama-menu-toggle';
b.textContent = '⌄';
b.setAttribute(
'aria-label',
(arabic ? 'أقسام ' : 'Subcategories of ') +
a.textContent
);
b.setAttribute('aria-expanded','false');
const panel = document.createElement('div');
panel.className = 'sama-menu-dropdown';
panel.id = 'sama-menu-sub-' + id;
panel.hidden = true;
b.setAttribute('aria-controls',panel.id);
subs.forEach(source => {
const link = document.createElement('a');
link.href = safeURL(source);
link.textContent = (
source.getAttribute('aria-label') ||
source.querySelector('span')?.textContent ||
source.textContent
).trim();
panel.appendChild(link);
});
const open = () => {
close(b);
b.setAttribute('aria-expanded','true');
panel.hidden = false;
};
b.addEventListener('click',() => {
if (panel.hidden) {
open();
} else {
close();
}
});
li.addEventListener('pointerenter',e => {
if (e.pointerType === 'mouse') open();
});
li.addEventListener('pointerleave',e => {
if (
e.pointerType === 'mouse' &&
!li.contains(document.activeElement)
) close();
});
li.addEventListener('focusout',e => {
if (!li.contains(e.relatedTarget)) close();
});
li.addEventListener('keydown',e => {
if (e.key === 'Escape') {
close();
b.focus();
}
});
li.append(b,panel);
}
list.appendChild(li);
}
if (list.children.length !== items.length) return;
nav.appendChild(list);
leading.appendChild(nav);
document.body.classList.add('sama-menu-ready');
document.addEventListener('click',e => {
if (!nav.contains(e.target)) close();
});
}
function start() {
const desktop=matchMedia('(min-width:1024px)');
let pending=0;
function schedule() {
if (!desktop.matches || pending) return;
pending=setTimeout(()=>requestAnimationFrame(()=>{
pending=0;
init();
}),80);
}
if (desktop.matches) init();
const header=document.querySelector('.store-header');
if(header) new MutationObserver(schedule).observe(header,{childList:true,subtree:true});
[250,750,1500,3000,6000,12000,20000].forEach(ms=>setTimeout(()=>{
if(!document.getElementById('sama-desktop-menu'))schedule();
},ms));
desktop.addEventListener('change',schedule);
}
if (document.readyState === 'loading') {
document.addEventListener(
'DOMContentLoaded',
start,
{once:true}
);
} else {
start();
}
})();
(() => {
'use strict';
const STORE = 'salla-1298199463';
const q = (scope, selector) => scope?.querySelector(selector);
const qa = (scope, selector) => Array.from(scope?.querySelectorAll(selector) || []);
const test = name => '[data-testid="store-product-' + name + '"]';
const make = (tag, cls, value) => {
const node = document.createElement(tag);
if (cls) node.className = cls;
if (value) node.textContent = value;
return node;
};
const isArabic = () => /^ar/i.test(document.documentElement.lang || '') ||
document.body.classList.contains('rtl');
const tr = (ar, en) => isArabic() ? ar : en;
const specTitle = /^(?:(?:المواصفات|الخصائص)(?:\s+(?:الفنية|التقنية|الأساسية))?(?:\s+.*)?|(?:technical\s+|product\s+)?specifications?(?:\s+.*)?|tech\s+specs(?:\s+.*)?|technical details)$/i;
const faqTitle = /^(?:(?:الأسئلة|أسئلة)\s+(?:الشائعة|المتكررة)(?:\s+.*)?|faqs?(?:\s+.*)?|frequently asked questions(?:\s+.*)?|common questions(?:\s+.*)?)$/i;
const headingLevel = node => /^H[2-6]$/.test(node.tagName || '') ? Number(node.tagName[1]) : 0;
const headingKind = node => {
if (!headingLevel(node)) return '';
const value = node.textContent.trim().replace(/\s+/g, ' ').replace(/[:：؟?]+$/, '').trim();
return faqTitle.test(value) ? 'faq' : specTitle.test(value) ? 'specs' : '';
};
function buildTabs(desc, host) {
const article = q(desc, '#more-content') || q(desc, 'article') || desc;
const roots = [article, ...qa(article, 'div, section')].filter(el =>
el.children.length && !el.closest('table, ul, ol, details, form, [data-sama-tab-panel]'));
const root = roots.find(el => Array.from(el.children).some(headingKind));
if (!root) {
const heading = make('h2', 'sama-pdp-content-heading', tr('تفاصيل المنتج', 'Product details'));
host.prepend(heading);
return;
}
const nodes = Array.from(root.childNodes);
const groups = new Map([['overview', []], ['specs', []], ['faq', []]]);
let current = 'overview';
let boundary = 0;
nodes.forEach(node => {
if (node.nodeType === Node.ELEMENT_NODE) {
const level = headingLevel(node);
const kind = headingKind(node);
if (kind) {
current = kind;
boundary = level;
} else if (level && current !== 'overview' && level <= boundary) {
current = 'overview';
boundary = 0;
}
}
groups.get(current).push(node);
});
const available = Array.from(groups).filter(([, items]) => items.some(n =>
n.nodeType === Node.ELEMENT_NODE || (n.nodeType === Node.TEXT_NODE && n.textContent.trim())));
if (available.length < 2) {
host.prepend(make('h2', 'sama-pdp-content-heading', tr('تفاصيل المنتج', 'Product details')));
return;
}
const labels = {
overview: tr('نظرة عامة', 'Overview'),
specs: tr('المواصفات الفنية', 'Specifications'),
faq: tr('الأسئلة الشائعة', 'FAQ')
};
const tabList = make('div', 'sama-pdp-v3-tabs');
tabList.setAttribute('role', 'tablist');
tabList.setAttribute('aria-label', tr('تفاصيل المنتج', 'Product details'));
const tabs = [];
const panels = [];
available.forEach(([kind, items]) => {
const panel = make('section', 'sama-pdp-v3-panel');
panel.id = 'sama-pdp-panel-' + kind;
panel.dataset.samaTabPanel = kind;
panel.setAttribute('role', 'tabpanel');
panel.setAttribute('aria-labelledby', 'sama-pdp-tab-' + kind);
panel.tabIndex = 0;
items.forEach(n => panel.append(n));
root.append(panel);
panels.push(panel);
const btn = make('button', '', labels[kind]);
btn.type = 'button';
btn.id = 'sama-pdp-tab-' + kind;
btn.setAttribute('role', 'tab');
btn.setAttribute('aria-controls', panel.id);
tabs.push(btn);
tabList.append(btn);
});
host.prepend(tabList);
function activate(index, focus = false) {
tabs.forEach((btn, i) => {
const selected = i === index;
btn.setAttribute('aria-selected', selected ? 'true' : 'false');
btn.tabIndex = selected ? 0 : -1;
panels[i].hidden = !selected;
});
if (focus) tabs[index].focus();
}
tabs.forEach((btn, i) => btn.addEventListener('click', () => activate(i)));
tabList.addEventListener('keydown', ev => {
const index = tabs.indexOf(document.activeElement);
if (index < 0) return;
const direction = isArabic() ? -1 : 1;
let next;
if (ev.key === 'Home') next = 0;
else if (ev.key === 'End') next = tabs.length - 1;
else if (ev.key === 'ArrowRight') next = (index + direction + tabs.length) % tabs.length;
else if (ev.key === 'ArrowLeft') next = (index - direction + tabs.length) % tabs.length;
else return;
ev.preventDefault();
activate(next, true);
});
const handleHash = () => {
const id = location.hash.slice(1);
if (!id) return;
let target;
try { target = document.getElementById(decodeURIComponent(id)); } catch { return; }
if (id === 'sama-product-specifications') target = panels.find(p => p.dataset.samaTabPanel === 'specs') || target;
const panel = target?.closest('[data-sama-tab-panel]');
const index = panels.indexOf(panel);
if (index >= 0) {
activate(index);
requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
}
};
activate(0);
handleHash();
window.addEventListener('hashchange', handleHash);
}
function tagOnlyContainer(purchase) {
const links = qa(purchase, 'a[href*="/tag-"]');
if (!links.length) return null;
const parent = links[0].parentElement;
if (!parent || links.some(link => link.parentElement !== parent)) return null;
if (!Array.from(parent.children).every(el => el.matches('a[href*="/tag-"]'))) return null;
return parent;
}
function findLayout(details) {
const title = q(details, test('title'));
const gallery = q(details, test('image-slider'));
const purchase = title?.closest('.main-content');
const media = gallery?.closest('.sidebar');
const layout = purchase?.parentElement;
return layout && media?.parentElement === layout && layout.parentElement === details
? { title, purchase, media, layout } : null;
}
function mountBundle(main, details, purchase, form, title) {
if (!form || purchase.dataset.samaBundleStarted) return;
const productId = Number(q(form, 'input[name="id"]')?.value ||
location.pathname.match(/\/p(\d+)\/?$/)?.[1]);
if (!Number.isSafeInteger(productId) || productId <= 0) return;
purchase.dataset.samaBundleStarted = '1';
const listOf = response => {
const data = response?.data ?? response;
return Array.isArray(data) ? data :
Array.isArray(data?.data) ? data.data :
Array.isArray(data?.products) ? data.products : [];
};
const currencyOfStore = () => {
let c;
try { c = window.salla?.config?.get?.('store.currency'); } catch {}
c = c?.code || c || q(document,'meta[itemprop="priceCurrency"]')?.content;
return /^[A-Z]{3}$/.test(String(c)) ? String(c) : 'SAR';
};
const numeric = raw => {
if (raw == null || raw === '') return null;
const n = Number(raw?.amount ?? raw);
return Number.isFinite(n) && n >= 0 ? n : null;
};
const parsePrice = raw => {
const cleaned = String(raw ?? '').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))
.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
.replace(/٬/g,',').replace(/٫/g,'.');
const nums = cleaned.match(/\d[\d,.]*/g);
return nums?.length===1 ? numeric(nums[0].replace(/,/g,'')) : null;
};
const valueOf = p => {
const raw = p.is_on_sale && numeric(p.sale_price)>0 ? p.sale_price : p.price;
const amount = numeric(raw);
const currency = String(p.currency?.code || p.currency || raw?.currency?.code || raw?.currency || currencyOfStore());
return amount !== null && /^[A-Z]{3}$/.test(currency) ? {amount,currency} : null;
};
const isProduct = p => p && Number.isSafeInteger(Number(p.id)) &&
Number(p.id) > 0 && ['product','service'].includes(String(p.type).toLowerCase()) &&
p.status === 'sale' && p.is_out_of_stock !== true && p.is_available !== false;
const canQuickAdd = p => isProduct(p) && (p.has_options === false ||
(p.has_options !== true && p.nativeQuick === true)) && !!valueOf(p);
function nativeCards() {
const result = [];
for (const block of qa(main,test('related'))) {
for (const card of qa(block,'custom-salla-product-card, salla-product-card')) {
const b = q(card,'salla-add-product-button[product-status="sale"]');
if (!b || b.hasAttribute('disabled') || b.getAttribute('aria-disabled')==='true' ||
q(b,'button:disabled')) continue;
const meta = card.product || {};
if (meta.has_options===true || meta.is_out_of_stock===true || meta.is_available===false) continue;
const id = Number(b.getAttribute('product-id') || card.id);
const name = q(card,'.s-product-card-content-title a')?.textContent?.trim();
const img = q(card,'.s-product-card-image img');
const priceNode = q(card,'.s-product-card-sale-price') || q(card,'.s-product-card-price');
const price = parsePrice(priceNode?.textContent);
if (!name || price===null) continue;
result.push({id,name,price,currency:currencyOfStore(),
type:b.getAttribute('product-type'),status:'sale',nativeQuick:true,
has_options:meta.has_options,image:img?.currentSrc || img?.getAttribute('src') || img?.getAttribute('data-src')});
}
}
return result;
}
function nativePrimary() {
const b = q(form,'salla-add-product-button[product-status="sale"]');
if (!b || b.hasAttribute('disabled')) return null;
const img = q(details,test('image-slider')+' img');
const quantityOptions = q(form,'salla-product-options, [name^="options["], [name^="option["], [data-option-id]');
return {id:productId,name:currentName,price:numeric(b.getAttribute('amount')),
currency:currencyOfStore(),type:b.getAttribute('product-type'),status:'sale',
has_options:!!quantityOptions,image:img?.currentSrc || img?.getAttribute('src')};
}
const safeUrl = (url, sameStore = false) => {
if (typeof url !== 'string' || !url.trim()) return '';
try {
const u = new URL(url, location.origin);
return u.protocol === 'https:' && (!sameStore || u.origin === location.origin) ? u.href : '';
} catch { return ''; }
};
const money = (amount, currency) => new Intl.NumberFormat(isArabic() ? 'ar-SA' : 'en-SA',
{style:'currency', currency, maximumFractionDigits:2}).format(amount);
const cartIcon = () => {
const ns = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(ns, 'svg');
svg.setAttribute('viewBox', '0 0 24 24');
svg.setAttribute('width', '19'); svg.setAttribute('height','19');
svg.setAttribute('fill','none'); svg.setAttribute('stroke','currentColor');
svg.setAttribute('stroke-width','1.8'); svg.setAttribute('stroke-linecap','round');
svg.setAttribute('stroke-linejoin','round'); svg.setAttribute('aria-hidden','true');
const path = document.createElementNS(ns,'path');
path.setAttribute('d','M2 3h2l2.5 12h12l2.5-9H5M9 20h.01M18 20h.01M12 6v5m-2.5-2.5h5');
svg.append(path);
const c1 = document.createElementNS(ns,'circle');
c1.setAttribute('cx','9');c1.setAttribute('cy','20');c1.setAttribute('r','1');
const c2 = document.createElementNS(ns,'circle');
c2.setAttribute('cx','18');c2.setAttribute('cy','20');c2.setAttribute('r','1');
svg.append(c1,c2); return svg;
};
const rowName = p => String(p?.name || '').trim();
const pickImage = p => safeUrl(p.image?.url || p.thumbnail || (typeof p.image === 'string' ? p.image : ''));
const currentName = title.textContent.trim();
const computer = /لابتوب|كمبيوتر|حاسوب|laptop|desktop|notebook|vivobook|ideapad|thinkpad|all.in.one/i.test(currentName);
const printer = /طابع[ةه]|printer|laserjet|pixma|ecotank/i.test(currentName);
const monitor = /شاشة|monitor/i.test(currentName);
const peripheral = /ماوس|كيبورد|لوحة مفاتيح|mouse|keyboard/i.test(currentName);
const hideNative = () => {
qa(main, test('related')).forEach(el => {
el.hidden = true;
el.classList.add('sama-bundle-native-hidden');
});
};
let loading=false, mounted=false, cache=null;
const deadline = (promise,ms=3500) => new Promise((resolve,reject)=>{
const timer=setTimeout(()=>reject(new Error('Feed timeout')),ms);
Promise.resolve(promise).then(v=>{clearTimeout(timer);resolve(v);},e=>{clearTimeout(timer);reject(e);});
});
async function load() {
const sdk = window.salla;
if (loading || mounted || typeof sdk?.cart?.quickAdd !== 'function' ||
typeof sdk?.cart?.addItem !== 'function') return;
loading=true;
if (!cache && typeof sdk?.product?.fetch==='function') {
const req = [
{source:'selected',source_value:[productId]},
{source:'related',source_value:productId}
];
if (printer || computer || monitor || peripheral) req.push({
source:'categories',source_value:printer?[1550794675]:computer?[459744531,284656158]:[459744531]});
const data=await Promise.allSettled(req.map(params=>deadline(Promise.resolve().then(()=>sdk.product.fetch(params)))));
cache=data.map(r=>r.status==='fulfilled'?listOf(r.value):[]);
}
const primaryFeed=cache?.[0]?.find(p=>Number(p.id)===productId);
const np=nativePrimary();
const primary=isProduct(primaryFeed) ? {...np,...primaryFeed,
has_options:primaryFeed.has_options ?? np?.has_options,
price:np?.price ?? primaryFeed.price,
is_on_sale:np?.price != null ? false : primaryFeed.is_on_sale} : np;
const native=nativeCards();
const nativeById=new Map(native.map(p=>[Number(p.id),p]));
const norm = value => String(value).toUpperCase().replace(/[^A-Z0-9]/g,'');
const models = (currentName.match(/\b[A-Z]{1,8}[- ]?[A-Z]?\d{2,}[A-Z0-9-]*\b/gi)||[])
.map(norm).filter(model=>model.length>=5);
const consumable=p=>/حبر|تونر|ink|toner|cartridge/i.test(rowName(p));
const printerExtra=p=>/ورق|paper|printer cable|كابل طاب/i.test(rowName(p)) ||
(consumable(p)&&models.some(m=>norm(rowName(p)).includes(m)));
const relevant=p=>printer ? printerExtra(p) :
(computer||monitor||peripheral) && /ماوس|كيبورد|لوحة مفاتيح|سماعة|حقيبة|شاشة|وحدة تخزين|كابل|mouse|keyboard|headset|bag|monitor|storage|cable|usb/i.test(rowName(p));
const seen=new Set([productId]), candidates=[];
const feed=[...(cache?.[2]||[]),...(cache?.[1]||[])];
const blocked=new Set(feed.filter(p=>p.has_options===true || p.is_out_of_stock===true ||
p.is_available===false || (p.status && p.status!=='sale')).map(p=>Number(p.id)));
for(const original of [...feed,...native]){
const id=Number(original?.id), fallback=nativeById.get(id);
const p=fallback?{...fallback,...original,nativeQuick:true,
price:valueOf(original)?original.price:fallback.price,
currency:original.currency||fallback.currency,
type:original.type||fallback.type,status:original.status||fallback.status}:original;
if(blocked.has(id)||!canQuickAdd(p)||seen.has(id)||!rowName(p)||
(printer&&consumable(p)&&!printerExtra(p)))continue;
seen.add(id);candidates.push(p);
}
candidates.sort((a,b)=>Number(relevant(b))-Number(relevant(a)));
loading=false;
if(!candidates.length||!form.isConnected||!purchase.isConnected||
document.getElementById('sama-smart-bundle'))return;
mounted=true;
const section = make('section','sama-smart-bundle');
section.id = 'sama-smart-bundle';
const header = make('div','sama-bundle-heading');
header.append(make('h2','',candidates.some(relevant) ? tr('أكمل طلبك مع سما','Complete your order') : tr('منتجات أخرى لطلبك','More for your order')),
make('p','',tr('اختر المنتجات والكميات، أو أضف أي منتج مباشرة.','Choose products and quantities, or add any item directly.')));
section.append(header);
const rows = make('div','sama-bundle-list');
section.append(rows);
const footer = make('div','sama-bundle-footer');
const summary = make('div','sama-bundle-summary');
const count = make('span','sama-bundle-count');
const total = make('strong','sama-bundle-total');
const note = make('small','sama-bundle-note',tr('الإجمالي قبل أي عروض أو رسوم تُطبق في السلة.','Total before cart offers or fees.'));
summary.append(count,total);
const button = make('button','sama-bundle-submit');
button.type = 'button';
const status = make('p','sama-bundle-status');
status.setAttribute('role','status');status.setAttribute('aria-live','polite');
const viewCart = make('a','sama-bundle-link',tr('عرض السلة','View basket'));
viewCart.href = (isArabic() ? '/ar' : '/en') + '/cart';
viewCart.hidden = true;
footer.append(summary,note,button,status,viewCart);
section.append(footer);
const records = [];
let busy = false;
function quantity() {
const raw=new FormData(form).get('quantity') || q(form,'salla-quantity-input')?.value || 1;
const n=Number(raw);
return Number.isInteger(n)&&n>0?n:null;
}
function row(p, mainProduct = false) {
const item = make('div','sama-bundle-item');
if (mainProduct) item.classList.add('sama-bundle-main');
const pick = make('input','sama-bundle-check');
pick.type='checkbox';pick.checked=mainProduct;
const name = rowName(p) || currentName;
pick.setAttribute('aria-label',tr('اختيار ','Select ')+name);
const photo = make('div','sama-bundle-photo');
const src = pickImage(p);
if (src) {
const img = make('img');img.width=54;img.height=54;img.alt=name;img.loading='lazy';img.decoding='async';img.src=src;
photo.append(img);
} else photo.textContent='—';
const info = make('div','sama-bundle-info');
if (mainProduct) info.append(make('span','sama-bundle-main-label',tr('المنتج الأساسي','Main product')));
const label = make('label','sama-bundle-name',name);
label.title=name;label.htmlFor='sama-bundle-select-'+p.id;
pick.id=label.htmlFor;
const val = valueOf(p);
const price = make('strong','sama-bundle-price',mainProduct && p.has_options !== false
? tr('حسب الخيارات','Depends on options') : val ? money(val.amount,val.currency) : '');
const metaRow=make('div','sama-bundle-meta');
metaRow.append(price);info.append(label,metaRow);
item.append(pick,photo,info);
const rec={p,id:Number(p.id),pick,item,main:mainProduct,val,price,name,added:false,failed:false,qty:1};
if (!mainProduct) {
const qty=make('select','sama-bundle-qty');
qty.setAttribute('aria-label',tr('كمية ','Quantity of ')+name);
for(let n=1;n<=10;n++){const option=make('option','',String(n));option.value=String(n);qty.append(option);}
qty.value='1';rec.qtyEl=qty;metaRow.append(qty);
qty.addEventListener('change',()=>{rec.qty=Number(qty.value)||1;update();});
const quick = make('button','sama-bundle-quick');
quick.type='button';quick.title=tr('أضف للسلة','Add to cart');
quick.setAttribute('aria-label',tr('أضف للسلة: ','Add to cart: ')+name);
quick.append(cartIcon());
quick.addEventListener('click',()=>add([rec]));
item.append(quick);rec.quick=quick;
}
records.push(rec);rows.append(item);
pick.addEventListener('change',update);
}
if (isProduct(primary)) row(primary,true);
candidates.slice(0,6).forEach(p=>row(p));
const extraRows=records.filter(r=>!r.main);
const more=make('button','sama-bundle-more',tr('عرض المزيد من المنتجات','Show more products'));
more.type='button';
if(extraRows.length>4){
extraRows.slice(4).forEach(r=>r.item.hidden=true);
more.setAttribute('aria-expanded','false');
more.addEventListener('click',()=>{
const expand=more.getAttribute('aria-expanded')!=='true';
extraRows.slice(4).forEach(r=>r.item.hidden=!expand);
more.setAttribute('aria-expanded',String(expand));
more.textContent=expand?tr('عرض أقل','Show fewer'):tr('عرض المزيد من المنتجات','Show more products');
});
rows.append(more);
}
const selected = () => records.filter(r=>r.pick.checked && !r.added);
function update() {
const picked=selected(), n=quantity();
for (const r of records) {
r.pick.disabled=busy||r.added;
r.item.classList.toggle('is-selected',r.pick.checked&&!r.added);
r.item.classList.toggle('is-added',r.added);
if (r.quick) r.quick.disabled=busy||r.added;
if (r.qtyEl) r.qtyEl.disabled=busy||r.added;
if (r.main && !r.added && r.p.has_options===false && r.val && n)
r.price.textContent=money(r.val.amount*n,r.val.currency);
}
const countPieces=picked.reduce((n,r)=>n+(r.main?(quantity()||1):r.qty),0);
count.textContent=tr('المحدد: ','Selected: ')+picked.length+tr(' منتج • ',' product(s) • ')+countPieces+tr(' قطعة',' item(s)');
const pricesKnown=picked.length>0 && picked.every(r=>r.val &&
(!r.main || (r.p.has_options===false&&n)) && r.val.currency===picked[0].val.currency);
total.textContent = pricesKnown ? money(picked.reduce((s,r)=>s+r.val.amount*(r.main?n:r.qty),0),picked[0].val.currency)
: picked.length ? tr('الإجمالي في السلة','Total at cart') : '—';
button.disabled=busy||!picked.length;
button.textContent=busy?tr('جاري الإضافة…','Adding…'):
picked.some(r=>r.main)?tr('أضف المنتج والمحدد للسلة','Add product & selected to cart'):
tr('أضف المحدد للسلة','Add selected to cart');
section.setAttribute('aria-busy',String(busy));
}
function checkResponse(response) {
if (!response || response.success===false || response.data?.success===false ||
response.ok===false || Number(response.status)>=400) throw new Error('Cart request not confirmed');
}
async function add(items) {
if (busy) return;
const pending=items.filter(r=>!r.added);
if (!pending.length) return;
const mainRow=pending.find(r=>r.main);
let payload;
if (mainRow) {
if (!form.reportValidity() || quantity()===null) {
status.textContent=tr('أكمل خيارات وكمية المنتج الأساسي أولًا.','Complete the main product options and quantity first.');
return;
}
payload=new FormData(form);
if(!payload.get('quantity'))payload.set('quantity',String(quantity()));
if (Number(payload.get('id'))!==productId) {
status.textContent=tr('استخدم زر الشراء الأصلي للمنتج الأساسي.','Use the original purchase button for the main product.');
return;
}
}
busy=true;status.textContent='';update();
let added=0, uncertain=false;
for (const r of pending) {
try {
const response = r.main ? await sdk.cart.addItem(payload) : await sdk.cart.quickAdd(r.id,r.qty);
checkResponse(response);
r.added=true;r.pick.checked=false;r.failed=false;added++;
if(r.quick) {r.quick.replaceChildren(make('span','','✓'));r.quick.title=tr('تمت الإضافة','Added');}
} catch {
r.failed=true; uncertain=true;
break;
}
}
status.textContent=uncertain
? tr('تمت إضافة '+added+' عنصر. راجع السلة للتأكد قبل إعادة المحاولة.','Added '+added+' item(s). Check your basket before retrying.')
: tr('تمت الإضافة للسلة بنجاح.','Added to your basket.');
viewCart.hidden=false;
busy=false;update();
}
button.addEventListener('click',()=>add(selected()));
form.addEventListener('input',update);
form.addEventListener('change',update);
form.before(section);
hideNative();
let raf=0;
const watch = new MutationObserver(()=>{
if(!raf) raf=requestAnimationFrame(()=>{raf=0;hideNative();});
});
watch.observe(main,{childList:true,subtree:true});
setTimeout(()=>watch.disconnect(),20000);
update();
}
let subscribed=false;
function ready() {
if (typeof window.salla?.onReady === 'function'&&!subscribed) {
subscribed=true;
try { window.salla.onReady(()=>void load()); } catch {}
}
void load();
}
ready();
let tries=0;
const timer=setInterval(()=>{
if(mounted||++tries>32||!form.isConnected){clearInterval(timer);return;}
ready();
},500);
}
function init() {
const body = document.body;
if (!body?.classList.contains(STORE) || !body.matches('.theme-raed.product-single')) return false;
const main = document.getElementById('main-content');
const details = q(main, '.container--product-details');
const found = findLayout(details);
if (!found) return false;
const {title, purchase, media, layout} = found;
if (layout.dataset.samaPdpV3) return true;
layout.dataset.samaPdpV3 = '1';
layout.classList.add('sama-pdp-layout');
media.classList.add('sama-pdp-gallery');
purchase.classList.add('sama-pdp-purchase');
body.classList.add('sama-pdp', 'sama-pdp-v3');
const desc = q(details, test('description'));
const tags = tagOnlyContainer(purchase);
let content = null;
if (desc || tags) {
content = make('section', 'sama-pdp-content');
content.id = 'sama-product-details';
layout.after(content);
if (desc) {
desc.classList.add('sama-pdp-description');
if (desc.id === content.id) desc.removeAttribute('id');
content.append(desc);
if (desc.textContent.trim() || q(desc, 'img, table, video, iframe')) buildTabs(desc, content);
}
if (tags) {
const disclosure = make('details', 'sama-pdp-tags');
disclosure.append(make('summary', '', tr('وسوم المنتج', 'Product tags')), tags);
content.append(disclosure);
}
}
const reviews = q(main, test('comments'));
if (reviews) {
reviews.classList.add('sama-pdp-v3-reviews');
if (!reviews.id) reviews.id = 'sama-product-reviews';
}
const form = q(purchase, test('form'));
const price = q(purchase, test('price'));
const actions = make('div', 'sama-pdp-actions');
const contact = make('a', 'sama-pdp-contact', tr('استفسر عبر واتساب', 'Ask on WhatsApp'));
const canonical = q(document, 'link[rel="canonical"]')?.href;
const productUrl = new URL(canonical || location.pathname, location.origin);
productUrl.search = ''; productUrl.hash = '';
contact.href = 'https://wa.me/966548247514?text=' + encodeURIComponent([
tr('السلام عليكم، عندي استفسار عن المنتج:', 'Hello, I have a question about this product:'),
title.textContent.trim(), productUrl.href
].join('\n'));
actions.append(contact);
if (content && desc) {
const link = make('a', 'sama-pdp-jump', tr('عرض تفاصيل المنتج', 'View product details'));
link.href = '#' + content.id;
actions.append(link);
}
if (reviews) {
const link = make('a', 'sama-pdp-jump', tr('التقييمات', 'Reviews'));
link.href = '#' + reviews.id;
actions.append(link);
}
(form || price || title).after(actions);
mountBundle(main, details, purchase, form, title);
const bar = q(form, '.sticky-product-bar');
if (bar) {
const measure = () => {
const height = getComputedStyle(bar).position === 'fixed' ? bar.offsetHeight : 0;
body.style.setProperty('--sama-mobile-buy-height', height + 'px');
};
measure();
window.addEventListener('resize', measure, {passive:true});
if (typeof ResizeObserver === 'function') new ResizeObserver(measure).observe(bar);
}
return true;
}
function start() {
if (init()) return;
if (!document.body?.classList.contains('product-single')) return;
const main = document.getElementById('main-content') || document.body;
const observer = new MutationObserver(() => { if (init()) observer.disconnect(); });
observer.observe(main, {childList:true, subtree:true});
setTimeout(() => observer.disconnect(), 15000);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
else start();
})();
(() => {
'use strict';
const categories = [
['لابتوبات', 'Laptops', 'لابتوبات', '2143151889'],
['شاشات', 'Monitors', 'الشاشات', '284656158'],
['طابعات', 'Printers', 'الطابعات-والماسحات-الضوئية', '319803400'],
['لوازم طباعة', 'Printing supplies', 'لوازم-طباعة', '1550794675'],
['كيبورد وماوس', 'Keyboards and mice', 'لوحات-مفاتيح-وماوس', '459744531']
];
const products = {
hp: [1449939828, 'hp-255-g10-ryzen-5-7535u-8gb-512gb', 'HP 255 G10', 'e25dad60-ffc6-4273-856a-d6ae4c4adcef'],
samsung: [1245395452, 'samsung-s3-s33gf-24-fhd-100hz', 'Samsung S3 24″', '9e9c5ab2-7cbd-44ed-bf57-006983196b32'],
brother: [88612472, 'brother-dcp-l2540dw-wireless-laser-printer', 'Brother DCP-L2540DW', 'fc16da11-8495-46a8-9169-d391f0d2f210'],
philips: [1116741060, 'philips-spk7347b-wireless-mouse-1200dpi', 'Philips SPK7347B', '0f9e3901-25f6-4186-917c-9bc4fd83623c']
};
function build() {
const body = document.body;
const isProduct = body.classList.contains('product-single');
const isListing = body.classList.contains('product-index');
if (!body.classList.contains('theme-raed') || (!isProduct && !isListing) ||
document.getElementById('sama-featured-banner')) return;
const details = document.querySelector('#main-content .container--product-details');
const listing = document.querySelector('#main-content .container--products-list');
const layout = details?.querySelector(':scope > [id^="product-"]');
if (isProduct ? !layout : !listing) return;
const ar = body.classList.contains('rtl') || /^ar/i.test(document.documentElement.lang);
const prefix = ar ? '/ar' : '/en';
const text = (a, e) => ar ? a : e;
const pageId = Number(location.pathname.match(/\/p(\d+)\/?$/)?.[1]);
const categoryId = location.pathname.match(/\/c(\d+)\/?$/)?.[1];
const title = details?.querySelector('[data-testid="store-product-title"]')?.textContent || '';
const productPath = ([id, slug]) => prefix + '/' + slug + '/p' + id;
function element(tag, className, label) {
const node = document.createElement(tag);
if (className) node.className = className;
if (label) node.textContent = label;
return node;
}
function link(url, label, className) {
const node = element('a', className, label);
node.href = url;
return node;
}
function picture([, , name, hash]) {
const img = element('img');
img.src = 'https://cdn.files.salla.network/products/1231139076/' + hash + '-standard.webp';
img.alt = name;
img.width = 180;
img.height = 180;
img.loading = 'lazy';
img.decoding = 'async';
return img;
}
const hero = categoryId === '2143151889' ? products.hp :
categoryId === '319803400' || categoryId === '1550794675' ? products.brother :
categoryId === '459744531' ? products.philips :
pageId === products.samsung[0] ? products.hp : products.samsung;
const banner = element('section', 'sama-extra sama-extra-banner');
banner.id = 'sama-featured-banner';
const copy = element('div');
copy.append(element('h2', '', text('منتجات مميزة من سما', 'Featured picks from Sama')));
if (categoryId !== '1491726214') {
copy.append(link(prefix + '/products/c1491726214',
text('تصفح جميع المنتجات', 'Shop all products'), 'sama-extra-cta'));
}
const chips = element('nav', 'sama-extra-links');
chips.setAttribute('aria-label', text('تصنيفات سما', 'Sama categories'));
for (const [arabic, english, slug, id] of categories) {
if (categoryId !== id) {
chips.append(link(prefix + '/' + slug + '/c' + id, text(arabic, english)));
}
}
copy.append(chips);
const showcase = link(productPath(hero), '', 'sama-extra-showcase');
showcase.append(picture(hero), element('span', '', hero[2]));
banner.append(copy, showcase);
if (isProduct) {
const anchor = details.querySelector('.sama-pdp-content') || layout;
anchor.after(banner);
} else listing.before(banner);
if (!isProduct) {
banner.classList.add('container');
return;
}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build, { once: true });
else build();
})();
(() => {
const mobile = window.matchMedia('(max-width: 767px)');
function init() {
const box = document.querySelector('.sama-pdp-purchase');
if (!box || box.dataset.mobileOrderReady) return false;
const title = box.querySelector('[data-testid="store-product-title"]');
const price = box.querySelector('[data-testid="store-product-price"]');
const actions = box.querySelector('.sama-pdp-actions');
if (!title || !price || !actions) return false;
box.dataset.mobileOrderReady = '1';
const priceAnchor = document.createComment('price-position');
const actionsAnchor = document.createComment('actions-position');
price.before(priceAnchor);
actions.before(actionsAnchor);
function update() {
if (mobile.matches) {
title.after(price);
price.after(actions);
} else {
priceAnchor.after(price);
actionsAnchor.after(actions);
}
}
update();
mobile.addEventListener('change', update);
return true;
}
function bootMobileOrder() {
if (!document.body?.classList.contains('product-single')) return;
if (init()) return;
const scope=document.querySelector('#main-content') || document.body;
const observer=new MutationObserver(() => {
if (init() || scope.querySelector('.sama-pdp-purchase[data-mobile-order-ready]'))
observer.disconnect();
});
observer.observe(scope,{childList:true,subtree:true});
setTimeout(()=>observer.disconnect(),15000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bootMobileOrder,{once:true});
else bootMobileOrder();
})();
(() => {
'use strict';
const ID='sama-customer-reviews';
const BADGE='sama-store-trust';
const links = {
google:'https://www.google.com/maps/place/%D8%B4%D8%B1%D9%83%D8%A9+%D8%B3%D9%85%D8%A7+%D8%A7%D9%84%D8%AD%D8%A7%D8%B3%D9%88%D8%A8+%D9%84%D9%84%D8%AA%D8%AC%D8%A7%D8%B1%D8%A9%E2%80%AD/@24.6460822,46.7015305,17z/data=!4m16!1m9!3m8!1s0x3e2f050073b5be2f:0x6df11235b0821ce4!2z2LTYsdmD2Kkg2LPZhdinINin2YTYrdin2LPZiNioINmE2YTYqtis2KfYsdip!8m2!3d24.6460822!4d46.7015305!9m1!1b1!16s%2Fg%2F11x25kjq6p!3m5!1s0x3e2f050073b5be2f:0x6df11235b0821ce4!8m2!3d24.6460822!4d46.7015305!16s%2Fg%2F11x25kjq6p?entry=ttu',
};
const reviews = [
['Majd_ FS9','تعامل في قمة الاحترام والمنتجات جودة عالية\nشكراً للاخ محمد وسعد على حسن التعامل والتعاون\nتجربة متكاملة','Extremely respectful service and high-quality products. Thanks to Mohammed and Saad for their excellent service and cooperation. A complete experience.'],
['AFNAN','تعاملنا مع شركة سما وكان تعاملهم راقي وسريع، وجدنا عندهم المصداقية والخدمة الممتازة.\nتجربتنا معهم كانت ناجحة، أسعار مناسبة وخدمة واضحة وموثوقة.\nنشكركم على تعاملكم الممتاز، سرعة في الإنجاز ومصداقية عالية.','We dealt with Sama and found their service professional and fast, with honesty and excellent service. Our experience was successful, with reasonable prices and clear, reliable service. Thank you for your excellent service, speed and credibility.'],
['Alaa Kayaty','ما شاء الله عليكم\nتعامل فوق الاحترام\nواسعار كويسه جدا\nسعيد جدا بالمعامله معكم','Excellent and very respectful service, with very good prices. I am very happy with my experience with you.'],
['Light Star','ماشاء الله تبارك الله المكان ممتاز اسعار تنافسيه وسعر مناسب احتياجات الشركات والمكاتب والمنازل','An excellent place, with competitive and suitable prices for the needs of companies, offices and homes.'],
['Body Khatab','مكان مميز واسعار ومواصفات ممتازه نشكر العاملين في هذا المكان علي اي مجهود وعند الاتصال سرعه في الاستجابه السريعه وحل المشكله','A distinctive place with excellent prices and specifications. Thanks to the team for their efforts and their quick response and problem resolution when contacted.'],
['Bilal','متجر رائع، وتعامل الأستاذ سعيد في غاية الاحترام والاحترافية','A great store, and Mr. Saeed was extremely respectful and professional.'],
['Ahmed Elmahdy','تعامل راقي جدا من الناس الي موجوده بالمكان\nواسعار مره منافسة بين المحلات الاخره','Very professional service from the team, and very competitive prices compared with other shops.'],
['Mahmoud Essam','تعامل محترم و كل شئ متوفر وناس مصدر ثقه','Respectful service, everything available, and trustworthy people.']
];
const make=(tag,cls,text)=>{
const e=document.createElement(tag);
if(cls)e.className=cls;
if(text!==undefined)e.textContent=text;
return e;
};
const external=(cls,href,text)=>{
const a=make('a',cls,text);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;
};
const starRating=(ar)=>{
const s=make('span','sr4-stars','★★★★★');
s.setAttribute('role','img');
s.setAttribute('aria-label',ar?'5 نجوم':'5 stars');
return s;
};
function render(ar){
const t=(a,e)=>ar?a:e;
const root=make('section','sr-v4');
root.id=ID;root.dir=ar?'rtl':'ltr';root.lang=ar?'ar':'en';
root.setAttribute('aria-labelledby','sama-reviews-v4-heading');
const shell=make('div','sr4-shell');
const header=make('header','sr4-header');
const h=make('h2','sr4-heading',t('تقييمات وآراء عملائنا','Customer reviews'));
h.id='sama-reviews-v4-heading';
const all=external('sr4-link',links.google,t('عرض التقييمات على Google','View reviews on Google'));
header.append(h,all);
shell.append(header);
const summary=make('div','sr4-summary');
const score=make('div','sr4-summary-score');
score.append(make('strong','sr4-score-number','4.9'),make('span','sr4-score-denominator','/ 5'));
const scoreInfo=make('div','sr4-score-info');
const aggregateStars=make('span','sr4-stars sr4-stars-average','★★★★★');
aggregateStars.setAttribute('aria-hidden','true');
scoreInfo.append(aggregateStars,make('span','sr4-summary-count',t('63 تقييمًا على خرائط Google','63 Google Maps ratings')));
score.append(scoreInfo);
summary.append(score);
const controls=make('div','sr4-controls');
const prev=make('button','sr4-arrow',ar?'›':'‹');
const next=make('button','sr4-arrow',ar?'‹':'›');
prev.type=next.type='button';
prev.setAttribute('aria-label',t('التقييم السابق','Previous review'));
next.setAttribute('aria-label',t('التقييم التالي','Next review'));
prev.setAttribute('aria-controls','sama-reviews-v4-track');
next.setAttribute('aria-controls','sama-reviews-v4-track');
controls.append(prev,next);summary.append(controls);shell.append(summary);
const rail=make('div','sr4-rail');
rail.id='sama-reviews-v4-track';rail.tabIndex=0;
rail.setAttribute('role','region');
rail.setAttribute('aria-label',t('مختارات من مراجعات المتجر على Google','Selected Google store reviews'));
const order=[0,5,3,2,6,7,4,1];
const expandables=[];
order.forEach((index)=>{
const [name,arReview,enReview]=reviews[index];
const card=make('article','sr4-review');
const top=make('div','sr4-review-top');
const identity=make('div','sr4-identity');
const initial=make('span','sr4-initial',Array.from(name.trim())[0].toUpperCase());
initial.setAttribute('aria-hidden','true');
const person=make('div','sr4-person');
const author=make('cite','sr4-name',name);author.dir='auto';
person.append(author,make('span','sr4-source',t('Google Maps','Google Maps')));
identity.append(initial,person);
top.append(identity,starRating(ar));
const quote=make('blockquote','sr4-review-text',ar?arReview:enReview);
quote.id='sama-v4-quote-'+index;quote.cite=links.google;
const more=make('button','sr4-more',t('قراءة المزيد','Read more'));
more.type='button';more.hidden=true;
more.setAttribute('aria-expanded','false');more.setAttribute('aria-controls',quote.id);
more.addEventListener('click',()=>{
const open=more.getAttribute('aria-expanded')!=='true';
quote.classList.toggle('sr4-expanded',open);
more.setAttribute('aria-expanded',String(open));
more.textContent=open?t('عرض أقل','Show less'):t('قراءة المزيد','Read more');
});
expandables.push({quote,more});
card.append(top,quote,more);
if(!ar)card.append(make('span','sr4-translation','Translated from Arabic'));
rail.append(card);
});
shell.append(rail);
const meta=make('div','sr4-meta');
const selection=make('span','sr4-selection',t('مختارات من مراجعات المتجر','Selected store reviews'));
const position=make('span','sr4-position');position.setAttribute('aria-live','polite');
meta.append(selection,position);shell.append(meta);
root.append(shell);
const step=()=>{
const card=rail.firstElementChild;
return card?card.getBoundingClientRect().width+(parseFloat(getComputedStyle(rail).columnGap)||0):1;
};
const update=()=>{
const max=Math.max(0,rail.scrollWidth-rail.clientWidth);
const pos=Math.min(max,Math.abs(rail.scrollLeft));
prev.disabled=pos<2;next.disabled=max-pos<3;
const increment=Math.max(1,step());
const from=Math.min(reviews.length,Math.round(pos/increment)+1);
const visible=Math.max(1,Math.round(rail.clientWidth/increment));
const to=Math.min(reviews.length,from+visible-1);
const label=(from===to?String(from):from+'–'+to)+' / '+reviews.length;
if(position.textContent!==label)position.textContent=label;
};
const fit=()=>{
for(const {quote,more} of expandables){
if(more.getAttribute('aria-expanded')!=='true')more.hidden=quote.scrollHeight<=quote.clientHeight+2;
}
update();
};
const slide=d=>rail.scrollBy({left:d*step()*(ar?-1:1),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
prev.addEventListener('click',()=>slide(-1));next.addEventListener('click',()=>slide(1));
let scrollFrame=0;
rail.addEventListener('scroll',()=>{
if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;update();});
},{passive:true});
if(typeof ResizeObserver==='function')new ResizeObserver(fit).observe(rail);
else window.addEventListener('resize',fit,{passive:true});
if(document.fonts?.ready)document.fonts.ready.then(()=>requestAnimationFrame(fit));
requestAnimationFrame(fit);
return root;
}
function mini(ar,page){
const a=make('a','sr4-trust sr4-trust-'+page);
a.id=BADGE;a.href='#'+ID;a.dir=ar?'rtl':'ltr';
a.setAttribute('aria-label',ar?'عرض تقييمات متجر سما: 4.9 من 5، 63 تقييمًا على Google':'View Sama store reviews: 4.9 out of 5, 63 Google ratings');
const s=make('span','sr4-trust-stars','★');s.setAttribute('aria-hidden','true');
const value=make('strong','sr4-trust-number','4.9 / 5');
a.append(s,value,make('span','sr4-trust-text',ar?'تقييم المتجر · 63 تقييمًا على Google':'Store rating · 63 Google reviews'),
make('span','sr4-trust-link',ar?'عرض الآراء':'Read reviews'));
return a;
}
function pageKind(preview){
if(preview)return preview.getAttribute('data-page')||'home';
const body=document.body;
const path=location.pathname.replace(/\/+$/,'')||'/';
if(/(?:^|\/)(?:cart|checkout|thankyou|thank-you|orders|account|login|profile)(?:\/|$)/i.test(path))return null;
if(body.classList.contains('product-single')||/\/p\d+$/i.test(path))return 'product';
if(body.classList.contains('product-index')||/\/c\d+$/i.test(path)||/\/(?:products|categories)$/i.test(path))return 'listing';
if(body.classList.contains('index')||/^\/(?:ar|en|sama-computers(?:\/(?:ar|en))?)?$/i.test(path))return 'home';
return null;
}
function placeMini(ar,main,page,preview){
if(page==='home'||document.getElementById(BADGE))return true;
if(preview){preview.prepend(mini(ar,page));return true;}
if(page==='product'){
const form=main.querySelector('.container--product-details [data-testid="store-product-form"]');
if(form?.parentElement){form.after(mini(ar,page));return true;}
return false;
}
const listing=main.querySelector('.container--products-list');
if(listing?.parentElement){listing.before(mini(ar,page));return true;}
return false;
}
function mount(){
const preview=document.getElementById('sama-reviews-preview');
if(!preview&&!document.body?.classList.contains('salla-1298199463')&&!/^(?:www\.)?samacomputer\.sa$/i.test(location.hostname))return true;
const page=pageKind(preview);
if(!page)return true;
const main=preview||document.querySelector('#main-content')||document.querySelector('main');
if(!main)return false;
const lang=document.documentElement.lang||'';
const ar=lang?/^ar/i.test(lang):document.body.classList.contains('rtl')||document.documentElement.dir==='rtl';
const old=document.getElementById(ID);
if(!old?.classList.contains('sr-v4')){
const root=render(ar);
if(old)old.replaceWith(root);
else {
const footer=main.querySelector('footer, #footer, .store-footer');
if(footer)footer.before(root);else main.append(root);
}
}
return placeMini(ar,main,page,preview);
}
function boot(){
if(mount())return;
const mo=new MutationObserver(()=>{if(mount())mo.disconnect()});
mo.observe(document.body,{childList:true,subtree:true});
setTimeout(()=>mo.disconnect(),12000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});
else boot();
})();
(() => {
'use strict';
const url = 'https://www.google.com/maps/place/شركة+سما+الحاسوب+للتجارة/@24.6460822,46.7015305,17z/data=!4m5!3m4!1s0x3e2f050073b5be2f:0x6df11235b0821ce4!8m2!3d24.6460822!4d46.7015305';
const embed = 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3626.349885674872!2d46.7015305!3d24.6460822!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f050073b5be2f%3A0x6df11235b0821ce4!2z2LTYsdmD2Kkg2LPZhdinINin2YTYrdin2LPZiNioINmE2YTYqtis2KfYsdip!5e0!3m2!1sar!2seg!4v1798385425685!5m2!1sar!2seg';
function addLocation() {
if(document.getElementById('sama-footer-location')) return true;
const grid = document.querySelector(
'.store-footer__inner > .container'
);
if(!grid) return false;
const apps = grid.querySelector('salla-apps-icons');
const ar = /^ar/i.test(document.documentElement.lang);
const box = document.createElement('section');
box.id = 'sama-footer-location';
box.dir = ar ? 'rtl' : 'ltr';
box.innerHTML = `
            <h3>${ar ? 'موقعنا في الرياض' : 'Visit our Riyadh store'}</h3>

            <address>
                ${ar
? 'مركز الصالحية للحاسبات والاتصالات<br> طريق الملك فهد الفرعي، حي الوشام، الرياض، بوابة ٧ 12735'
: 'Al Salhiyah Computer & Communications Center<br>King Fahad Branch Rd, Al Wisham, Riyadh 12735'}
            </address>

            <div class="sama-location-map">
                <iframe
                    data-sama-src="${embed}"
                    title="Sama Computer Location"
                    width="340"
                    height="156"
                    loading="lazy"
                    tabindex="-1"
                    referrerpolicy="strict-origin-when-cross-origin">
                </iframe>

                <a class="sama-location-hit"
                   href="${url}"
                   target="_blank"
                   rel="noopener noreferrer"
                   aria-label="${ar?'افتح موقع سما الحاسوب على خرائط Google':'Open Sama Computer in Google Maps'}">
                   <span class="sama-location-placeholder">${ar?'موقع المتجر على الخريطة':'View store location'}</span>
                </a>
            </div>

            <a class="sama-location-link"
               href="${url}"
               target="_blank"
               rel="noopener noreferrer">
               ${ar ? 'عرض الموقع على Google Maps ↗' : 'View on Google Maps ↗'}
            </a>
        `;
if(apps && !apps.children.length && !apps.textContent.trim()){
apps.classList.add('sama-location-empty');
apps.before(box);
}else{
grid.append(box);
}
const frame=box.querySelector('iframe');
const map=box.querySelector('.sama-location-map');
let loaded=false;
const loadMap=()=>{
if(loaded||!frame?.isConnected)return;
loaded=true;
frame.addEventListener('load',()=>{
map.classList.add('sama-location-loaded');
},{once:true});
frame.src=frame.dataset.samaSrc;
};
const watchMap=()=>{
if(typeof IntersectionObserver!=='function'){
map.addEventListener('pointerenter',loadMap,{once:true});
return;
}
const io=new IntersectionObserver(entries=>{
if(entries.some(e=>e.isIntersecting)){
io.disconnect();
loadMap();
}
},{rootMargin:'100px 0px',threshold:0.01});
io.observe(map);
};
const afterLoad=()=>setTimeout(watchMap,600);
if(document.readyState==='complete')afterLoad();
else window.addEventListener('load',afterLoad,{once:true});
return true;
}
function boot(){
if(addLocation()) return;
const observer = new MutationObserver(() => {
if(addLocation()) observer.disconnect();
});
observer.observe(document.body,{
childList:true,
subtree:true
});
setTimeout(() => observer.disconnect(),10000);
}
if(document.readyState === 'loading'){
document.addEventListener('DOMContentLoaded',boot,{once:true});
}else{
boot();
}
})();
(() => {
function sizeLogo(){
const img=document.querySelector('[data-testid="store-header-logo"] img');
if(!img)return;
if(img.getAttribute('src')?.includes('e44c8842-599e-4047-bdca-bbe3b49da1db')){
img.setAttribute('width','260');
img.setAttribute('height','260');
}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sizeLogo,{once:true});
else sizeLogo();
})();
(function () {
'use strict';
if (window.__samaCategoryPromo) return;
window.__samaCategoryPromo = true;
const LIST = 'salla-products-list[data-testid="store-products-list"][source="product.index"]';
const CARD = 'custom-salla-product-card';
const BANNER = '.sama-category-promo';
const isCategory = () =>
document.body &&
document.body.classList.contains('product-index') &&
/\/c\d+\/?$/.test(location.pathname);
const english = () =>
/^en/i.test(document.documentElement.lang) ||
document.documentElement.dir === 'ltr';
const str = e => (e?.textContent || '').trim();
function number(text) {
const normalized = text
.replace(/[٠-٩۰-۹]/g, c =>
String(c.charCodeAt(0) >= 1776
? c.charCodeAt(0)-1776
: c.charCodeAt(0)-1632))
.replace(/ر\s*\.?\s*س\.?|SAR|ريال سعودي|ريال/gi,'')
.replace(/[٬,\s]/g,'')
.replace(/٫/g,'.')
.replace(/[^\d.]/g,'');
return /^\d+(?:\.\d{1,2})?$/.test(normalized)
? Number(normalized) : NaN;
}
function read(card) {
const link = card.querySelector('.s-product-card-content-title a');
const image = card.querySelector('.s-product-card-image img');
const native = card.querySelector('salla-add-product-button[product-status="sale"] button');
const priceNode = card.querySelector(
'.s-product-card-sale-price h4, .s-product-card-price'
);
const oldNode = card.querySelector(
'.s-product-card-sale-price > span, .s-product-card-sale-price del, .s-product-card-content-sub del, .s-product-card-content-sub s'
);
const price = number(str(priceNode));
const old = number(str(oldNode));
const id = card.id || native?.getAttribute('product-id');
const src = image?.getAttribute('data-src') ||
image?.getAttribute('src') ||
image?.currentSrc;
if (!id || !link?.href || !str(link) || !src || !native ||
!Number.isFinite(price) || price <= 0) return null;
if (new URL(link.href, location.href).origin !== location.origin ||
!/^https?:\/\//i.test(src)) return null;
return {
id,
href: link.href,
title: str(link),
src,
price,
old: Number.isFinite(old) && old > price ? old : null,
sub: str(card.querySelector('.s-product-card-content-subtitle')) ||
str(card.querySelector('.s-product-card-promotion-title'))
};
}
function element(tag, cls, text) {
const e = document.createElement(tag);
if (cls) e.className = cls;
if (text) e.textContent = text;
return e;
}
const fmt = n =>
new Intl.NumberFormat('en-SA', {
maximumFractionDigits: 2
}).format(n) + (english() ? ' SAR' : ' ر.س');
function create(data, list) {
const en = english();
const section = element('section','sama-category-promo');
section.setAttribute('aria-label',
en ? 'Featured product' : 'منتج مميز من سما');
section.dataset.productId = data.id;
const content = element('div','sama-category-promo__content');
const pct = data.old
? Math.floor((data.old-data.price)/data.old*100)
: 0;
const badge = element(
'span',
'sama-category-promo__badge',
pct > 0
? (en ? pct+'% OFF' : 'خصم '+pct+'%')
: (en ? 'SAMA PICK' : 'اختيار من سما')
);
const title = element('h2','sama-category-promo__title');
const name = element('a','',data.title);
name.href = data.href;
name.title = data.title;
title.append(name);
content.append(badge,title);
if (data.sub) {
content.append(element(
'p',
'sama-category-promo__subtitle',
data.sub
));
}
const prices = element('div','sama-category-promo__prices');
prices.append(element(
'strong','sama-category-promo__price',fmt(data.price)
));
if (data.old) {
prices.append(element(
'del','sama-category-promo__old',fmt(data.old)
));
}
content.append(prices);
const actions = element('div','sama-category-promo__actions');
const cart = element('button','sama-category-promo__cart');
cart.type = 'button';
const icon = element('i','sicon-shopping-bag');
icon.setAttribute('aria-hidden','true');
cart.append(
icon,
document.createTextNode(en ? 'Add to cart' : 'أضف للسلة')
);
cart.addEventListener('click', () => {
const current = [...list.querySelectorAll(CARD)]
.find(c => c.id === data.id);
const button = current?.querySelector(
'salla-add-product-button[product-status="sale"] button'
);
if (!button || button.disabled) return;
cart.disabled = true;
button.click();
setTimeout(() => {
cart.disabled = false;
},900);
});
const detail = element(
'a','sama-category-promo__detail',
en ? 'Details' : 'التفاصيل'
);
detail.href = data.href;
actions.append(cart, detail);
content.append(actions);
const visual = element('a','sama-category-promo__visual');
visual.href = data.href;
visual.setAttribute('aria-label',data.title);
const img = element('img');
img.src = data.src;
img.alt = data.title;
img.loading = 'lazy';
img.decoding = 'async';
img.width = 300;
img.height = 235;
visual.append(img);
section.append(content,visual);
return section;
}
function mount(list) {
let scheduled = false;
let picked = '';
let previousWidth = 0;
let wrapper = null;
let banner = null;
let count = 0;
let cols = 0;
let signature = '';
let anchor = null;
const key = 'sama-category-last-' +
(list.getAttribute('source-value') || location.pathname);
function choose(pool) {
let last = '';
try {
last = sessionStorage.getItem(key) || '';
} catch(e) {}
const choices = pool.filter(p => p.id !== last);
const arr = choices.length ? choices : pool;
const item = arr[Math.floor(Math.random()*arr.length)];
try {
sessionStorage.setItem(key,item.id);
} catch(e) {}
return item.id;
}
function update() {
scheduled = false;
if (!isCategory() || !list.isConnected) return;
const grid = list.querySelector('.s-products-list-wrapper');
if (!grid) return;
const cards = [...grid.children].filter(
c => c.matches(CARD) && c.getClientRects().length
);
const perRow = Math.max(1,
getComputedStyle(grid)
.gridTemplateColumns.trim()
.split(/\s+/).filter(Boolean).length
);
if (cards.length <= perRow) {
banner?.remove();
banner = null;
return;
}
const pool = cards.map(read).filter(Boolean);
if (!pool.length) {
banner?.remove();
banner = null;
return;
}
if (!pool.some(p => p.id === picked)) {
picked = choose(pool);
}
const data = pool.find(p => p.id === picked);
const sig = [
data.id,data.price,data.old,data.href,
data.title,data.src,data.sub,english()
].join('|');
const gridChanged = wrapper !== grid;
if (!banner || !banner.isConnected ||
gridChanged || signature !== sig) {
banner?.remove();
banner = create(data,list);
signature = sig;
grid.querySelectorAll(BANNER).forEach(
node => node.remove()
);
}
const i = cards.indexOf(anchor);
if (gridChanged || !banner.isConnected ||
cols !== perRow || i < 0 ||
i === cards.length-1 ||
(i+1)%perRow !== 0 ||
cards.length < count) {
const pos = Math.min(
Math.floor((cards.length-1)/perRow)*perRow,
Math.max(perRow,
Math.round(cards.length/(2*perRow))*perRow)
);
anchor = cards[pos-1];
}
if (anchor && anchor.nextElementSibling !== banner) {
anchor.after(banner);
}
wrapper = grid;
cols = perRow;
count = cards.length;
}
function schedule() {
if (!scheduled) {
scheduled = true;
setTimeout(()=>requestAnimationFrame(update),100);
}
}
new MutationObserver(records=>{
if(records.some(r=>{
const el=r.target.nodeType===1?r.target:r.target.parentElement;
if(el?.closest(BANNER))return false;
if(r.type==='childList'){
const nodes=[...r.addedNodes,...r.removedNodes];
if(nodes.length&&nodes.every(n=>n.nodeType===1&&n.matches(BANNER)))return false;
}
return true;
}))schedule();
}).observe(list,{
childList:true,
subtree:true,
attributes:true,
attributeFilter:['product-status','src']
});
if (window.ResizeObserver) {
new ResizeObserver(entries => {
const width = entries[0].contentRect.width;
if (width !== previousWidth) {
previousWidth = width;
schedule();
}
}).observe(list);
}
window.addEventListener('resize',schedule,{passive:true});
schedule();
}
function start() {
if (!isCategory()) return;
const list = document.querySelector(LIST);
if (list) {
mount(list);
return;
}
const observer = new MutationObserver(() => {
const found = document.querySelector(LIST);
if (found) {
observer.disconnect();
mount(found);
}
});
observer.observe(
document.querySelector('#main-content') || document.body,
{childList:true,subtree:true}
);
setTimeout(() => observer.disconnect(),15000);
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded',start,{once:true});
} else {
start();
}
})();
