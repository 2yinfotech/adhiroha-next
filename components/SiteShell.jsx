import Analytics from "@/components/Analytics";
import { GoogleTagManagerHead, GoogleTagManagerBody } from "@/components/GoogleTagManager";
import ConsentDefaults from "@/components/ConsentDefaults";
import ConsentBanner from "@/components/ConsentBanner";
import MetaPixel from "@/components/MetaPixel";
import TrustpilotInvite from "@/components/TrustpilotInvite";
import WebMcpTools from "@/components/WebMcpTools";
import GoogleAdsTag from "@/components/GoogleAdsTag";
import CourseEnquiryModal from "@/components/CourseEnquiryModal";
import RegistrationDonePopup from "@/components/RegistrationDonePopup";
import JsonLd from "@/components/JsonLd";
import LeafletOnDemand from "@/components/LeafletOnDemand";
import { graph, organizationSchema, websiteSchema } from "@/lib/seo";
import { InlineScript } from "@/components/StaticHtml";

// The document shell every root layout renders.
//
// The App Router only lets a *root* layout render <html>, and a root layout has
// no way to read the pathname during a static build — so a single root layout
// could only ever hardcode one lang, which is how all 211 pages ended up
// claiming lang="en" including the 184 translated ones. The fix is one root
// layout per locale (app/(en), app/de, app/fr, …), each passing its own `lang`
// here, so the attribute is correct in the served HTML rather than patched in
// by client-side JS after paint.

// Contact-form handler as a plain inline script (NOT a React client component):
// the forms live in server-rendered HTML with action="#", and if we waited for
// React hydration to attach the submit listener, a fast submit on a heavy page
// (e.g. /contact-us with its map) would fall through to the default action and
// reload the page. A delegated listener attached on parse avoids that race.
const CONTACT_FORM_SCRIPT = `
(function(){
  function isContactForm(f){return !!(f.querySelector('input[name="email"]')&&f.querySelector('textarea[name="message"]'));}
  /* The same enquiry form is embedded on the course pages as well as on
     /contact-us/, and the two need to be told apart in Google Ads. Rather than
     tagging 121 copies of the markup, the page says what it is about already:
     every course page emits Course JSON-LD, and its "name" is the course, in
     that page's own language. A page with no Course node, /contact-us/ and the
     homepage among them, is a general enquiry and keeps its original event. */
  function courseOnThisPage(){
    try{
      var tags=document.querySelectorAll('script[type="application/ld+json"]');
      for(var i=0;i<tags.length;i++){
        var parsed=JSON.parse(tags[i].textContent||'{}');
        var nodes=parsed['@graph']||[parsed];
        for(var j=0;j<nodes.length;j++){
          if(nodes[j]&&nodes[j]['@type']==='Course'&&nodes[j].name){return nodes[j].name;}
        }
      }
    }catch(e){}
    return '';
  }
  function note(form,msg,ok){
    var el=form.querySelector('.cf-result');
    if(!el){el=document.createElement('p');el.className='cf-result';el.style.cssText='margin-top:14px;font-size:13.5px;font-weight:500;text-align:center;line-height:1.5';form.appendChild(el);}
    el.style.color=ok?'#2e7d32':'#c0392b';el.textContent=msg;
  }
  document.addEventListener('submit',function(e){
    var form=e.target;
    if(!form||form.tagName!=='FORM'||!isContactForm(form))return;
    e.preventDefault();
    var btn=form.querySelector('.cf-send')||form.querySelector('button[type="submit"]');
    var original=btn?btn.textContent:'';
    function v(n){var el=form.querySelector('[name="'+n+'"]');return el&&el.value?el.value.trim():'';}
    var data={name:v('name'),email:v('email'),phone:v('phone'),message:v('message')};
    if(btn){btn.disabled=true;btn.textContent='Sending…';}
    fetch('/api/contact/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
      .then(function(r){return r.json().catch(function(){return{};}).then(function(j){return{ok:r.ok,j:j};});})
      .then(function(res){
        if(res.ok&&res.j.ok){
          form.reset();
          note(form,'Thank you! Your message has been sent. We\\u2019ll reply soon.',true);
          // The conversion signal for Tag Manager. Fired here and nowhere else,
          // so a failed send or a bounced validation never counts as a lead.
          // The email is normalised for enhanced conversions, and omitted rather
          // than sent empty when the visitor left the field blank. Email only:
          // no name, phone or address goes into user_data.
          window.dataLayer=window.dataLayer||[];
          var course=courseOnThisPage();
          var payload=course
            ? {event:'lead_form_submit',form_location:window.location.pathname,form_name:'course_enquiry',course_interest:course}
            : {event:'contact_form_submit',form_location:window.location.pathname,form_name:'contact_us'};
          var em=(data.email||'').trim().toLowerCase();
          if(em){payload.user_data={email_address:em};}
          window.dataLayer.push(payload);
          /* Meta's matching conversion. Guarded: the pixel is only present once
             the visitor has accepted cookies, and this same block is the one
             place that knows the send actually succeeded. */
          if(window.fbq){window.fbq('track','Lead');}
        }
        else{note(form,(res.j&&(res.j.message||res.j.error))||'Something went wrong. Please email info@adhiroha.com.',false);}
      })
      .catch(function(){note(form,'Network error. Please email us at info@adhiroha.com.',false);})
      .finally(function(){if(btn){btn.disabled=false;btn.textContent=original;}});
  },true);
})();
`;

