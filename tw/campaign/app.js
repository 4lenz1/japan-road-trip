

window.addEventListener('DOMContentLoaded', (event) => {
    loadLanguage()
        .then(() => {
            init();
        })
});


function init() {
    loadContent()
        .then(data => {
            // console.log('json data', data);
            appendUI(data);
        });

 

    let compoment = new ActCompoment;
    compoment.init();

    let menu = new Menu;
    menu.init();
}
async function loadContent() {

    let lang = localStorage.getItem('lang');

    let content = localStorage.getItem(`act1_${lang}`);
    let data;
    if (content === null) {
        const response = await fetch(`/lang/${lang}/act1.json`);
        data = await response.json();
        localStorage.setItem(`act_${localStorage.getItem('lang')}`, JSON.stringify(data));
        console.log('act from api');


    } else {
        data = JSON.parse(content);
        console.log('act from storage');
    }
    return data;
}


function appendUI(data) {
    document.querySelector('meta[name="description"]').content = data.head.content;
    document.querySelector('title').textContent = data.head.title;


    let content = document.querySelector('#contents');

    content.querySelector('.title_wrap h1').innerHTML = data.title;
    content.querySelector('p.tex-center').innerHTML = data.text;
    content.querySelector('.btn.btn-index').textContent = data.button;

}