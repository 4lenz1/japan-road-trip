// window.addEventListener('DOMContentLoaded', (event) => {
//     let ticket = new Ticket; 
//     ticket.initTicket();
// });


class Ticket {
    initTicket() {

       this.loadTicket()
            .then(data => {
               this.appendTicket(data);
            });
    }
    async loadTicket() {
        let lang = localStorage.getItem('lang');

        let content = localStorage.getItem(`ticket_${lang}`);
        let data;
        if (content === null) {
            const response = await fetch(`/lang/${lang}/ticket.json`);

            data = await response.json();
            localStorage.setItem(`ticket_${localStorage.getItem('lang')}`, JSON.stringify(data));
            console.log('ticket load from api');
    
    
        } else {
            data = JSON.parse(content);
            console.log('ticket load from storage');
        }
        return data;
    }

    async appendTicket(data) {
        document.querySelector('footer div[name="title"]').textContent = data.title;

    }
}