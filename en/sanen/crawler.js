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
document.querySelector('#json').textContent = output;