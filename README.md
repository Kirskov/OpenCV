# OpenCV

A modern, responsive, and accessible portfolio website built with HTML, CSS, and JavaScript.

🔗 [Live Demo](https://open-cv-nine.vercel.app/)

## Features

- 🌐 Dynamic multi-language support with user-configurable languages
- 🎨 Multiple theme options with an intuitive theme picker
- 📱 Fully responsive design with improved mobile navigation
- ♿ Comprehensive accessibility features
- 🔄 Dynamic content loading
- 🌙 Theme system with 10 beautiful themes
- 🔍 SEO-friendly
- 🖨️ Print stylesheet: print the page to get a clean PDF of your CV
- 📴 Works offline after the first visit
- 📊 Sections for:
  - About Me
  - Education
  - Skills
  - Projects
  - Experience
  - Interests
  - Contact

## Mobile Features

- 📱 Sliding menu for better mobile navigation
- 🔄 Smooth transitions and animations
- 👆 Touch-friendly interface
- 🎯 Easy-to-tap buttons and links
- 📐 Optimized spacing for mobile screens
- 🎨 Theme picker optimized for mobile

## Getting Started

1. Clone the repository
2. Open `index.html` in your browser
3. Customize the content by modifying:
   - `js/config.js` for your personal information
   - `js/translations.js` for language translations
   - `css/styles.css` for styling customization
   - `css/themes.css` for theme customization

## Docker

```bash
docker compose -f docker/docker-compose.yml up -d --build
```

The site is served on port 80. Run the same command again after changing the content.

## Tests

The tests run on every pull request. To run them on your machine (Node.js required):

```bash
cd tests
npm ci
npx playwright install chromium
npm test
```

On Debian or Ubuntu, add `--with-deps` to the `install` command to get the system libraries. To test the Docker image instead of the source files, start it and run `BASE_URL=http://localhost npm test`.

## Language Support

Languages are declared in `js/config.js`:

- `primary` is the language shown on the first visit
- `translations` lists the other languages offered in the language picker (hidden when the list is empty)
- the visitor's choice is remembered on their device

See [Adding Languages](#adding-languages) for the steps.

## Themes

Available themes:
- Default (Pink/Purple)
- Modern Dark
- Light Minimalist
- Ocean
- Forest
- Sunset
- Nordic
- Cyberpunk
- Pastel
- Monochrome

Each theme includes:
- Consistent color scheme
- Mobile-optimized styles
- Text contrast of at least 4.5:1 (WCAG AA)
- Smooth transitions

## Mobile Navigation

The mobile navigation system features:
- Hamburger menu for space efficiency
- Sliding drawer navigation
- Touch-friendly tap targets
- Smooth animations
- Overlay background
- Easy section access
- Proper spacing and contrast

## Detailed Configuration Guide

### Configuration Structure

The configuration in `config.js` follows this structure:

```javascript
{
    "languageSettings": {
        "primary": "en",          // Your primary language code
        "translations": ["fr"]    // Additional language codes for translations
    },
    "themeSettings": {
        "default": "default",     // Default theme to use
        "available": ["default", "dark", "light", "ocean", "forest"]
    },
    "showProfilePic": true,      // Whether to show the profile picture
    "profilePic": "images/profile-placeholder.jpg",  // Profile picture path
    "content": {
        "en": {  // Primary language content
            "personal": {
                "name": "Your Name",
                "title": "Your Title",
                "about": "About text",
                "email": "email@example.com",
                "phone": "Phone number",
                "location": "Location",
                "additionalInfo": "Additional information"
            },
            "social": {
                "linkedin": "LinkedIn URL",
                "github": "GitHub URL",
                "twitter": "Twitter URL",
                "email": "mailto:your@email.com"
            },
            "contact": {
                "email": "email@example.com",
                "phone": "Phone number",
                "location": "Location"
            },
            "education": [
                {
                    "period": "YYYY-YYYY",
                    "degree": "Degree name",
                    "institution": "Institution name",
                    "mention": "Honors/Mention",
                    "details": ["Detail 1", "Detail 2"]
                }
            ],
            "skills": {
                "Category 1": ["Skill 1", "Skill 2"],
                "Category 2": ["Skill 3", "Skill 4"]
            },
            "projects": [
                {
                    "title": "Project name",
                    "description": "Project description",
                    "image": "path/to/project-image.jpg",
                    "demoLink": "Demo URL",
                    "sourceLink": "Source code URL"
                }
            ],
            "experience": [
                {
                    "period": "MM/YYYY",
                    "title": "Position title",
                    "company": "Company name",
                    "details": ["Responsibility 1", "Achievement 2"]
                }
            ],
            "interests": [
                {
                    "title": "Category title",
                    "items": ["Interest 1", "Interest 2", "Interest 3"]
                }
            ]
        },
        "fr": {  // Translation content (same structure as primary language)
            // ... French content with the same structure
        }
    }
}
```

### Adding Languages

To add a new language:
1. Add the language code to `translations` array in `languageSettings`
2. Create a new language object in the `content` object using the language code
3. Fill in all the content following the same structure as the English content
4. Add the interface texts for that language in `js/translations.js` (missing texts fall back to English)

Example for adding Spanish:
```javascript
{
    "languageSettings": {
        "primary": "en",
        "translations": ["fr", "es"]  // Added Spanish
    },
    "content": {
        "en": { ... },
        "fr": { ... },
        "es": {  // Spanish content
            "personal": {
                "name": "Su Nombre",
                "title": "Su Título",
                // ... rest of the Spanish content
            }
        }
    }
}
```

### Profile Picture Configuration

You can configure the profile picture in two ways:

1. **Visibility Control**:
```javascript
{
    "showProfilePic": false,  // Set to false to hide the profile picture
    "profilePic": "images/your-profile-pic.jpg"
}
```

2. **Image Path**:
```javascript
{
    "showProfilePic": true,
    "profilePic": "images/your-profile-pic.jpg"  // Update with your image path
}
```

## Customization

### Adding Your Information

Edit the configuration in `js/config.js`:
- Personal information
- Education history
- Skills
- Projects
- Work experience
- Interests

### Language Support

The portfolio supports multiple languages. Currently implemented:
- English (en)
- French (fr)

To modify translations, edit `