/* WhatsApp click, the second of the two GA4 key events the gap audit asked for.
   (The first, the enquiry-form submission, is pushed by the handler above.)

   WhatsApp is the school's busiest enquiry channel and none of it was being
   measured: every link is a plain outbound <a> to api.whatsapp.com, and an
   outbound click leaves the page without GA4 ever hearing about it. Delegated
   at the document level and attached on parse, so it covers the header, the
   footer, the mobile drawer, the floating button and any link written into page
   copy — in all eleven languages — without tagging a single one of them.

   `link_location` is derived from where the link sits, so the reporting can
   tell a floating-button tap from a considered click at the bottom of a course
   page. No listener is added to the links themselves: they must keep navigating
   normally, and preventing the default to wait for a beacon is how a tracked
   link ends up not opening WhatsApp at all. */
const WHATSAPP_CLICK_SCRIPT = `
(function(){
  function locationOf(a){
    if(a.closest('.wa-float'))return'floating_button';
    if(a.closest('header'))return'header';
    if(a.closest('aside'))return'mobile_drawer';
    if(a.closest('footer'))return'footer';
    return'page_body';
  }
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
    if(!a)return;
    var href=a.getAttribute('href')||'';
    if(!/(?:api\\.whatsapp\\.com|wa\\.me|web\\.whatsapp\\.com)/.test(href))return;
    window.dataLayer=window.dataLayer||[];
    window.dataLayer.push({
      event:'whatsapp_click',
      link_location:locationOf(a),
      page_path:window.location.pathname,
      link_url:href
    });
    /* Meta's equivalent, guarded — the pixel only exists once cookies are accepted. */
    if(window.fbq){window.fbq('track','Contact');}
  },true);
})();
`;

/* Take Google's `_gl` back out of the address bar.

   ConsentDefaults sets `url_passthrough`, which tells Google's tags to carry the
   ad-click and session ids in the URL instead of in cookies for any visitor who
   has not accepted them — that is what keeps a Google Ads conversion attached to
   the ad that paid for it across the EEA and the UK. The side effect is that
   every internal link arrives decorated:

     /200-hour-yoga-teacher-training-course-rishikesh/?_gl=1*1hchkbk*_up*MQ..*_ga*…

   which people then see, copy, and paste into places a tracking parameter has no
   business being. The measurement is worth keeping; the visible URL is not the
   price we have to pay for it.

   The parameter only has to survive long enough for the tag to read it, which
   happens as the GA4 tag initialises. Tag Manager registers each container it
   has started under `window.google_tag_manager`, keyed by id — so a `G-…` key
   appearing there is the tag itself saying it has run, which is a far better
   signal than a guessed delay. Measured on the live site: `google_tag_manager`
   exists at 73ms and `G-EP75TT30YF` is registered at 102ms. A 250ms grace on
   top of that, so the parameter is gone in roughly a third of a second — before
   anyone can read it, let alone copy it.

   An earlier version simply waited two seconds after the container appeared.
   That worked, but two seconds is long enough to see, and people did.

   If the GA4 tag never registers — an ad blocker, a network failure — nothing
   was ever going to read the value, so after eight seconds it goes regardless.

   `replaceState` rather than assigning to location: no reload, and no extra
   entry in the back button's history. Any other query the page was opened with
   is preserved, along with the hash. */
