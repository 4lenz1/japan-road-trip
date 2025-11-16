
function setLanguage(lang) {

    // close menu 
    document.querySelector('.navigation.cusm.visible').classList.remove('visible');
    // change menu icon 
    document.querySelector('.hamburger.active').classList.remove('active');

    if (lang !== loadLanguage()) {
        localStorage.setItem('lang', lang);
        init();
    }
}


async function loadLanguage() {
    let lang = localStorage.getItem('lang');
    if(lang === null){
        // first time 
        localStorage.setItem('lang', 'tw');
    }
}