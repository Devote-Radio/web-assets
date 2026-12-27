(function () {
    'use strict';
    // Section 07 sets this marker in the head only for an opted-in article.
    // No other page (including the player and category pages) is touched.
    if(document.documentElement.getAttribute('data-dr-article-candidate')!=='1') return;
    const nativeTargetSelector='.c-sidebar #ad-pos-13585[data-ads-target~="pos"],.c-sidebar #ad-pos-13586[data-ads-target~="pos"]';
    const activeAdSelector='ins.adsbygoogle,iframe,[data-adsbygoogle-status],[data-ad-status]';
    function retireEmptyNativeTargets() {
        document.querySelectorAll(nativeTargetSelector).forEach(function(target){
            // Fail open: never remove an advert that has already been populated.
            if(target.querySelector(activeAdSelector)||target.childElementCount>0||
                target.textContent.trim()) return;
            target.remove();
        });
    }
    // Aiir discovers its placement targets dynamically; retire only these
    // two empty sidebar positions during initial parsing on eligible articles.
    const earlyObserver=new MutationObserver(retireEmptyNativeTargets);
    earlyObserver.observe(document.documentElement,{childList:true,subtree:true});
    retireEmptyNativeTargets();

    /* HOUSE AD - replace these values with a booked advertiser later. */
    const HOUSE_AD={
        title:'THIS COULD BE YOUR SPACE.',
        description:"Put your business in front of Devote Radio's online audience.",
        button:'Advertise with Devote',
        href:'/advertise/'
    };
    const labelMap={
        local:'Local News','local-news':'Local News',uk:'UK News','uk-news':'UK News',
        world:'World News','world-news':'World News',politics:'Politics',
        video:'News in Video','news-in-video':'News in Video',analysis:'Explainers & Analysis',
        'top-stories':'Top Stories',headlines:'Headlines',latest:'Latest'
    };
    function el(tag,cls,text) {
        const node=document.createElement(tag);
        if(cls) node.className=cls;
        if(text) node.textContent=text;
        return node;
    }
    function panel(title,desc,cta,href,blank) {
        const block=el('section','dr-article-panel dr-article-panel-dark');
        const link=el('a','dr-article-cta',cta);
        link.href=href;
        if(blank){link.target='_blank';link.rel='noopener noreferrer';}
        block.append(el('h2','',title),el('p','',desc),link);
        return block;
    }
    function getStories(root) {
        const items=[],seen=new Set();
        if(!root) return items;
        root.querySelectorAll('ul.gm-sec > li > a.gm-sec-title').forEach(function(a){
            try {
                const u=new URL(a.getAttribute('href'),location.origin);
                const bits=u.pathname.split('/').filter(Boolean);
                const key=u.pathname.replace(/\/+$/,'');
                const title=a.textContent.trim();
                if(u.origin!==location.origin||bits.length!==3||bits[0]!=='news'||
                    key===location.pathname.replace(/\/+$/,'')||seen.has(key)||!title||
                    !Object.prototype.hasOwnProperty.call(labelMap,bits[1])) return;
                seen.add(key);
                items.push({url:u.href,title:title,category:labelMap[bits[1]]});
            } catch(_){}
        });
        return items;
    }
    function renderHeadlines(box,stories) {
        if(!stories.length) return;
        const list=el('div','dr-article-headlines-list');
        stories.slice(0,4).forEach(function(item){
            const a=el('a','dr-article-headline-link');
            a.href=item.url;
            a.append(el('strong','',item.category+' | '),document.createTextNode(item.title));
            list.append(a);
        });
        const old=box.querySelector('.dr-article-headlines-list');
        if(old) old.replaceWith(list);else box.append(list);
        box.hidden=false;
    }
    async function refreshHeadlines(box) {
        const stop=new AbortController();
        const timer=setTimeout(function(){stop.abort();},7000);
        try {
            const response=await fetch('/news/top-stories/',{credentials:'same-origin',signal:stop.signal});
            if(!response.ok) return;
            // Parse inside an inert template: no fetched scripts execute.
            const template=document.createElement('template');
            template.innerHTML=await response.text();
            const root=template.content.querySelector('.c-page-main');
            const list=getStories(root);
            if(list.length) renderHeadlines(box,list);
        } catch(_){} finally {clearTimeout(timer);}
    }
    function retireGenericWidgets(sidebar) {
        // Retire the original secondary column content, including future
        // generic widgets, but leave native ad nodes and their parents intact.
        const ads='.c-ad,.gm-adpos,ins.adsbygoogle';
        function retire(node){
            if(node.matches(ads)) return;
            if(node.querySelector(ads)){
                Array.from(node.children).forEach(retire);
                return;
            }
            node.classList.add('dr-article-retired-widget');
        }
        Array.from(sidebar.children).forEach(retire);
    }
    function requestAdWhenVisible(container,ins) {
        function request(){
            if(container.dataset.drRequested||!ins.isConnected||
                container.getBoundingClientRect().width<=0||
                !document.querySelector('script[src*="pagead/js/adsbygoogle.js"]')) return;
            container.dataset.drRequested='true';
            try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(_){}
        }
        if(document.readyState==='complete') request();
        else window.addEventListener('load',request,{once:true});
    }
    function squareAd() {
        const box=el('section','dr-article-square-ad');
        box.append(el('div','dr-article-ad-caption','ADVERTISEMENT'));
        const ins=el('ins','adsbygoogle');
        ins.style.display='block';
        ins.dataset.adClient='ca-pub-2214560424323267';
        ins.dataset.adSlot='8762551916';
        ins.dataset.adFormat='rectangle';
        ins.dataset.fullWidthResponsive='false';
        box.append(ins);
        return {box:box,ins:ins};
    }
    function houseAd(){
        const block=el('section','dr-article-house-ad');
        const card=el('div','dr-article-house-card');
        const link=el('a','dr-article-cta',HOUSE_AD.button);
        link.href=HOUSE_AD.href;
        card.append(el('h2','',HOUSE_AD.title),el('p','',HOUSE_AD.description),link);
        block.append(el('div','dr-article-ad-caption','ADVERTISEMENT'),card);
        return block;
    }
    function insertBottomAd(wrapper) {
        if(wrapper.querySelector('.dr-article-bottom-ad')) return;
        const ad=el('section','dr-article-bottom-ad');
        ad.append(el('div','dr-article-bottom-ad-label','ADVERTISEMENT'));
        const ins=el('ins','adsbygoogle');
        ins.style.display='block';
        ins.dataset.adClient='ca-pub-2214560424323267';
        ins.dataset.adSlot='3049537722';
        ins.dataset.adFormat='auto';
        ins.dataset.fullWidthResponsive='true';
        ad.append(ins);wrapper.append(ad);
        // Reuse the existing site-wide loader; no additional loader or consent bypass.
        function initialiseAd(){
            if(ad.dataset.drRequested||!ins.isConnected||ad.getBoundingClientRect().width<=0||
                !document.querySelector('script[src*="pagead/js/adsbygoogle.js"]')) return;
            ad.dataset.drRequested='true';
            try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(_){}
        }
        if(document.readyState==='complete') initialiseAd();
        else window.addEventListener('load',initialiseAd,{once:true});
    }
    function init() {
        const main=document.querySelector('main.c-page-main.dr-article-v1');
        if(!main||main.classList.contains('dr-article-v2')){earlyObserver.disconnect();return;}
        const wrapper=main.querySelector(':scope > .o-wrapper');
        const article=wrapper&&wrapper.querySelector('.gm-news-article.aiir-c-news-article');
        const grid=wrapper&&wrapper.querySelector(':scope > .dv-grid');
        const column=article&&article.closest('.dv-grid__item');
        const title=column&&column.querySelector('h1.o-headline');
        const sidebar=grid&&grid.querySelector(':scope > .c-sidebar');
        if(!article||!grid||!column||!title||!sidebar){earlyObserver.disconnect();return;}
        const key=location.pathname.split('/').filter(Boolean)[1];
        const box=el('div','dr-article-titlebox');
        box.append(el('span','dr-article-category-label',labelMap[key]||'News'));
        title.before(box);
        box.append(title); // Preserve the actual H1 and its original text.
        const meta=article.querySelector('article > .aiir-c-news-extra > .aiir-c-news-extra__meta');
        if(meta) box.append(meta); // Preserve its timestamp and author markup.
        const related=article.querySelector('ul.gm-sec');
        if(related){
            const heading=related.previousElementSibling;
            if(heading&&heading.tagName==='H2'&&/^More from\s/i.test(heading.textContent.trim())){
                related.classList.add('dr-article-related-list');
                heading.classList.add('dr-article-related-heading');
            }
        }
        retireEmptyNativeTargets();
        earlyObserver.disconnect();
        const headlines=el('section','dr-article-panel');
        headlines.append(el('h2','','More headlines'));
        headlines.hidden=true;
        renderHeadlines(headlines,getStories(article));
        const listen=panel('Listen to the latest news','National news bulletins from our partners at Radio News Hub, at the top of every hour, 24/7.','▶ Listen Live','/player/',true);
        const story=panel('GOT A STORY?','Have something to share with our newsroom?','Contact the Newsroom','/contact/',false);
        // Only switch to our independent column if the native slots are gone
        // and no loaded advert is present. Otherwise keep the previous layout.
        const unresolved=sidebar.querySelector(nativeTargetSelector)||sidebar.querySelector(activeAdSelector)||
            sidebar.querySelector('.gm-adpos[data-ads-target]');
        let customAd=null;
        if(!unresolved){
            const custom=el('aside','dv-grid__item dr-article-editorial-sidebar');
            custom.setAttribute('aria-label','News sidebar');
            customAd=squareAd();
            custom.append(headlines,listen,customAd.box,houseAd(),story);
            sidebar.replaceWith(custom);
            main.dataset.drArticleAdMode='custom';
        }else{
            retireGenericWidgets(sidebar);
            sidebar.prepend(headlines,listen);
            sidebar.append(story);
            sidebar.classList.add('dr-article-editorial-sidebar');
            main.dataset.drArticleAdMode='native-fallback';
        }
        main.classList.add('dr-article-v2');
        if(customAd) requestAdWhenVisible(customAd.box,customAd.ins);
        refreshHeadlines(headlines);
        insertBottomAd(wrapper);
    }
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
    else init();
})();
