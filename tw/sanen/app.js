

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


    let travel = new Travel;
    travel.initLayout2();
    // init ticket 
    let ticket = new Ticket;
    ticket.initTicket();

    let menu = new Menu;
    menu.init();
}



async function loadContent() {
    let lang = localStorage.getItem('lang');

    let content = localStorage.getItem(`sanen_${lang}`);
    let data;
    if (content === null) {
        const response = await fetch(`/lang/${lang}/sanen.json`);
        data = await response.json();
        localStorage.setItem(`sanen_${lang}`, JSON.stringify(data));
        console.log('sanen from api');

    } else {
        data = JSON.parse(content);
        console.log('sanen from storage');
    }
    return data;
}


function appendUI(data) {
    // append area 01 
    let area01_01 = data.area01_01;
    document.querySelector('#area01_01 p[name="title"]').innerHTML = area01_01.title;
    document.querySelector('#area01_01 p[name="area"]').innerHTML = area01_01.area;
    document.querySelector('#area01_01 p[name="content"]').innerHTML = area01_01.content;


    // append tab

    // let area01_02 = data.area01_02;

    let spot = new Spot;
    spot.init(false, data.area01_02);


    //append section 3
    // createDrive(data.area01_03);
    let drive = new Drive;
    drive.init(data.area01_03);
}