class Spot {

    init(layout, data) {
        if (layout) {
            // tokai , chudo
            this.appendSpotLayout1(data);
        } else {
            // sanen , nanshinn
            this.appendSpotLayout2(data);
        }
    }

    appendSpotLayout2(data) {
        // append tab

        // let area01_02 = data.area01_02;
        document.querySelector('#area01_02 h2[name="area"]').innerHTML = data.area;

        document.querySelector('#area01_02 li[name="tab-fukei"]  div').textContent = data.tab.tab_fukei;
        document.querySelector('#area01_02 li[name="tab-gurume"]  div').textContent = data.tab.tab_gurume;
        document.querySelector('#area01_02 li[name="tab-shisetsu"]  div').textContent = data.tab.tab_shisetsu;
        document.querySelector('#area01_02 li[name="tab-taiken"] div').textContent = data.tab.tab_taiken;


        // append section 2
        this.createSection2(data.fukei, data.general);
        this.createSection2(data.gurume, data.general);
        this.createSection2(data.shisetsu, data.general);
        this.createSection2(data.taiken, data.general);
    }


    createSection2(data, general) {
        // console.log(data);
        let section = document.getElementById(data.section);
        section.querySelector('img.pc').src = data.pc_img;
        section.querySelector('img.sp').src = data.sp_img;
        section.querySelector('p.title').innerHTML = data.title;

        // create cont
        let ul = section.querySelector('.cont');
        let li = '';

        for (let x of data.content) {
            let course_list = '';
            x.pop_up.course.forEach(y => {
                course_list += (y !== '' ? `<p class="course_ico">${y}</p>` : '');
            });

            // let season_list = '';
            // x.pop_up.season.forEach(z => {
            //     season_list += `<p class="season_ico">${z}</p>`
            // })
            // console.log(season_list);

            // let site = '';
            // if (x.pop_up.site !== '') {

            //     site = `<a href="${x.pop_up.site}" target="_blank"><div class="button">${general.detail}</div></a>`;
            // } else {
            //     site = '';
            // }


            li += `
            <li>
            <div class="image">
                <img src="${x.preview.front_img}" width="" height="" alt="" class="" />
            </div>
            <div class="text">
                <div class="inner">
                    <p class="text01">${x.preview.text01}</p>
                    <p class="text02">${x.preview.text02}</p>
                </div>
                <a href="#${x.preview.id}" data-lity="data-lity">
                    <div class="btn_pop"><img src="${general.btn_pop}" width=""
                            height="" alt="...MORE" /></div>
                </a>
                <div id="${x.preview.id}" class="lity-hide pop_box">
                    <div class="text_box">
                        <div class="inner">
                            <div class="name">${x.pop_up.info.name}</div>
                            <div class="add">${x.pop_up.info.add}</div>
                            <div class="tel">${x.pop_up.info.tel}</div>
                            <div class="text">"${x.pop_up.info.content}</div>
                            <div class="inner_box">
                                <div class="season">
                                    <p>${general.recommand}</p>
                                    <div class="inner">
                                      ${this.createSeason(x.pop_up.season)}
                                    </div>
                                </div>
                                <div class="course">
                                    <p>${general.course}</p>
                                    <div class="inner">
                                    ${course_list}  
                                    </div>
                                </div>
                            </div>
                            ${this.createSite(x.pop_up.site, general.detail)}
                        </div>
                    </div>
                    <div class="image_pop"><img src="${x.pop_up.img}" width=""
                            height="" alt="" class="" /></div>
                </div>
            </div>
        </li>`;
        }
        ul.innerHTML = li;
    }



    appendSpotLayout1(data) {
        let section = document.querySelector('#area01_02');

        section.querySelector('.area').innerHTML = data.area;

        section.querySelectorAll('.ms_img_txt')[0].textContent = data.tab.tab_fukei;
        section.querySelectorAll('.ms_img_txt')[1].textContent = data.tab.tab_gurume;
        section.querySelectorAll('.ms_img_txt')[2].textContent = data.tab.tab_shisetsu;
        section.querySelectorAll('.ms_img_txt')[3].textContent = data.tab.tab_taiken;


        // append section 2
        let actList = [data.fukei, data.gurume, data.shisetsu, data.taiken];
        this.createSection1(actList, data.general);
    }

    createSection1(data, general) {
        let tab = '';

        data.forEach((x, i) => {

            tab += `
            <div class="js-tab-contents ${i === 0 ? 'current' : ''}">
                            <img src="${x.img}" width="" height="" alt="" />
                            <p class="titlems">${x.title}</p>
                            <ul class="cont">
                            ${this.createActLi(x.content, general)}
                            <ul>
                            </div>
            `;
        });


        document.querySelector('#act-template .js-tab-wrap').innerHTML = tab;
    }

    createSite(data, detail) {
        let site = '';
        if (data !== '') {

            site = `<a href="${data}" target="_blank"><div class="button">${detail}</div></a>`;
        } else {
            site = '';
        }
        return site;
    }

    createActLi(data, general) {
        let li = '';
        data.forEach(x => {
            li += `
            <li>
                                    <div class="image">
                                        <img src="${x.preview.front_img}" width="" height="" alt="" class="">
                                    </div>
                                    <div class="text">
                                        <div class="inner">
                                            <p class="text01">${x.preview.text01}</p>
                                            <p class="text02">${x.preview.text02}</p>
                                        </div>
                                        <a href="#${x.preview.id}" data-lity="data-lity">
                                            <div class="btn_pop"><img src="img/ic_arrow_back_24px.png" width="" height=""
                                                    alt="...MORE"></div>
                                        </a>
                                        <div id="${x.preview.id}" class="lity-hide pop_box">
                                            <div class="text_box">
                                                <div class="inner">
                                                    <div class="name">${x.pop_up.info.name}</div>
                                                    <div class="add">${x.pop_up.info.add}</div>
                                                    <div class="tel">${x.pop_up.info.tel}</div>
                                                    <div class="text">
                                                        ${x.pop_up.info.content}</div>
                                                    <div class="inner_box">
                                                        <div class="season">
                                                            <p>${general.recommand}</p>
                                                            <div class="inner">
                                                              ${this.createSeason(x.pop_up.season)}
                                                            </div>
                                                        </div>
                                                    </div>
                                                 ${this.createSite(x.pop_up.site, general.detail)}
                                                </div>
                                            </div>
                                            <div class="image_pop">
                                                <img src="${x.pop_up.img}" width="" height="" alt="" class="" /></div>
                                        </div>
                                    </div>
                                </li>
            `;
        });

        return li;

    }

    createSeason(data) {
        let list = '';
        data.forEach(x => {
            list += (x !== '' ? `<p class="season_ico">${x}</p>` : '');
        });
        return list;
    }

}