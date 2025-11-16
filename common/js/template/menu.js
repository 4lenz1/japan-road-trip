
class Menu {

    init() {
        this.loadMenu()
            .then((data) => {
                //menu
                // console.log(data);

                for (let [key, value] of Object.entries(data)) {
                    // console.log(key, value);

                    let menu_item = document.querySelector("#navigation2 li[name='" + key + "'] a");
                    if (menu_item !== null) {
                        // console.log('found',key);

                        menu_item.textContent = value;
                    } else {
                        // console.log('current',key);
                        document.querySelector("#navigation2 li[name='" + key + "']").textContent = value;
                    }
                }
                console.log('menu loaded');
            });
    }
    async loadMenu() {

        let lang = localStorage.getItem('lang');

        let content = localStorage.getItem(`menu_${lang}`);
        let data;
        if (content === null) {
            const response = await fetch(`/lang/${localStorage.getItem('lang') === null ? 'tw' : localStorage.getItem('lang')}/menu.json`);
            data = await response.json();
            localStorage.setItem(`menu_${localStorage.getItem('lang')}`, JSON.stringify(data));
            console.log('menu load from api');
        } else {
            data = JSON.parse(content);
            console.log('menu load from storage');
        }
        return data;

    }
}