const CLEAN_GL_SCRIPT = `
(function(){
  try{ if(window.location.search.indexOf('_gl=')===-1)return; }catch(e){ return; }

  function strip(){
    try{
      var u=new URL(window.location.href);
      if(!u.searchParams.has('_gl'))return;
      u.searchParams.delete('_gl');
      var q=u.searchParams.toString();
      history.replaceState(null,'',u.pathname+(q?'?'+q:'')+u.hash);
    }catch(e){}
  }

  function ga4Started(){
    var c=window.google_tag_manager;
    if(!c)return false;
    for(var k in c){ if(k.charAt(0)==='G'&&k.charAt(1)==='-')return true; }
    return false;
  }

  var started=Date.now(), readyAt=0;
  var poll=setInterval(function(){
    var elapsed=Date.now()-started;
    if(!readyAt&&ga4Started()){readyAt=elapsed;}
    if((readyAt&&elapsed-readyAt>250)||elapsed>8000){
      clearInterval(poll);
      strip();
    }
  },50);
})();
`;

/* Header background and auto-hide, attached during parse.

   This logic already existed, but only inside <StickyHeader>, a React client
   component — so on every page except the homepage it could not run until the
   whole React bundle had downloaded, parsed and hydrated. Measured on a
   throttled mid-range phone against the live site, that was 6.2 seconds during
   which the fixed header sat fully transparent over the hero and did not hide
   on scroll. On desktop it hydrates fast enough that nobody notices, which is
   why it read as a phone-only bug.

   Nothing here needs React, a framework or even the header to exist yet: the
   element is re-queried lazily, because this script sits in <head> and the
   markup it looks for is parsed later. StickyHeader still ships as the failsafe
   and now skips its own scroll wiring when this has already bound, so the two
   can never fight over the same classes.

   Kept deliberately identical in behaviour to the homepage's inlined copy in
   app/_home/scripts.js — same thresholds, same class names — so the header
   behaves the same on every page of the site. */
const HEADER_SCROLL_SCRIPT = `
(function(){
  if(window.__adhHeaderBound)return;
  window.__adhHeaderBound=1;
  var hd=null,fl=null,lastY=window.pageYOffset||0;
  /* While the header is hidden, a small copy of its logo sits top-left so the
     brand never leaves the screen. Built from the header's own logo, so it
     links to the right language's homepage without per-locale markup. */
  function makeFloat(){
    var lg=hd.querySelector('.hd-logo'),im=lg&&lg.querySelector('img');
    if(!im)return;
    fl=document.createElement('a');
    fl.className='hd-float';
    fl.href=lg.getAttribute('href')||'/';
    fl.setAttribute('aria-label',lg.getAttribute('aria-label')||'Adhiroha');
    fl.innerHTML='<img src="'+im.getAttribute('src')+'" alt="" width="500" height="136">';
    document.body.appendChild(fl);
  }
  function onScroll(){
    if(!hd)hd=document.getElementById('hd');
    if(!hd)return;
    if(!fl&&document.body)makeFloat();
    var y=window.pageYOffset||0;
    hd.classList.toggle('stuck',y>40);
    if(y>lastY+5&&y>220){hd.classList.add('hide');}
    else if(y<lastY-5){hd.classList.remove('hide');}
    if(y<120){hd.classList.remove('hide');}
    if(fl)fl.classList.toggle('on',hd.classList.contains('hide'));
    lastY=y;
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  /* Run once as soon as the header exists: a reload part-way down the page must
     paint the header already styled rather than waiting for the first scroll. */
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',onScroll);}
  else{onScroll();}
  onScroll();
})();
`;

/* The floating logo the script above shows while the header is hidden. Lives
   here rather than in the page stylesheets because every page carries its own
   full copy of those. */
