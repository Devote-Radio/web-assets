(function () {
    'use strict';
    const PREVIEW_ONLY = false;
    if (PREVIEW_ONLY && new URLSearchParams(location.search).get('dr-article-preview') !== '1') return;

    const path = location.pathname.split('/').filter(Boolean);
    if (path.length !== 3 || path[0] !== 'news') return;

    // The news section only. Sport/Culture retain their own templates.
    const groups = {
        local:'local', 'local-news':'local',
        uk:'uk', 'uk-news':'uk', world:'world', 'world-news':'world',
        politics:'politics', video:'', 'news-in-video':'', analysis:'',
        'top-stories':'', headlines:'', latest:''
    };
    if (!Object.prototype.hasOwnProperty.call(groups,path[1])) return;
    // Shared early guard for the article-only advertising preview.
    document.documentElement.setAttribute('data-dr-article-candidate','1');

    function init() {
        const main = document.querySelector('main.c-page-main');
        if (!main || main.classList.contains('dr-article-v1')) return;
        const article = main.querySelector('.gm-news-article.aiir-c-news-article');
        if (!article || !article.querySelector('article.gm-group')) return;
        const wrapper = main.querySelector(':scope > .o-wrapper');
        if (!wrapper || !wrapper.contains(article)) return;

        // Build the replacement navigation before hiding native buttons.
        const header = document.createElement('div');
        header.className = 'dr-article-header';
        header.innerHTML =
            '<div class="dr-article-masthead"><div class="dr-article-inner">' +
            '<a class="dr-article-news-title" href="/news/">News</a>' +
            '<p>Local, national and international news from Devote.</p></div></div>' +
            '<div class="dr-article-inner"><nav class="dr-article-nav" aria-label="News categories"></nav></div>';
        const nav = header.querySelector('nav');
        const links = [['Latest',''],['Local','local'],['UK','uk'],['World','world'],['Politics','politics']];
        links.forEach(function (item) {
            const link = document.createElement('a');
            link.href = '/news/' + (item[1] ? item[1] + '/' : '');
            link.textContent = item[0];
            if (item[1] && item[1] === groups[path[1]]) link.setAttribute('aria-current','location');
            nav.appendChild(link);
        });
        main.insertBefore(header,wrapper);
        main.classList.add('dr-article-v1');

        // Move the existing comments node, including its original controller.
        // Never clone the form, recreate fields, or alter submission/consent.
        const comments = article.querySelector('.gm-comments[data-controller~="comments"]');
        const list = article.querySelector('ul.gm-sec');
        if (comments && list && comments.parentElement === list.parentElement) {
            const heading = list.previousElementSibling;
            if (heading && heading.tagName === 'H2' &&
                /^More from\s/i.test(heading.textContent.trim())) {
                heading.before(comments);
                comments.classList.add('dr-article-comments-reordered');
            }
        }
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded',init,{once:true});
    } else {
        init();
    }
})();
