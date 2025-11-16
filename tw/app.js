
const queryString = window.location.search;

const urlParams = new URLSearchParams(queryString);
const lang = urlParams.get('lang');
let intro = '';
if (lang === 'tw') {
    intro = 'tw';
} else if (lang === 'th') {
    intro = 'th';

} else if (lang === 'kr') {
    intro = 'kr';

} else if (lang === 'en') {
    intro = 'en';

} else if (lang === null) {
    intro = localStorage.getItem('lang');
} else {
    intro = 'tw'
}
if (lang !== null) {
    localStorage.setItem('lang', intro);

}


window.addEventListener('DOMContentLoaded', (event) => {
    loadLanguage()
        .then(() => {
            init();
        });
});

async function init() {
    loadContent()
        .then(data => {
            // console.log('json data', data);
            appendUI(data);
        });
    // loadLetsTravel()
    //     .then(data => {
    //         appendLetsTravel(data);
    //     })
    let travel = new Travel;
    travel.initLayout1();

    let ticket = new Ticket;
    ticket.initTicket();

    let menu = new Menu;
    menu.init();

    let related = new RelateSite;
    related.init();
    
}



async function loadContent() {

    let lang = localStorage.getItem('lang');

    let content = localStorage.getItem(`top_${lang}`);
    let data;
    if (content === null) {
        const response = await fetch(`/lang/${lang}/top.json`);
        data = await response.json();
        localStorage.setItem(`top_${localStorage.getItem('lang')}`, JSON.stringify(data));
        console.log('load from api');


    } else {
        data = JSON.parse(content);
        console.log('load from storage');
    }


    return data;
}





function appendUI(data) {
    //head
    const head = data.head;
    document.querySelector("head title[name='title']").textContent = head.title;
    document.querySelector("head meta[id='description']").setAttribute('content', head.description);




    //silder
    const silder = data.silder;
    document.querySelector("div[name='main-silder'] p[name='content']").innerHTML = silder.content;

    //section01
    const section01 = data.section01;
    document.querySelector('#section01 h2[name="title"]').innerHTML = section01.title;
    document.querySelector('#section01 p[name="content"]').innerHTML = section01.content;

    //section8
    const section8 = data.section8;
    setFetaure(section8, 'section8');

    //section7
    const section7 = data.section7;
    setFetaure(section7, 'section7');


    //section9
    const section9 = data.section9;
    setSection9(section9.silde1, 'silde1');
    setSection9(section9.silde2, 'silde2');

    //section10


    //section06
    const section06 = data.section06;
    document.querySelector('#section06 h3[name="title"]').innerHTML = section06.h3;
    // document.querySelector('#section06 img').alt = section06.h3.alt;
    document.querySelector('#section06 p[name="lead"]').innerHTML = section06.lead;
    document.querySelector('#section06 p[name="txt01"]').innerHTML = section06.txt01;
    document.querySelector('#section06 p[name="note"]').innerHTML = section06.note;

    const block01 = section06.block01;

    document.querySelector('#section06 p[name="txt02"]').innerHTML = block01.txt02;
    document.querySelector('#section06 p[name="note02"]').innerHTML = block01.note02;
    document.querySelector('#section06 a[name="stepin"]').innerHTML = block01.stepin;

    const block02 = section06.block02;
    document.querySelector('#section06 div[name="block02"] h4').innerHTML = block02.h4;


    document.querySelector('#section06 dd[name="answer-question"]').innerHTML = block02.answer_question;
    document.querySelector('#section06 dd[name="share"]').innerHTML = block02.share;

    document.querySelector('#section06 h5[name="condition"]').innerHTML = block02.condition;
    document.querySelector('#section06 ul[name="condition-content"]').innerHTML = block02.condition_content;
    document.querySelector('#section06 h5[name="rule"]').innerHTML = block02.rule;
    document.querySelector('#section06 ul[name="rule-content"]').innerHTML = block02.rule_content;


    const footer = data.footer;
    document.querySelector('footer div[name="related-site"]').textContent = footer.related_site;





}



function setFetaure(data, id) {
    let list = Object.entries(data);
    // console.log(list);
    for (let [key, value] of list) {
        document.querySelector("#" + id + " div[name='" + key + "']").innerHTML = value;
    }
}

function setSection9(data, id) {
    for (let [key, value] of Object.entries(data)) {
        document.querySelector("#section9 div[name='" + id + "'] div[name='" + key + "']").innerHTML = value;
    }
}
