/* SAMA temporary launch notice — remove this block when the store launches */
(() => {
  'use strict';
  const id = 'sama-launch-notice';
  const key = 'sama-launch-notice-dismissed-v1';

  function show() {
    if (!document.body?.classList.contains('salla-1298199463') ||
        document.getElementById(id) ||
        /\/(checkout|payment|thankyou)(?:\/|$)/i.test(location.pathname)) return;
    try { if (sessionStorage.getItem(key) === '1') return; } catch (_) {}

    const ar = /^ar(?:-|$)/i.test(document.documentElement.lang) ||
      (!/^en(?:-|$)/i.test(document.documentElement.lang) && document.body.classList.contains('rtl'));
    const copy = ar ? {
      title: 'متجرنا قيد التجهيز',
      text: 'نعمل حاليًا على استكمال إضافة المنتجات وتحديث المتجر. للاستفسار عن توفر المنتجات والأسعار قبل الطلب، يسعدنا تواصلكم معنا.',
      whatsapp: 'تواصل معنا عبر واتساب',
      close: 'إغلاق التنبيه'
    } : {
      title: 'Our store is getting ready',
      text: 'We’re completing our product catalogue and updating the store. Please contact us to confirm availability and prices before placing an order.',
      whatsapp: 'Contact us on WhatsApp',
      close: 'Dismiss notice'
    };

    const style = document.createElement('style');
    style.id = id + '-style';
    style.textContent = `
#sama-launch-notice{position:fixed;inset-block-start:max(14px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:min(440px,calc(100% - 24px));z-index:9999;box-sizing:border-box;padding:17px 48px 16px 18px;padding-inline:18px 48px;color:#173a2d;background:#fff;border:1px solid #dce7e1;border-top:3px solid #0a6549;border-radius:13px;box-shadow:0 8px 30px #04372b24;font:inherit;text-align:start;line-height:1.6}
#sama-launch-notice p{margin:0;line-height:1.65}
#sama-launch-notice .sln-title{font-size:17px;font-weight:800;color:#064936;margin:0 0 5px}
#sama-launch-notice .sln-text{font-size:13px;color:#41574d;margin:0 0 12px}
#sama-launch-notice .sln-contact{display:inline-flex;align-items:center;gap:6px;background:#eaf5ef;color:#064936!important;font-size:13px;font-weight:700;padding:8px 13px;border-radius:7px;text-decoration:none;min-height:36px;box-sizing:border-box}
#sama-launch-notice .sln-close{position:absolute;inset-inline-end:8px;inset-block-start:8px;width:36px;height:36px;display:grid;place-items:center;color:#456257;background:transparent;border:0;border-radius:8px;font:inherit;font-size:24px;line-height:1;cursor:pointer;padding:0}
#sama-launch-notice .sln-close:hover{background:#edf4ef}
#sama-launch-notice :is(a,button):focus-visible{outline:2px solid #064936;outline-offset:3px}
@media(max-width:480px){#sama-launch-notice{padding-block:14px;padding-inline:14px 44px}#sama-launch-notice .sln-title{font-size:16px}}
`;

    const box = document.createElement('aside');
    box.id = id;
    box.dir = ar ? 'rtl' : 'ltr';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-labelledby', id + '-title');

    const title = document.createElement('p');
    title.id = id + '-title';
    title.className = 'sln-title';
    title.textContent = copy.title;
    const desc = document.createElement('p');
    desc.className = 'sln-text';
    desc.textContent = copy.text;
    const contact = document.createElement('a');
    contact.className = 'sln-contact';
    contact.href = 'https://wa.me/966548247514';
    contact.target = '_blank';
    contact.rel = 'noopener noreferrer';
    contact.textContent = copy.whatsapp;
    const close = document.createElement('button');
    close.className = 'sln-close';
    close.type = 'button';
    close.setAttribute('aria-label', copy.close);
    close.textContent = '×';

    function dismiss() {
      try { sessionStorage.setItem(key, '1'); } catch (_) {}
      box.remove();
      style.remove();
    }
    close.addEventListener('click', dismiss);
    box.addEventListener('keydown', e => { if (e.key === 'Escape') dismiss(); });
    box.append(title, desc, contact, close);
    document.head.appendChild(style);
    document.body.appendChild(box);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', show, { once: true });
  } else show();
})();
