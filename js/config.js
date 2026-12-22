// Your CV content. This is the only file you need to edit to make the portfolio yours.
const portfolioConfig = {
    languageSettings: {
        primary: 'en',  // Primary language of the CV
        translations: ['fr']  // Additional languages available
    },
    themeSettings: {
        default: 'default',  // Default theme to use
        available: ['default', 'dark', 'light', 'ocean', 'forest', 'sunset', 'nordic', 'cyberpunk', 'pastel', 'monochrome']
    },
    showProfilePic: true,  // Whether to show the profile picture
    profilePic: "images/profile-placeholder.jpg",  // Profile picture path
    content: {
        en: {
            personal: {
                name: "Your Name",
                title: "Your Professional Title",
                about: "👋 Welcome to my portfolio! Here you'll find information about my professional journey, skills, and projects. Feel free to explore the different sections using the navigation menu above. You can also switch languages using the dropdown in the top-right corner, and change the site's theme using the paint brush icon at the bottom-right. Don't hesitate to contact me through any of the social links above!",
                email: "your.email@example.com",
                phone: "Your Phone Number",
                location: "Your Location",
                additionalInfo: "Any additional information (e.g., Driver's License)"
            },
            social: {
                linkedin: '#',
                github: '#',
                twitter: '#',
                email: 'mailto:your.email@example.com'
            },
            contact: {
                email: 'your.email@example.com',
                phone: 'Your Phone Number',
                location: 'Your Location'
            },
           education: [
                {
                    period: "YYYY-YYYY",
                    degree: "Degree Name",
                    institution: "Institution Name",
                    mention: "Honors/Mention (if any)",
                    details: [
                        "Key achievement or subject 1",
                        "Key achievement or subject 2"
                    ]
                }
            ],
            skills: {
                "Category 1": [
                    "Skill 1",
                    "Skill 2"
                ],
                "Category 2": [
                    "Skill 1",
                    "Skill 2"
                ]
            },
            projects: [
                {
                    title: "Project Title",
                    description: "Project Description",
                    image: "images/project-image.jpg",
                    demoLink: "#",
                    sourceLink: "#"
                }
            ],
            experience: [
                {
                    period: "MM/YYYY",
                    title: "Job Title",
                    company: "Company Name",
                    details: [
                        "Key responsibility or achievement 1",
                        "Key responsibility or achievement 2"
                    ]
                }
            ],
            interests: [
                {
                    title: "Sports",
                    items: ["Basketball", "Football", "Swimming"]
                },
                {
                    title: "Travel",
                    items: ["Italy", "Spain", "France", "USA", "Japan"]
                },
                {
                    title: "Hobbies",
                    items: ["Reading", "Photography", "Cooking", "Music"]
                }
            ]
        },
        fr: {
            personal: {
                name: "Votre Nom",
                title: "Votre Titre Professionnel",
                about: "👋 Bienvenue sur mon portfolio ! Vous y trouverez des informations sur mon parcours professionnel, mes compétences et mes projets. N'hésitez pas à explorer les différentes sections en utilisant le menu de navigation ci-dessus. Vous pouvez également changer de langue en utilisant le menu déroulant en haut à droite, et modifier le thème du site avec l'icône du pinceau en bas à droite. N'hésitez pas à me contacter via les liens sociaux ci-dessus !",
                email: "votre.email@example.com",
                phone: "Votre Numéro de Téléphone",
                location: "Votre Localisation",
                additionalInfo: "Informations supplémentaires (ex: Permis de conduire)"
            },
            social: {
                linkedin: '#',
                github: '#',
                twitter: '#',
                email: 'mailto:votre.email@example.com'
            },
            contact: {
                email: 'votre.email@example.com',
                phone: 'Votre Numéro de Téléphone',
                location: 'Votre Localisation'
            },
            education: [
                {
                    period: "YYYY-YYYY",
                    degree: "Nom du Diplôme",
                    institution: "Nom de l'Institution",
                    mention: "Mention (si applicable)",
                    details: [
                        "Réalisation ou matière clé 1",
                        "Réalisation ou matière clé 2"
                    ]
                }
            ],
            skills: {
                "Catégorie 1": [
                    "Compétence 1",
                    "Compétence 2"
                ],
                "Catégorie 2": [
                    "Compétence 1",
                    "Compétence 2"
                ]
            },
            projects: [
                {
                    title: "Titre du Projet",
                    description: "Description du Projet",
                    image: "images/project-image.jpg",
                    demoLink: "#",
                    sourceLink: "#"
                }
            ],
            experience: [
                {
                    period: "MM/YYYY",
                    title: "Titre du Poste",
                    company: "Nom de l'Entreprise",
                    details: [
                        "Responsabilité ou réalisation clé 1",
                        "Responsabilité ou réalisation clé 2"
                    ]
                }
            ],
            interests: [
                {
                    title: "Sports",
                    items: ["Basketball", "Football", "Natation"]
                },
                {
                    title: "Voyages",
                    items: ["Italie", "Espagne", "France", "États-Unis", "Japon"]
                },
                {
                    title: "Loisirs",
                    items: ["Lecture", "Photographie", "Cuisine", "Musique"]
                }
            ]
        }
    }
};
