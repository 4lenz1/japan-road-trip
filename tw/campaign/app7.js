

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

    let content = localStorage.getItem(`act7_${lang}`);
    let data;
    if (content === null) {
        const response = await fetch(`/lang/${lang}/act7.json`);
        data = await response.json();
        localStorage.setItem(`act7_${localStorage.getItem('lang')}`, JSON.stringify(data));
        console.log('act7 from api');


    } else {
        data = JSON.parse(content);
        console.log('act7 from storage');
    }
    return data;
}


async function appendUI(data) {
    // append head
    document.querySelector('title').textContent = data.head.title;
    document.querySelector('meta[name="description"]').textContent = data.head.content;

    // appendQuestion(data.question_list);

    appendSilder(data.silder, data.slogan);
    appendTab(data.tab, data.slogan);


    document.querySelector('#contents h1').textContent = data.box.recommand;
    document.querySelector('#contents p.tex-center').textContent = data.box.content;
    document.querySelector('#contents .wrap_link a').textContent = data.box.share;

}


async function appendSilder(data, slogan) {
    let silder = document.querySelector('.animate.section2');
    silder.querySelector('h2').textContent = slogan.h2;
    silder.querySelector('h3').textContent = slogan.h3;
    let silder_html = '';
    data.list.forEach(x => {

        silder_html += `
        <div class="swiper-slide">
                                <div class="d-flex tourismitems">
                                    <div class="item shot-item">
                                        <a href=${x.link}" data-lity="data-lity">
                                            <img src="${x.img}" width="" height="" alt="" class="objectfit"></a>
                                    </div>
                                    <div class="item d-flex flex-column zydfj">
                                        <a class="item_top box" href="../chudo/index.html">
                                            <div class="jd_tag">${x.tag}</div>
                                            <div class="jd_title">${x.title}</div>
                                            <div class="item_p">${x.content}</div>
                                            <div class="jd_btn">${data.btn}</div>
                                        </a>
                                    </div>
                                </div>
                            </div>`
    });

    silder.querySelector('.swiper-wrapper').innerHTML = silder_html;
    var swiper = new Swiper('.jd_box .swiper-container', {
        navigation: {
            nextEl: '.jd_box .swiper-button-next',
            prevEl: '.jd_box .swiper-button-prev',
        },
    });
}

async function appendTab(data, slogan) {
    let section = document.querySelector('#section2');
    section.querySelector('h2').textContent = slogan.h2;
    section.querySelector('h3').textContent = slogan.h3;

    let tab_list = '';
    data.list.forEach(x => {
        tab_list += `
        <div class="jdkk_item">
        <div class="jdkk_img">
            <img src="${x.img}" class="object_cover">
        </div>
        <div class="jdkk_title">${x.title}</div>
        <div class="jdkk_p">${x.content}</div>
        <div class="jd_btn">${data.btn}</div>
    </div>
        `;
    });
    section.querySelector('.d-flex').innerHTML = tab_list;


}

