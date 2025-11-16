// window.addEventListener('DOMContentLoaded', (event) => {
//     let travel = new Travel; 
//     travel.init();
// });



class Travel {
    initLayout1() {
        this.loadLetsTravel().then(data => {
            this.appendLetsTravelLayout1(data);
        });
    }

    initLayout2() {
        this.loadLetsTravel().then(data => {
            this.appendLetsTravelLayout2(data);
        });
    }

    async loadLetsTravel() {

        let lang = localStorage.getItem('lang');

        let content = localStorage.getItem(`lets_travel${lang}`);
        let data;
        if (content === null) {
            const response = await fetch(`/lang/${localStorage.getItem('lang')}/lets_travel.json`);

            data = await response.json();
            localStorage.setItem(`lets_travel${localStorage.getItem('lang')}`, JSON.stringify(data));
            console.log('lets_travel load from api');


        } else {
            data = JSON.parse(content);
            console.log('lets_travel load from storage');
        }
        return data;
    }




    appendLetsTravelLayout2(data) {
        let section = document.querySelector('#section04');
        section.querySelector('.title_text').textContent = data.title_text;
        section.querySelector('.button').textContent = data.btn;

        section.querySelector('p[name="content"]').innerHTML = data.content;
    }




    appendLetsTravelLayout1(data) {

        let url = ''
        if (location.href.includes('toukai') || location.href.includes('chuodo')) {
            url = '../lentalcars/index.html';
        } else {
            url = '../tw/lentalcars/index.html';

        }
        document.querySelector('#lets-travel').innerHTML = `
        <div class="driving">
            <img src="/common/img/itemimg07.jpg" width="100%" />
            <div class="driving_bg item d-flex">
                <a href="${url}" class="box driving_txt">
                    <div class="driving_xtitle">${data.title}</div>
                    <div class="driving_title">${data.title_text}</div>
                    <div class="driving_p">
                    ${data.content}
                    </div>
                    <div class="item_btn">${data.btn}</div>
                </a>
            </div>
        </div>`;
    }

}


