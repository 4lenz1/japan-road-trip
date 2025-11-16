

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
        const response = await fetch(`/lang/${lang}/act2.json`);
        data = await response.json();
        localStorage.setItem(`act2_${localStorage.getItem('lang')}`, JSON.stringify(data));
        console.log('act2 from api');


    } else {
        data = JSON.parse(content);
        console.log('act2 from storage');
    }
    return data;
}


function appendUI(data) {
    // append head
    document.querySelector('title').textContent = data.head.title;
    document.querySelector('meta[name="description"]').textContent = data.head.content;

    appendQuestion(data.question_list);
}


function appendQuestion(data) {

    let question_list = '';
    data.forEach((x, i) => {
        question_list += `
        <div class="swiper-slide">
        <div class="qa_box_list">
            <div class="qa_tag">
                <span class="__q1">${i}</span>
                <span class="__q2">/</span>
                <span class="__q3">${data.length}</span>
            </div>
            <div class="qa_body">
                <div class="qa_title">${x.Title}</div>
                <div class="qa_lists">
                ${appendAnswer(x.Answer)}
                </div>
            </div>
        </div>
    </div>`
    });

    document.querySelector('#contents div.swiper-wrapper').innerHTML = question_list;


    //initial swipper
    answerswiper = new Swiper('.qa .swiper-container', {
        allowTouchMove: false, //是否允許翻頁
        allowSlidePrev: false, //是否允許上一頁
        on: {
            slideChangeTransitionEnd: function () {
            },
        },
    });
}



function appendAnswer(data) {
    let ans = '';
    data.forEach(x => {
        ans += `
        <div class="qa_list">
			<span>
				<em>${x.O}</em>${x.Text}
			</span>
		</div>
        `;
    });
    return ans;
}
