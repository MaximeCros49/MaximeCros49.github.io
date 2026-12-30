/* MAXCDR : bouton de retour au bureau, compatible avec les anciens boutons MDR. */
(() => {
 'use strict';
 const home='https://maximecros49.github.io/';
 function install(){
  if(document.querySelector('[data-maxcdr-return]'))return;
  const prior=document.getElementById('mdr-retour')||[...document.querySelectorAll('a[href]')].find(a=>{
   try{
    const url=new URL(a.href,location.href);
    return url.origin===new URL(home).origin&&url.pathname==='/'&&(['#retour-mdr','#retour-maxcdr'].includes(url.hash)||(!url.hash&&a.querySelector('img[alt*="MDR" i]')));
   }catch{return false;}
  });
  const a=prior||document.createElement('a');
  a.dataset.maxcdrReturn='true';
  if(!a.id)a.id='mdr-retour';
  a.href=home+'#retour-mdr';
  a.removeAttribute('target');
  a.setAttribute('aria-label','Retour à MAX Central Data Room');
  a.title='Retour au bureau MAXCDR';
  const img=a.querySelector('img')||document.createElement('img');
  img.src=home+'maxcdr-logo.png';
  img.alt='MAXCDR';
  img.removeAttribute('width');img.removeAttribute('height');
  a.replaceChildren(img);
  const css=document.createElement('style');css.textContent=`
  a[data-maxcdr-return]{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;box-sizing:border-box!important;width:144px!important;height:48px!important;min-height:44px!important;padding:5px 8px!important;background:#151513!important;border:1px solid #38332c!important;border-radius:6px!important;margin-inline-end:4px;text-decoration:none!important;vertical-align:middle;cursor:pointer;line-height:1!important;transition:transform .15s,background .15s}
  a[data-maxcdr-return] img{display:block!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important;filter:none!important}
  a[data-maxcdr-return]:hover{background:#28231b!important;transform:translateY(-1px)}a[data-maxcdr-return]:focus-visible{outline:2px solid #ff961e;outline-offset:3px}
  a[data-maxcdr-return].mdr-fallback{position:fixed;left:8px;top:8px;z-index:10000}
  @media(max-width:700px){a[data-maxcdr-return]{width:110px!important;height:44px!important}}
  @media(prefers-reduced-motion:reduce){a[data-maxcdr-return]{transition:none}}
  `;document.head.append(css);
  if(!prior){
   const brand=document.querySelector('header .brand,.site-header .brand')||document.querySelector('header,.site-header');
   if(brand)brand.prepend(a);else{a.classList.add('mdr-fallback');document.body.prepend(a);}
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
