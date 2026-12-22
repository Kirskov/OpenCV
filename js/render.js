// Fills the page from portfolioConfig (js/config.js) and handles the language.

const LANGUAGE_KEY = 'portfolio-language';

// Escapes text for use in HTML content and in quoted attributes
function escapeHTML(value) {
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(value).replace(/[&<>"']/g, char => entities[char]);
}

function isRealLink(url) {
    return Boolean(url) && url !== '#';
}

// Returns the element, or an empty string when there is no value
function optional(tag, className, value) {
    if (!value) return '';
    return `<${tag}${className ? ` class="${className}"` : ''}>${escapeHTML(value)}</${tag}>`;
}

function bulletList(className, items) {
    if (!items?.length) return '';
    return `<ul class="${className}">${items.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`;
}

// Interface text in the given language, falling back to English
function translate(lang, key) {
    return translations[lang]?.[key] ?? translations.en[key] ?? '';
}

function renderPersonalInfo(content) {
    const { name, title, about } = content.personal;
    if (name) {
        document.getElementById('name').textContent = name;
        document.getElementById('footer-name').textContent = name;
        document.title = title ? `${name} – ${title}` : name;
    }
    if (title) document.getElementById('title').textContent = title;
    if (about) document.getElementById('about-text').textContent = about;
}

function renderProfilePic() {
    document.querySelector('.profile-pic-container').hidden = !portfolioConfig.showProfilePic;
    if (portfolioConfig.showProfilePic) {
        document.getElementById('profile-pic').src = portfolioConfig.profilePic || 'images/profile-placeholder.jpg';
    }
}

function renderSocialLinks(content) {
    ['linkedin', 'github', 'twitter', 'email'].forEach(platform => {
        const link = document.getElementById(platform);
        const url = content.social?.[platform];
        link.hidden = !isRealLink(url);
        if (isRealLink(url)) link.href = url;
    });
}

function renderEducation(content, lang) {
    return (content.education || []).map(item => `
        <div class="education-item" role="listitem">
            ${optional('h3', '', item.institution)}
            ${optional('p', 'degree', item.degree)}
            ${item.mention ? `<p class="mention">${escapeHTML(translate(lang, 'education_mention'))} : ${escapeHTML(item.mention)}</p>` : ''}
            ${optional('p', 'date', item.period)}
            ${bulletList('education-details', item.details)}
        </div>`);
}

function renderSkills(content) {
    return Object.entries(content.skills || {})
        .filter(([, skills]) => skills?.length)
        .map(([category, skills]) => `
        <div class="skill-category" role="listitem">
            ${optional('h3', '', category)}
            ${bulletList('skills-list', skills)}
        </div>`);
}

function renderProjects(content, lang) {
    const button = (url, key) => isRealLink(url)
        ? `<a href="${escapeHTML(url)}" class="btn" target="_blank" rel="noopener noreferrer">${escapeHTML(translate(lang, key))}</a>`
        : '';

    return (content.projects || [])
        .filter(project => project.title || project.description)
        .map(project => `
        <div class="project-card" role="listitem">
            <div class="project-img">
                <img src="${escapeHTML(isRealLink(project.image) ? project.image : 'images/project-image.jpg')}" alt="" loading="lazy">
            </div>
            <div class="project-info">
                ${optional('h3', '', project.title)}
                ${optional('p', '', project.description)}
                <div class="project-links">
                    ${button(project.demoLink, 'projects_demo')}
                    ${button(project.sourceLink, 'projects_source')}
                </div>
            </div>
        </div>`);
}

function renderExperience(content) {
    return (content.experience || [])
        .filter(item => item.title || item.company)
        .map(item => `
        <div class="experience-item" role="listitem">
            ${optional('h3', '', item.company)}
            ${optional('p', 'position', item.title)}
            ${optional('p', 'date', item.period)}
            ${bulletList('experience-details', item.details)}
        </div>`);
}

function renderInterests(content) {
    return (content.interests || [])
        .filter(interest => interest.title && interest.items?.length)
        .map(interest => `
        <div class="interest-category" role="listitem">
            ${optional('h3', '', interest.title)}
            ${bulletList('interests-list', interest.items)}
        </div>`);
}

function renderContact(content) {
    const icons = { email: 'fa-envelope', phone: 'fa-phone', location: 'fa-map-marker-alt' };
    return Object.entries(icons)
        .filter(([field]) => content.contact?.[field])
        .map(([field, icon]) => `
        <div class="contact-item" role="listitem">
            <i class="fas ${icon}" aria-hidden="true"></i>
            <p>${escapeHTML(content.contact[field])}</p>
        </div>`);
}

function renderContent(lang) {
    const content = portfolioConfig.content[lang];
    renderPersonalInfo(content);
    renderProfilePic();
    renderSocialLinks(content);

    const lists = {
        'education-list': renderEducation,
        'skills-list': renderSkills,
        'projects-list': renderProjects,
        'experience-list': renderExperience,
        'interests-list': renderInterests,
        'contact-info': renderContact
    };
    Object.entries(lists).forEach(([id, render]) => {
        document.getElementById(id).innerHTML = render(content, lang).join('');
    });
}

function renderInterface(lang) {
    document.querySelectorAll('[data-translate]').forEach(element => {
        element.textContent = translate(lang, element.dataset.translate);
    });
    document.querySelectorAll('[data-translate-label]').forEach(element => {
        element.setAttribute('aria-label', translate(lang, element.dataset.translateLabel));
    });
    document.querySelectorAll('[data-tooltip]').forEach(element => {
        element.dataset.tooltipText = translate(lang, element.dataset.tooltip);
    });
}

function setLanguage(lang) {
    document.documentElement.lang = lang;
    renderInterface(lang);
    renderContent(lang);
}

function initLanguage() {
    const { primary, translations: others } = portfolioConfig.languageSettings;
    const languages = [primary, ...others].filter(lang => {
        if (portfolioConfig.content[lang]) return true;
        console.error(`js/config.js: no content for language "${lang}"`);
        return false;
    });
    if (!languages.length) return;

    const saved = localStorage.getItem(LANGUAGE_KEY);
    const current = languages.includes(saved) ? saved : languages[0];

    const selector = document.getElementById('language-selector');
    selector.replaceChildren(...languages.map(lang => new Option(translations[lang]?.language_name || lang, lang)));
    selector.value = current;
    selector.hidden = languages.length < 2;
    selector.addEventListener('change', () => {
        localStorage.setItem(LANGUAGE_KEY, selector.value);
        setLanguage(selector.value);
        document.getElementById('announcer').textContent = translate(selector.value, 'language_changed');
    });

    setLanguage(current);
}

initLanguage();
document.getElementById('current-year').textContent = new Date().getFullYear();
