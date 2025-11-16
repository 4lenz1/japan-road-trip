

window.addEventListener('DOMContentLoaded', (event) => {

    loadLanguage()
        .then(() => {
            init();
        });
});


function init() {
    loadContent()
        .then(data => {
            // console.log('json data', data);
            appendUI(data);
        });
    let ticket = new Ticket;
    ticket.initTicket();

    let menu = new Menu;
    menu.init();
}


async function loadContent() {

    let lang = localStorage.getItem('lang');

    let content = localStorage.getItem(`rentcar_${lang}`);
    let data;
    if (content === null) {
        const response = await fetch(`/lang/${lang}/rentcar.json`);
        data = await response.json();
        localStorage.setItem(`rentcar_${localStorage.getItem('lang')}`, JSON.stringify(data));
        console.log('rentcar from api');


    } else {
        data = JSON.parse(content);
        console.log('rentcar from storage');
    }
    return data;
}


async function appendUI(data) {
    // append area 01 
    appendHead(data.head);

    append_lentalcars_01(data.lentalcars_01);
    append_lentalcars_02(data.lentalcars_02);
    append_lentalcars_03(data.lentalcars_03);
    append_lentalcars_04(data.lentalcars_04);
    append_lentalcars_05(data.lentalcars_05);
    append_lentalcars_06(data.lentalcars_06);
    append_section05(data.section05);




}

async function append_lentalcars_01(data) {
    let section = document.querySelector('#lentalcars_01');
    section.querySelector('.title').innerHTML = data.title;
    section.querySelector('.text').innerHTML = data.text;
}
async function append_lentalcars_02(data) {
    let section = document.querySelector('#lentalcars_02');
    section.querySelector('li[name="howto"] span').innerHTML = data.howto;
    section.querySelector('li[name="toknow"] span').innerHTML = data.toknow;
    section.querySelector('li[name="cep"] span').innerHTML = data.cep;
    section.querySelector('.area span').innerHTML = data.area;


    section.querySelector('span[name="prepare"]').innerHTML = data.prepare;
    section.querySelector('li[name="passport"]').innerHTML = data.passport;
    section.querySelector('li[name="liscence"]').innerHTML = data.liscence;
    section.querySelector('li[name="credit"]').innerHTML = data.credit;
    section.querySelector('div[name="note"]').innerHTML = data.note;
    section.querySelector('a[name="c-list"]').innerHTML = data.c_list;
}

async function append_lentalcars_03(data) {
    let section = document.querySelector('#lentalcars_03');
    let content = section.querySelectorAll('[name="option"]');
    content.forEach(x => {
        x.innerHTML = data.option;
    })

}

async function append_lentalcars_04(data) {
    let section = document.querySelector('#lentalcars_04');
    section.querySelector('.title.animate.pc').textContent = data.title;

    let li = '';
    data.list.forEach(x => {
        li += `
        <li>
			<div class="bnr"><a href="${x.link}" target="_blank"><img
				src="${x.img}" alt="" class="" /></a></div>
				<div class="bnr_link"><a href="${x.link}" target="_blank">${x.name}</a>
				</div></li>
        `;
    });
    section.querySelector('ul[name="rent-list"]').innerHTML = li;
}



async function append_lentalcars_05(data) {
    let section = document.querySelector('#lentalcars_05');
    section.querySelector('span[name="take"]').innerHTML = data.take;
    section.querySelector('div[name="take-long"]').innerHTML = data.take_long;

}
async function append_lentalcars_06(data) {
    let section = document.querySelector('#lentalcars_06');

    section.querySelector('.title').textContent = data.title;
    section.querySelector('div[name="note"]').innerHTML = data.note;

    let li = '';
    data.note_list.forEach(x => {
        li += `	<li>
        <div class="image"><img src="${x.img}" width="" height=""
                alt="" class="" /></div><div class="text">${x.content}</div></li>`
    });

    section.querySelector('ul').innerHTML = li;
}


async function append_section05(data) {
    let section = document.querySelector('#section05');
    document.querySelector('.inner.pc a').href = data.link;


    section.querySelector('.pc p[name="title"]').innerHTML = data.title;
    section.querySelector('.pc p[name="content"]').innerHTML = data.content;

    section.querySelector('.sp p[name="title"]').innerHTML = data.title;
    section.querySelector('.sp p[name="content"]').innerHTML = data.content;
}
