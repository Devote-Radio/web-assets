(function () {

    /* Restrict changes to Playlist Search */

    if (window.location.pathname.replace(/\/+$/, '') !== '/radio/played') {
        return;
    }

    document.documentElement.classList.add('dr-playlist-page');

    function updatePlaylistSearch() {

        const page = document.querySelector(
            '.s-page:has(> form > select[name="date"]):has(> form > select[name="hour"])'
        );

        if (!page) {
            return;
        }

        const form = page.querySelector('form');

        if (!form || form.dataset.drStyled) {
            return;
        }

        form.dataset.drStyled = 'true';

        /* 01 - Search panel introduction */

        const intro = page.querySelector(':scope > p');

        if (intro) {

            const panel = document.createElement('div');
            panel.className = 'dr-playlist-intro';

            const heading = document.createElement('h2');
            heading.textContent = 'Heard something you loved?';

            const description = document.createElement('p');
            description.textContent =
                "Find the songs you've heard on Devote Radio over the last seven days.";

            panel.appendChild(heading);
            panel.appendChild(description);

            intro.replaceWith(panel);

        }

        /* 02 - Create accessible dropdown labels */

        function labelField(name, labelText) {

            const select = form.querySelector(
                'select[name="' + name + '"]'
            );

            if (!select) {
                return;
            }

            const label = document.createElement('label');
            label.className = 'dr-playlist-field';

            const text = document.createElement('span');
            text.className = 'dr-playlist-field-label';
            text.textContent = labelText;

            form.insertBefore(label, select);

            label.appendChild(text);
            label.appendChild(select);

        }

        labelField('date', 'Select date');
        labelField('hour', 'Time');

        /* 03 - Remove the native "at" text */

        Array.from(form.childNodes).forEach(function (node) {

            if (node.nodeType === 3 && node.textContent.trim() === 'at') {
                node.remove();
            }

        });

        /* 04 - Rename search button */

        const button = form.querySelector('button[type="submit"]');

        if (button) {
            button.textContent = 'Search';
        }

        /* 05 - Format results heading */

        const results = page.querySelector(':scope > h2');

        if (results) {

            const original = results.textContent
                .trim()
                .replace(/\s+/g, ' ');

            const match = original.match(
                /^What we played on (.+?) at (\d{2}:\d{2})(?:\s*\((.*)\))?$/
            );

            if (match) {

                results.textContent = match[1];

                const details = document.createElement('span');
                details.className = 'dr-playlist-result-details';

                details.textContent = match[2] +
                    (match[3] ? ' – ' + match[3] : '');

                results.appendChild(details);

            }

        }

        /* 06 - Display most recently played tracks first */

        const playlist = page.querySelector(':scope > .gm-sec');

        if (playlist && !playlist.dataset.drReversed) {

            const tracks = Array.from(playlist.children)
                .filter(function (track) {
                    return track.matches('li');
                });

            tracks.reverse().forEach(function (track) {
                playlist.appendChild(track);
            });

            playlist.dataset.drReversed = 'true';

        }

    }

    /* Initialise playlist enhancements */

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            updatePlaylistSearch
        );

    } else {

        updatePlaylistSearch();

    }

})();
