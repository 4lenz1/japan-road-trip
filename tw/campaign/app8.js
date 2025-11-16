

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

    let content = localStorage.getItem(`act8_${lang}`);
    let data;
    if (content === null) {
        const response = await fetch(`/lang/${lang}/ac8.json`);
        data = await response.json();
        localStorage.setItem(`ac8_${localStorage.getItem('lang')}`, JSON.stringify(data));
        console.log('act8 from api');


    } else {
        data = JSON.parse(content);
        console.log('act8 from storage');
    }
    return data;
}


async function appendUI(data) {
    // append head
    document.querySelector('title').textContent = data.head.title;
    document.querySelector('meta[name="description"]').textContent = data.head.content;

    // appendQuestion(data.question_list);

document.querySelector('#contents .container .xl_box.message').innerHTML = `

<div class="title_wrap">
    <h1>${data.content.h1}</h1>
</div>
<form class="form-box" id="addform">
    <div class="form-group">
        <label>${data.content.name}</label>
        <input id="username" name="username" class="form-control" placeholder="" />
    </div>
    <div class="form-group">
        <label>${data.content.gender.text}</label>
        <select name="gender" id="gender" class="form-control custom-select" >
            <option value="">${data.content.gender.option}</option>
            <option  value="男">${data.content.gender.male}</option>
            <option value="女">${data.content.gender.female}</option>
        </select>
    </div>
    <div class="form-group">
        <label>${data.content.email}</label>
        <input class="form-control" name="email" id="email" placeholder="" />
    </div>
    <div class="wrap_link">
        <button type="button" onclick="send_email()" class="btn btn-index">${data.content.finish}</button>
    </div>
</form>

`;
}

