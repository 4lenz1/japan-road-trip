let head = {
    description: document.querySelector('head meta[name="description"]').content,
    title: document.querySelector('head title').textContent

}
let s1 = document.querySelector('#lentalcars_01');
let lentalcars_01 = {
    title: s1.querySelector('.title').textContent,
    text: s1.querySelector('.text').innerHTML
}

let s2 = document.querySelector('#lentalcars_02');

let lentalcars_02 = {
    area: s2.querySelector('.area span').textContent,
    howto: s2.querySelectorAll('.link_box li span')[0].textContent,
    toknow: s2.querySelectorAll('.link_box li span')[1].textContent,
    cep: s2.querySelectorAll('.link_box li span')[2].textContent,

    prepare: s2.querySelector('.left .step span').innerHTML,
    passport: s2.querySelectorAll('.list li')[0].textContent,
    liscence: s2.querySelectorAll('.list li')[1].textContent,
    credit: s2.querySelectorAll('.list li')[2].textContent,
    note: s2.querySelector('.left .text').textContent,
    c_list: s2.querySelector('.left a').textContent
}


let s3 = document.querySelector('#lentalcars_03');

let lentalcars_03 = {
    option: s3.querySelector('.inner span').innerHTML
}

let s4 = document.querySelector('#lentalcars_04');
let list = s4.querySelectorAll('li');
let li = [];
list.forEach(x => {
    li.push({
        link: x.querySelector('.bnr a').href,
        img: x.querySelector('img').src.replace('http://127.0.0.1:5500', '../..'),
        name: x.querySelector('.bnr_link').textContent
    });
});

let lentalcars_04 = {
    title: s4.querySelector('.title.animate.pc').textContent,
    list: li

}



let s5 = document.querySelector('#lentalcars_05');

let lentalcars_05 = {
    take: s5.querySelector('.step span').textContent,
    take_long: s5.querySelector('.left .text').innerHTML
}


let s6 = document.querySelector('#lentalcars_06');


let aa = s6.querySelectorAll('li');
let lii = [];

aa.forEach(x => {
    lii.push({
        img: x.querySelector('img').src.replace('http://127.0.0.1:5500', '../..'),
        content: x.querySelector('.text').innerHTML
    })
});


let lentalcars_06 = {
    title: s6.querySelector('.title').textContent,
    note: s6.querySelector('.text').innerHTML,
    note_list: lii

}


let se5 = document.querySelector('#section05');

let section05 = {
    title: se5.querySelector('.inner.pc .title').innerHTML,
    link: se5.querySelector('.inner.pc a').href,
    content: se5.querySelectorAll('.inner.pc p')[1].innerHTML,
    btn: ''
}


let result = {
    head: head,
    lentalcars_01: lentalcars_01,
    lentalcars_02: lentalcars_02,
    lentalcars_03: lentalcars_03,
    lentalcars_04: lentalcars_04,
    lentalcars_05: lentalcars_05,
    lentalcars_06: lentalcars_06,
    section05: section05
}


document.querySelector('#json').textContent = JSON.stringify(result).replaceAll('\\t','').replaceAll('\\n','');
console.log(result);



// console.log(lentalcars_02);