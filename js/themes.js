const themes = [
    { id: 'default', name: 'Pink/Purple', icon: '🎨' },
    { id: 'dark', name: 'Modern Dark', icon: '🌙' },
    { id: 'light', name: 'Light Minimalist', icon: '☀️' },
    { id: 'ocean', name: 'Ocean', icon: '🌊' },
    { id: 'forest', name: 'Forest', icon: '🌲' },
    { id: 'sunset', name: 'Sunset', icon: '🌅' },
    { id: 'nordic', name: 'Nordic', icon: '❄️' },
    { id: 'cyberpunk', name: 'Cyberpunk', icon: '🤖' },
    { id: 'pastel', name: 'Pastel', icon: '🎀' },
    { id: 'monochrome', name: 'Monochrome', icon: '⚫' }
];

const THEME_KEY = 'selectedTheme';

function setTheme(themeId) {
    const theme = themes.find(t => t.id === themeId) || themes[0];
    document.documentElement.dataset.theme = theme.id;
    document.getElementById('theme-toggle').textContent = theme.icon;
    document.querySelectorAll('.theme-option').forEach(option => {
        option.setAttribute('aria-pressed', option.dataset.themeId === theme.id);
    });
}

function initThemeSelector() {
    const { default: defaultTheme, available } = portfolioConfig.themeSettings;
    const availableThemes = themes.filter(theme => available.includes(theme.id));
    const toggle = document.getElementById('theme-toggle');
    const menu = document.getElementById('theme-menu');

    const setMenuOpen = open => {
        menu.hidden = !open;
        toggle.setAttribute('aria-expanded', open);
    };

    availableThemes.forEach(theme => {
        const option = document.createElement('button');
        option.type = 'button';
        option.className = 'theme-option';
        option.dataset.themeId = theme.id;

        const icon = document.createElement('span');
        icon.className = 'theme-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = theme.icon;
        option.append(icon, theme.name);

        option.addEventListener('click', () => {
            setTheme(theme.id);
            localStorage.setItem(THEME_KEY, theme.id);
            setMenuOpen(false);
            toggle.focus();
        });
        menu.append(option);
    });

    toggle.hidden = availableThemes.length < 2;
    toggle.addEventListener('click', () => setMenuOpen(menu.hidden));

    document.addEventListener('click', event => {
        if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenuOpen(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !menu.hidden) {
            setMenuOpen(false);
            toggle.focus();
        }
    });

    const saved = localStorage.getItem(THEME_KEY);
    setTheme(available.includes(saved) ? saved : defaultTheme);
}

initThemeSelector();
