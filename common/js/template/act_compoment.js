class ActCompoment {
    init() {

        this.loadCompoment()
            .then(data => {
                this.appendBanner(data.banner);
                this.appendNote(data.note);
            });
    }
    async loadCompoment() {
        let lang = localStorage.getItem('lang');

        let content = localStorage.getItem(`act_compoment_${lang}`);
        let data;
        if (content === null) {
            const response = await fetch(`/lang/${lang}/act_compoment.json`);

            data = await response.json();
            localStorage.setItem(`act_compoment_${localStorage.getItem('lang')}`, JSON.stringify(data));
            console.log('Compoment load from api');


        } else {
            data = JSON.parse(content);
            console.log('Compoment load from storage');
        }
        return data;
    }

    appendBanner(data) {
        document.querySelector('.__bh1').innerHTML = data.title;
        document.querySelector('.__text').innerHTML = data.text;
    }
    appendNote(data) {
        document.querySelector('#note').innerHTML = `
        <h1>${data.title}</h1>
       <div class="notelists">
       <div class="notes_list">
           <h4>${data.get.title}</h4>
          ${data.get.content}
       </div>
       <div class="notes_list">
           <h4>${data.notice.title}</h4>
           ${data.notice.content}

       </div>
   </div>
       
       `;
    }
}