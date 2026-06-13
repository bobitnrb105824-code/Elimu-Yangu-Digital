// translations.js

const translations = {
    // ENGLISH TO SWAHILI DICTIONARY
    swahili: {
        // Navigation
        "Home": "Mwanzo",
        "Programs": "Masomo",
        "About": "Kuhusu",
        "Contact": "Wasiliana",
        "Login": "Ingia",
        "Logout": "Toka",
        
        // Dashboard
        "Welcome": "Karibu",
        "My Profile": "Wasifu Wangu",
        "My Grades": "Nafasi Zangu",
        "Chat with AI": "ongea na AI",
        "Lessons": "Masomo",
        "Quizzes": "Mashule",
        
        // Buttons
        "Submit": "Wasilisha",
        "Save": "Hifadhi",
        "Cancel": "Ghairi",
        "Next": "Inayofuata",
        "Previous": "Iliyotangulia",
        "Start Quiz": "Anza Jaribio",
        "View Video": "Anza Video",
        
        // Messages
        "Loading": "Inapakia...",
        "Error": "Hitilafu",
        "Success": "Imefanikiwa",
        "No Data": "Hakuna Data",
        
        // Programs
        "STEM & Coding": "Sayansi na Komputa",
        "Literacy": "Kusoma na Kuandika",
        "Vocational": "Ufundishaji wa Kazi",
        "Re-entry Support": "Msaada wa Kurudi"
    },
    
    // SWAHILI TO ENGLISH
    english: {
        "Mwanzo": "Home",
        "Masomo": "Programs",
        "Kuhusu": "About",
        "Wasiliana": "Contact",
        "Ingia": "Login",
        "Toka": "Logout",
        "Karibu": "Welcome",
        "Wasifu Wangu": "My Profile",
        "Nafasi Zangu": "My Grades",
        "ongea na AI": "Chat with AI",
        "Sayansi na Komputa": "STEM & Coding",
        "Kusoma na Kuandika": "Literacy",
        "Ufundishaji wa Kazi": "Vocational"
    }
};

// Language Switcher Function
function setLanguage(lang) {
    localStorage.setItem('npk_lang', lang);
    applyTranslations();
}

function applyTranslations() {
    const lang = localStorage.getItem('npk_lang') || 'en';
    
    // Find all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if(translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

// Auto-run on page load
document.addEventListener('DOMContentLoaded', applyTranslations);