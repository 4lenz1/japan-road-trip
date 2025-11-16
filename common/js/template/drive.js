class Drive {
    init(data) {
        this.createDrive(data);
    }



    createDrive(data) {
        let section = document.querySelector('#area01_03');
        section.querySelector('h2[name="title"] span').textContent = data.title;
        section.querySelector('span[name="tab_1"]').innerHTML = data.tab_btn.tab_1;
        section.querySelector('span[name="tab_2"]').innerHTML = data.tab_btn.tab_2;
        section.querySelector('div[name="tab_3"]').innerHTML = data.tab_btn.tab_3;
        section.querySelector('div[name="tab_4"]').innerHTML = data.tab_btn.tab_4;

        let course = data.drive;

        this.createCourse(course)
            .then(() => {
                let last = document.querySelectorAll('#course-template .schedule.deparr.arr .right');

                last.forEach(x => {
                    // console.log(last);
                    let note = document.createElement('div');
                    note.classList.add('notes');
                    note.textContent = data.note;
                    x.appendChild(note);
                })

            });
    }

    async createCourse(data) {
        let course = '';
        // console.log(data);
        data.forEach((x, i) => {
            course += `
        <div class="js-tab-contents ${i === 0 ? 'current' : ''}">
					<div class="taC map_image"><img src="${x.map_image}" width="" height=""
							alt="" class="" /></div>
					<div class="tab_inner">
						<p class="title">${x.course.title}</p>
                        <p class="text">${x.course.description}</p>
                        ${this.createSchudle(x.course.schudle)}
        </div></div>`;
        });
        // console.log(aaa);
        document.querySelector('#course-template').innerHTML = course;

    }

    createSchudle(data) {
        // console.log('schudle', data);
        let schudle = '';
        data.forEach((x, i) => {
            let label = '';
            // 不是第一個 or 最後一個
            if (i === 0) {
                label = 'deparr dep'

            }
            if (data.length - 1 === i) {
                label = 'deparr arr';
            }

            schudle += `
        <div class="schedule ${label}">
        <div class="left">
           ${x.left}
        </div>
        <div class="right">
            ${this.createSchudleBox(x.right, data.length - 1 === i)}
        </div>
    </div>`;
        });
        return schudle;
    }

    createSchudleBox(data, lastOne) {
        let schudleBox = '';
        data.boxList.forEach((x, i) => {
            let ride = '';
            let last = '';
            if (lastOne) {
                ride = '';
                last = 'last';

            } else {
                ride = `<span class="ride">${x.num.ride}</span>`;
            }

            schudleBox += `
        <div class="schedule_box">
                <div class="num ${last}">
                    <img src="${x.num.src}" alt="${x.num.alt}" class="" />
                    ${ride}
                </div>
                <div class="inner_text">
                    <div class="time"><img src="${x.time.src}" width=""
                            height="" alt="${x.time.alt}" class="" /></div>
                    <div class="title">${x.title}</div>
                    <div class="text">${x.text}</div>
                    <div class="image sp"><img src="${x.sp_image}" width=""
                            height="" alt="" class="" /></div>
                </div>
                <div class="image pc"><img src="${x.pc_image}" width=""
                        height="" alt="" class="" /></div>
            </div>
            
`;
        });
        return schudleBox;
    }

}