const HEADER_FLOAT_CSS = `
.hd-float{position:fixed;top:14px;left:24px;z-index:101;display:flex;align-items:center;padding:9px 18px;border-radius:999px;background:rgba(26,20,15,.9);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgba(201,162,92,.35);box-shadow:0 12px 30px -14px rgba(0,0,0,.6);opacity:0;visibility:hidden;transform:translateY(-18px) scale(.9);transition:opacity .3s ease,transform .4s cubic-bezier(.22,.61,.36,1),visibility 0s linear .4s}
.hd-float.on{opacity:1;visibility:visible;transform:none;transition:opacity .35s ease .15s,transform .5s cubic-bezier(.34,1.56,.64,1) .15s,visibility 0s}
.hd-float img{display:block;height:34px;width:auto}
@media(max-width:680px){.hd-float{top:10px;left:12px;padding:7px 13px}.hd-float img{height:26px}}
@media(prefers-reduced-motion:reduce){.hd-float,.hd-float.on{transform:none;transition:opacity .2s,visibility 0s}}
`;

export default function SiteShell({ lang, children }) {
  return (
    <html lang={lang}>
      <head>
        {/* The fonts used to be base64-inlined into the route stylesheet, which
            meant no text could paint until ~420 KB of binary had downloaded.
            They are real files now, so preload the four faces that carry the
            visible page — Playfair for every heading, Poppins for body text —
            and let the rest arrive with font-display: swap. */}
        <link rel="preload" as="font" type="font/woff2" href="/fonts/playfair-display-600.woff2" crossOrigin="" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/playfair-display-500.woff2" crossOrigin="" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/poppins-300.woff2" crossOrigin="" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/poppins-500.woff2" crossOrigin="" />
        {/* Sitewide structured data: who we are, and the site itself. Per-page
            schema (Course, FAQPage, BreadcrumbList) is added by each page. */}
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
        {/* Consent Mode v2 defaults. Must stay directly above the container:
            gtm.js has to load already knowing what it is allowed to do. */}
        <ConsentDefaults />
        {/* Tag Manager, ahead of the form handler so early pushes are not lost. */}
        <GoogleTagManagerHead />
        {/* The Google tag, base only. See components/GoogleAdsTag. */}
        <GoogleAdsTag />
        {/* Attach the contact-form submit handler immediately, before hydration. */}
        <InlineScript code={CONTACT_FORM_SCRIPT} />
        {/* Outbound WhatsApp clicks, the site's other conversion signal. */}
        <InlineScript code={WHATSAPP_CLICK_SCRIPT} />
        {/* Header background / auto-hide, bound now rather than after hydration. */}
        <InlineScript code={HEADER_SCROLL_SCRIPT} />
        <style dangerouslySetInnerHTML={{ __html: HEADER_FLOAT_CSS }} />
        {/* Tools for in-browser AI agents (WebMCP), registered on parse rather
            than after hydration. See components/WebMcpTools. */}
        <WebMcpTools />
        {/* Clears Google's `_gl` from the address bar once the tag has read it. */}
        <InlineScript code={CLEAN_GL_SCRIPT} />
      </head>
      <body>
        <GoogleTagManagerBody />
        {children}
        {/* Hotjar, minus the blog. See components/Analytics. */}
        <Analytics />
        {/* Meta Pixel: PageView everywhere, ViewContent on the course pages and
            Lead on a completed booking. Waits for cookie consent like Hotjar. */}
        <MetaPixel />
        {/* Trustpilot invitation script. Waits for cookie consent like Hotjar. */}
        <TrustpilotInvite />
        <ConsentBanner locale={lang} />
        {/* Arms itself only on the courses that are not currently running. */}
        <CourseEnquiryModal locale={lang} />
        {/* Confirms the registration form to a student who has just been sent back here. */}
        <RegistrationDonePopup />
        {/* Fetches Leaflet only when a map is about to scroll into view. Must
            sit after {children} so the page's own scripts have registered their
            `adhiroha:leaflet` listener before this can dispatch it. */}
        <LeafletOnDemand />
      </body>
    </html>
  );
}
