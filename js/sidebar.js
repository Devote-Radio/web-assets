(function () {

    const path = window.location.pathname.replace(/\/+$/, '');

    const desktop = window.matchMedia('(min-width: 1200px)');

    /* 01 - Page-specific visibility rules */

    const pageRules = {

        /* Contact the Studio */

        '/radio/studio': [
            'upper-ad',
            'up-next'
        ],

        /* Radio Schedule */

        '/radio': [
            'upper-ad',
            'recruitment'
        ],

        /* Playlist Search */

        '/radio/played': [
            'upper-ad',
            'up-next',
            'recruitment'
        ],

        /* How to Listen */

        '/radio/how-to-listen': [
            'up-next'
        ]

    };

    /* 02 - Determine current page */

    let blocks = pageRules[path] || [];

    /* Include individual dated Schedule pages */

    if (/^\/radio\/\d{4}\/\d{2}\/\d{2}$/.test(path)) {

        blocks = pageRules['/radio'];

    }

    /* 03 - Apply page visibility rules */

    document.documentElement.setAttribute(
        'data-dr-secondary',
        blocks.join(' ')
    );

    /* 04 - Initialise Upper Sidebar advertising */

    function initialiseSidebarAdvert() {

        if (!desktop.matches) return;

        if (!blocks.includes('upper-ad')) return;

        const advert = document.querySelector(
            '.c-sidebar .dr-secondary-upper-ad'
        );

        if (!advert || advert.dataset.drLoaded) return;

        const template = advert.querySelector('template');

        if (!template) return;

        if (advert.getBoundingClientRect().width <= 0) return;

        advert.appendChild(
            template.content.cloneNode(true)
        );

        advert.dataset.drLoaded = 'true';

        (window.adsbygoogle =
            window.adsbygoogle || []).push({});

    }

    /* 05 - Initialise after page content loads */

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initialiseSidebarAdvert
        );

    } else {

        initialiseSidebarAdvert();

    }

    /* Handle changes to desktop screen width */

    desktop.addEventListener(
        'change',
        initialiseSidebarAdvert
    );

})();
