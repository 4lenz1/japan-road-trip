class RelateSite {
    init() {
        this.loadSite()
            .then(data => {
                this.appendSite(data);
            });
    }

    async loadSite() {
        let lang = localStorage.getItem('lang');

        let content = localStorage.getItem(`related_site_${lang}`);
        let data;
        if (content === null) {
            const response = await fetch(`/lang/${lang}/related_site.json`);

            data = await response.json();
            localStorage.setItem(`related_site_${localStorage.getItem('lang')}`, JSON.stringify(data));
            console.log('related site load from api');


        } else {
            data = JSON.parse(content);
            console.log('related site load from storage');
        }
        return data;
    }
    async appendSite(array) {
        let elem = document.querySelector('ul[name="relate-site"]');
        elem.innerHTML = '';
        array.data.forEach(x => {
            console.log(x.link);
            elem.innerHTML += `<li class="footer-link"><a href="${x.link}
            "><img src="${x.img}"></a></li>`;
        });
    }
}