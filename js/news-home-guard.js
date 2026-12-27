(function(){
    'use strict';
    if(location.pathname.replace(/\/+$/,'')!=='/news') return;
    const root=document.documentElement;
    let observer=null,absoluteTimer=null,readyTimer=null,finished=false;
    function release(){
        if(finished) return;
        finished=true;
        root.removeAttribute('data-dr-news-home-loading');
        if(observer) observer.disconnect();
        clearTimeout(absoluteTimer);
        clearTimeout(readyTimer);
    }
    // Schedule the hard fail-open before enabling the temporary CSS guard.
    absoluteTimer=setTimeout(release,8000);
    root.setAttribute('data-dr-news-home-loading','1');
    function check(){
        const feature=document.getElementById('dr-news-feature');
        const categories=document.getElementById('dr-news-category-extension');
        const bottom=document.getElementById('dr-news-bottom-leaderboard');
        // The bottom block is revealed after category and format requests
        // have settled. Keep the feature independent, and never wait for ads.
        if(feature&&!feature.hidden&&feature.querySelector('.dr-news-story')&&
            categories&&categories.dataset.initialised==='true'&&
            bottom&&!bottom.hidden) release();
    }
    function start(){
        if(finished) return;
        // A second deadline lets original listings return if news loading stalls.
        readyTimer=setTimeout(release,4000);
        check();
    }
    try{
        observer=new MutationObserver(check);
        observer.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
        if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
        else start();
    }catch(_){release();}
    window.addEventListener('pagehide',release,{once:true});
})();
