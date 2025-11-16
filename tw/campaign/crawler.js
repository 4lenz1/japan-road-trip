window.addEventListener('DOMContentLoaded', (event) => {


    let head = {
        title: document.querySelector('title').textContent,
        description: document.querySelector('meta[name="description"]').content
    };

    let slogan = {
        h2: document.querySelector('.animate.section2 h2').textContent,
        h3: document.querySelector('.animate.section2 h3').textContent
    };

    let box = {
        recommand: document.querySelector('#contents h1').textContent,
        content: document.querySelector('#contents .tex-center').textContent
    }
    let silder_list = document.querySelectorAll('.swiper-slide');

    let listt = [];
    silder_list.forEach(x => {
        listt.push({
            tag: x.querySelector('.jd_tag').textContent,
            title: x.querySelector('.jd_title').textContent,
            link: x.querySelector('.item.shot-item a').href,
            img: x.querySelector('img').src
        });

    });

    let tabb = [];
    let tablist = document.querySelectorAll('.jdkk_item');

    tablist.forEach(x => {
        tabb.push({
            title: x.querySelector('.jdkk_title').textContent,
            content: x.querySelector('.jdkk_p').textContent,
            img: x.querySelector('img').src,
        });
    });



    let data = {
        head: head,
        box: box,
        slogan: slogan,
        silder: listt,
        tab: tabb
    };

    let output = JSON.stringify(data).replaceAll('\\t', '').replaceAll('http://127.0.0.1:5500/tw/activities/', '');
    output.replaceAll('http://127.0.0.1:5500/tw/', '../');
    document.querySelector('#json').textContent = output;
});

