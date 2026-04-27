/* Iris Suite Shared Logic */

document.addEventListener('DOMContentLoaded', () => {
    const themeStorageKey = 'iris-theme';
    const existingIris = window.iris || {};

    const themeIcons = {
        light: `
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3c0 .31-.02.62-.02.93A7.79 7.79 0 0 0 19 11.72c.31 0 .62-.02.93-.02.37 0 .73.03 1.07.09Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
        `,
        dark: `
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"></circle>
                <path d="M12 2.5V4.5M12 19.5V21.5M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M2.5 12H4.5M19.5 12H21.5M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
            </svg>
        `
    };

    const themeLabels = {
        light: 'Switch to dark mode',
        dark: 'Switch to light mode'
    };

    const normalizeTheme = (theme) => theme === 'dark' ? 'dark' : 'light';

    const getTheme = () => normalizeTheme(
        document.documentElement.getAttribute('data-theme') ||
        localStorage.getItem(themeStorageKey) ||
        'light'
    );

    const syncThemeToggleButtons = () => {
        const currentTheme = getTheme();
        const nextThemeLabel = themeLabels[currentTheme];
        const iconMarkup = themeIcons[currentTheme];

        document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
            let iconTarget = button.querySelector('[data-theme-toggle-icon]');

            if (!iconTarget) {
                iconTarget = document.createElement('span');
                iconTarget.className = 'iris-theme-toggle-icon';
                iconTarget.setAttribute('data-theme-toggle-icon', '');
                button.prepend(iconTarget);
            }

            iconTarget.innerHTML = iconMarkup;
            button.dataset.theme = currentTheme;
            button.setAttribute('aria-label', nextThemeLabel);
            button.setAttribute('title', nextThemeLabel);

            const labelTarget = button.querySelector('[data-theme-toggle-label]');
            if (labelTarget) {
                labelTarget.textContent = nextThemeLabel;
            }
        });
    };

    const setTheme = (theme, { persist = true, announce = true } = {}) => {
        const nextTheme = normalizeTheme(theme);

        document.documentElement.setAttribute('data-theme', nextTheme);

        if (persist) {
            localStorage.setItem(themeStorageKey, nextTheme);
        }

        syncThemeToggleButtons();

        if (announce) {
            window.dispatchEvent(new CustomEvent('iris-theme-change', {
                detail: { theme: nextTheme }
            }));
        }

        return nextTheme;
    };

    const initTheme = () => {
        const savedTheme = normalizeTheme(
            localStorage.getItem(themeStorageKey) ||
            document.documentElement.getAttribute('data-theme') ||
            'light'
        );

        return setTheme(savedTheme, { persist: false, announce: true });
    };

    const toggleTheme = () => {
        const nextTheme = getTheme() === 'light' ? 'dark' : 'light';
        return setTheme(nextTheme);
    };

    const registerThemeToggleButtons = () => {
        document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
            if (button.dataset.themeToggleReady === 'true') {
                return;
            }

            button.dataset.themeToggleReady = 'true';
            button.addEventListener('click', toggleTheme);
        });

        syncThemeToggleButtons();
    };

    const ensureThemeToggle = () => {
        if (window.self !== window.top) {
            return;
        }

        if (document.documentElement.hasAttribute('data-disable-theme-toggle')) {
            return;
        }

        if (document.querySelector('[data-theme-toggle]')) {
            return;
        }

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'iris-theme-fab';
        button.setAttribute('data-theme-toggle', '');
        document.body.append(button);
    };

    window.addEventListener('storage', (event) => {
        if (event.key === themeStorageKey && event.newValue) {
            setTheme(event.newValue, { persist: false });
        }
    });

    initTheme();
    ensureThemeToggle();
    registerThemeToggleButtons();

    window.iris = {
        ...existingIris,
        getTheme,
        initTheme,
        setTheme,
        syncThemeToggleButtons,
        toggleTheme,
        openModal: (id) => document.getElementById(id)?.classList.add('visible'),
        closeModal: (id) => document.getElementById(id)?.classList.remove('visible'),
        openPanel: (id) => document.getElementById(id)?.classList.add('active'),
        closePanel: (id) => document.getElementById(id)?.classList.remove('active')
    };
});
