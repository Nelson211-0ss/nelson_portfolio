addEventListener("load",function(){setTimeout(function(){
 function txt(el){var r=document.createRange();r.selectNodeContents(el);var b=r.getBoundingClientRect();return [Math.round(b.left),Math.round(b.right)]}
 function box(el){var b=el.getBoundingClientRect();return [Math.round(b.left),Math.round(b.right)]}
 var o={};
 o.brand=box(document.querySelector(".navbar-brand"));
 var t=document.querySelector(".navbar-toggler"); if(t&&getComputedStyle(t).display!="none") o.toggler=box(t);
 var links=[...document.querySelectorAll(".navbar-nav > .nav-item > .nav-link span")].filter(e=>e.offsetParent); if(links.length) o.lastLink=txt(links[links.length-1]);
 var h=document.querySelector(".owl-item.active .slider-text .text h1"); if(h) o.heroH1=txt(h);
 var hb=document.querySelector(".owl-item.active .slider-text .text p .btn"); if(hb) o.heroBtn=box(hb);
 var hi=document.querySelector(".owl-item.active .one-third"); if(hi) o.heroImg=box(hi);
 ["#about-section .img-about","#about-section .heading-section h2","#resume-section .resume-wrap","#competencies-section .skill-tile","#projects-section .ict-project-card","#skills-section .progress","#graphics-section .project","#websites-section .website-card","#consultancy-section .resume-wrap","#governance-section .governance-card","#achievements-section .resume-wrap","#section-counter .block-18","#contact-section .contact-card","#contact-section .block-9",".ftco-footer .ftco-footer-widget",".websites-page .website-card",".website-cta-card"].forEach(function(sel){var all=[...document.querySelectorAll(sel)].filter(e=>e.offsetParent);if(!all.length)return;var l=Math.min(...all.map(e=>e.getBoundingClientRect().left)),r=Math.max(...all.map(e=>e.getBoundingClientRect().right));o[sel]=[Math.round(l),Math.round(r)]});
 o.vw=innerWidth; o.scrollW=document.documentElement.scrollWidth;
 document.title=JSON.stringify(o);},1500)});
