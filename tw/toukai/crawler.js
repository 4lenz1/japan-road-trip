// loadDrive();

function loadDrive() {

    let root = document.querySelectorAll('#area01_03 .js-tab-contents');

    console.log(root);

    let array = [];

    for (let x of root) {
        let content = {};
        // map
        let map_image = x.querySelector('.map_image img').src.replace('http://127.0.0.1:5500/', '../../');
        // console.log(map_image);

        //title 

        let title = x.querySelector('.tab_inner .title').innerHTML.replace('\\t', '');
        // console.log(title);

        // description
        let description = x.querySelector('.tab_inner .text').innerHTML.replace('\\t', '');
        // console.log(description);


        // schudle 
        let schudleList = [];
        let schudle = x.querySelectorAll('.schedule');

        for (let s of schudle) {
            let left = s.querySelector('.left').innerHTML.replace('\\t', '');

            // console.log(s);
            let box = s.querySelectorAll('.schedule_box');
            // console.log('box',box)
            let boxList = [];

            for (let z of box) {
                // console.log('zz', z)
                //num
                let src = z.querySelector('.num img').src.replace('http://127.0.0.1:5500', '../..');
                let alt = z.querySelector('.num img').alt;

                let ride = '';
                if (z.querySelector('.num span') !== null) {
                    ride = z.querySelector('.num span').textContent;
                }

                let time = z.querySelector('.inner_text .time img').src.replace('http://127.0.0.1:5500', '../..');
                let time_alt = z.querySelector('.inner_text .time img').alt;

                // title 
                let title = z.querySelector('.inner_text .title').textContent.replace('\\t', '');

                // text
                let text = z.querySelector('.inner_text .text').textContent.replace('\\t', '');
                let sp_image = z.querySelector(' .image.sp img').src.replace('http://127.0.0.1:5500', '../..');
                let pc_image = z.querySelector(' .image.pc img').src.replace('http://127.0.0.1:5500', '../..');



                // console.log(src, alt)

                boxList.push({
                    num: {
                        src: src,
                        alt: alt,
                        ride: ride
                    },
                    time: {
                        src: time,
                        alt: time_alt
                    },
                    title: title,
                    text: text,
                    pc_image: pc_image,
                    sp_image: sp_image
                })
            }




            schudleList.push({
                left: left,
                right: {
                    boxList
                }
            });
        }


        content = {
            map_image: map_image,
            course: {
                title: title,
                description: description,
                schudle: schudleList
            }
        }
        array.push(content);
    }

    console.log(array);

    let output = JSON.stringify(array).replaceAll('\\t', '').replaceAll('\\n', '');

    // console.log(output)
    document.querySelector('#car').textContent = output;


}

// let page_data = {
//     head: {},
//     area01_01: {},
//     area01_02: {}
// }



let area01_01 = {};

let area01_02 = {};
let head = {};




// loadPage();
// function loadPage() {
// load_area01_02();
// loadarea01_01();
// loadhead();


// document.getElementById("json").innerText = JSON.stringify(page_data).split("\\t").join("").replaceAll('\\n', "");
// }


load_area01_02();
loadhead();
loadarea01_01();
function loadhead() {
    head = {

        title: document.querySelector('head title').textContent,
        description: document.querySelector('head meta[name="description"]').content


    }
    document.getElementById("json").innerText += JSON.stringify(head).split("\\t").join("").replaceAll('\\n', "");

}

function loadarea01_01() {
    let a01 = document.querySelector('#area01_01');
    area01_01 = {

        title: a01.querySelector('.__chudotitle').textContent,
        area: a01.querySelector('.__chudop').innerHTML,
        // content: a01.querySelector('p.text').innerHTML
    }

    document.getElementById("json").innerText += JSON.stringify(area01_01).split("\\t").join("").replaceAll('\\n', "");

}



function load_area01_02() {
    elem = document.querySelector('#area01_02');
    area01_02 = {

        area: elem.querySelector('.area').innerHTML,
        tab: {
            tab_fukei: elem.querySelectorAll('.ms_img_txt')[0].textContent,
            tab_gurume: elem.querySelectorAll('.ms_img_txt')[1].textContent,
            tab_shisetsu: elem.querySelectorAll('.ms_img_txt')[2].textContent,
            tab_taiken: elem.querySelectorAll('.ms_img_txt')[3].textContent,
        },
        general: {
            recommand: elem.querySelector('.season p').textContent,
            // course: elem.querySelector('.course p').textContent,
            detail: elem.querySelector('.inner div.button').textContent,
            btn_pop: elem.querySelector('.image_pop img').src.replaceAll('http://127.0.0.1:5500', '../..')
        },
        fukei: {},
        gurume: {},
        shisetsu: {},
        taiken: {},

    }
    loadtab(elem);
}

function getcontent(content) {
    let ul = content.querySelectorAll('.cont');

    // console.log(ul)
    let array = [];
    for (let x of ul) {
        let li = x.querySelectorAll('li');

        for (let y of li) {
            // console.log(y)
            let content = {};

            let front_img = y.querySelector('img').src.replace('http://127.0.0.1:5500', '../..');
            // console.log(front_img);

            let text01 = y.querySelector('.text01').textContent.trim();

            console.log(text01);
            let text02 = y.querySelector('.text02').textContent.trim();
            // console.log(text02);

            let id = y.querySelector('a').href.split('#').pop();
            // console.log(id);


            let name = y.querySelector('.name').innerHTML.replace('	', '') ?? "";
            let add = y.querySelector('.add').textContent.replace('	', '') ?? "";

            let tel = ""
            if (y.querySelector('.tel') !== null) {
                let tel = y.querySelector('.tel').innerHTML.replace('	', '') ?? "";
            }

            let txt = y.querySelector('.inner .text').textContent.replace('\\n', '') ?? "";
            // console.log(txt)

            let site = ""
            if (y.querySelector('.inner a') !== null) {
                site = y.querySelector('.inner a').href ?? "";
            }

            // console.log(site);
            let season = [];
            let s = y.querySelectorAll('.season_ico').forEach((x) => {
                season.push(x.textContent);
            });

            let course = [];
            let d = y.querySelectorAll('.course_ico').forEach(x => {
                course.push(x.textContent);
            });

            let pop_img = y.querySelector('.image_pop img').src.replace('http://127.0.0.1:5500', '../..');


            content = {
                preview: {
                    front_img: front_img,
                    text01: text01,
                    text02: text02,
                    id: id
                },
                pop_up: {
                    info: {
                        name: name,
                        add: add,
                        tel: tel,
                        content: txt
                    },
                    season: season,
                    course: course,
                    site: site,
                    img: pop_img
                }
            }
            array.push(content);
            // console.log('content',content);
        }

    }

    return array;
    // console.log(array);
}

function loadtab(elem) {

    let tab = elem.querySelectorAll('.js-tab-contents');
    let tab_name = ['fukei', 'gurume', 'shisetsu', 'taiken'];
    //   console.log(tab)
    tab.forEach((x, i) => {
        console.log(x, i, tab_name[i])
        area01_02[tab_name[i]] = {
            section: "section-" + tab_name[i],
            title: x.querySelector('.titlems').innerHTML,
            img: x.querySelector('img').src.replaceAll('http://127.0.0.1:5500', '../..'),
            // sp_img: x.querySelector('.sp').src.replaceAll('http://127.0.0.1:5500', '../..')
             content: getcontent(x)
        }

    });

    console.log(area01_02);

    document.getElementById("json").innerText += JSON.stringify(area01_02).split("\\t").join("").replaceAll('\\n', "");



}