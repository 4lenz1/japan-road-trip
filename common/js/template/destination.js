class Destination {

    init() {
        this.getDestination()
            .then(data => {
                this.appendDestination(data);
            });
    }


    async getDestination() {

        let lang = localStorage.getItem('lang');

        let content = localStorage.getItem(`dest_${lang}`);
        let data;
        if (content === null) {
            const response = await fetch(`/lang/${lang}/destination.json`);

            data = await response.json();
            localStorage.setItem(`dest_${lang}`, JSON.stringify(data));
            console.log('dest load from api');


        } else {
            data = JSON.parse(content);
            console.log('dest load from storage');
        }
        return data;
    }

    async appendDestination(data) {
        let area = (location.href.includes('tokai') ? 'chudo' : 'tokai');
        document.querySelector('#Section1').innerHTML = `
        <h2 class="area"><span>${data.title}</span><span class="__title_smail">${data.small_title}</span></h2>
        <div class="inner test_look">
            <div class="test_look_box">
                <a href="${data.top[area].link}" class="list">
                    <img src="${data.top[area].img}" />
                    <div class="swiper_txt">${data.top[area].name}</div>
                </a>
                <div class="lists">
                    <a href="${data.bottom.sanen.link}" class="list">
                        <img src="${data.bottom.sanen.img}" />
                        <div class="swiper_txt">${data.bottom.sanen.name}</div>
                    </a>
                    <a href="${data.bottom.nanshinn.link}" class="list">
                    <img src="${data.bottom.nanshinn.img}" />
                    <div class="swiper_txt">${data.bottom.nanshinn.name}</div>
                </a>
                </div>
            </div>
        </div>
        `;
    }
}