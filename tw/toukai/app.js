
const queryString = window.location.search;

const urlParams = new URLSearchParams(queryString);
const lang = urlParams.get('lang');
let intro = '';
if (lang === 'tw') {
    intro = 'tw';
} else if (lang === 'th') {
    intro = 'th';

} else if (lang === 'kr') {
    intro = 'kr';

} else if (lang === 'en') {
    intro = 'en';

} else if (lang === null) {
    intro = localStorage.getItem('lang');
} else {
    intro = 'tw'
}
if (lang !== null) {
    localStorage.setItem('lang', intro);

}


window.addEventListener('DOMContentLoaded', (event) => {
    loadLanguage()
        .then(() => {
            init();
        })
});


function init() {
    loadContent()
        .then(data => {
            // console.log('json data', data);
            document.querySelector('#mv .slick-slider img').src = `img/${localStorage.getItem('lang')}/mv01.jpg`;
            document.querySelector('#mv .slick-slider_sp img').src = `img/${localStorage.getItem('lang')}/mv01_sp.jpg`;
            appendUI(data);

        });
    let travel = new Travel;
    travel.initLayout1();

    let ticket = new Ticket;
    ticket.initTicket();

    let dest = new Destination;
    dest.init();

    let menu = new Menu;
    menu.init();
}





async function loadContent() {
    let lang = localStorage.getItem('lang');


    let content = localStorage.getItem(`tokai_${lang}`);
    let data;
    if (content === null) {
        const response = await fetch(`../../lang/${lang}/tokai.json`);
        data = await response.json();
        localStorage.setItem(`tokai_${localStorage.getItem('lang')}`, JSON.stringify(data));
        console.log('tokai from api');


    } else {
        data = JSON.parse(content);
        console.log('tokai from storage');
    }
    return data;
}
function appendarea01_01(data) {
    // console.log(data);
    let section = document.querySelector('#area01');
    section.querySelector('.__chudotitle').innerHTML = data.title;
    section.querySelector('.__chudop').innerHTML = data.area;

}
function appendUI(data) {

    const head = data.head;
    document.querySelector("head title[name='title']").textContent = head.title;
    document.querySelector("head meta[id='description']").setAttribute('content', head.description);
    // append area 01 
    appendarea01_01(data.area01_01);

    // append tab
    let spot = new Spot;
    spot.init(true, data.area01_02);


    appendarea01_03(data.area01_03);
}
function appendarea01_03(data) {
    appendTop(data.top);
    document.querySelector('#drive').innerHTML = '';
    document.querySelector('#area01_03 span').textContent = data.top.title;

    appendBlock1(data.block1, data.general)
        .then(() => {
            appendBlock2(data.block2, data.general)
                .then(() => {
                    appendBlock3(data.block3, data.general);
                });
        });

}

function generateCollapse(data, general) {
    // console.log('data', data)
    return ` 
    <div class="__right">
    <div class="__icon">
        <svg
            xmlns="http://www.w3.org/2000/svg" width="34" height="34"
                        viewBox="0 0 34 34">
            <g transform="translate(4 4)" fill="#367eff" stroke="#fff" stroke-width="4">
                <circle cx="13" cy="13" r="13" stroke="none"></circle>
                <circle cx="13" cy="13" r="15" fill="none"></circle>
            </g>
        </svg>
    </div>              
<div class="__inner">
<div class="__title_box">
    <div class="__title_box_wrap">
        <div class="__title">${data.title}</div>
        <div class="__title">${data.ic}</div>
    </div>
    <div class="__txt">${general.see_more}</div>
</div>
<div class="__body_box">
    <div class="__ic">${general.ic}</div>
    ${appendBoxInfo(data.item)}
</div>    </div></div></div>
    `;

}

function generateCentairLogo() {
    return `
    <svg xmlns="http://www.w3.org/2000/svg" width="103.591"
                height="32" viewBox="0 0 103.591 32"><g transform="translate(-35.644 -1504.655)"><path
                        d="M219.778,1504.655c-3.113,3.449-12.613,9.672-25.912,11.075-11,1.162-12.393,4.436-12.324,6.151h.19c.869-1.961,7.792-2.1,13.372-2.4,15.294-.806,22.215-10.05,24.849-14.685l-.175-.144"
                        transform="translate(-113.469 0)" fill="#003288"></path><path
                        d="M304.166,1595.089a6.033,6.033,0,0,0-1.965-.032,2.992,2.992,0,0,0-2.256,1.5,15.69,15.69,0,0,0-.721,2.826l-.888,4.527H294.85l2.385-12.16h3.481l-.609,3.088c.888-1.84,2.3-3.356,4.768-3.356l-.709,3.605"
                        transform="translate(-201.595 -67.53)"
                        fill="#003288"></path><path
                        d="M465.933,1595.089a6.045,6.045,0,0,0-1.967-.032,2.988,2.988,0,0,0-2.255,1.5,15.819,15.819,0,0,0-.723,2.826l-.889,4.527h-3.483l2.384-12.16h3.482l-.61,3.088c.889-1.84,2.3-3.356,4.771-3.356l-.709,3.605"
                        transform="translate(-327.407 -67.53)"
                        fill="#003288"></path><path
                        d="M46.359,1595.245h-.607c.093-1.387-.573-2.625-2.063-2.625-2.373,0-3.7,3.079-4.068,4.948-.59,3.026.118,4.971,2.87,4.971a4.4,4.4,0,0,0,2.856-1.188l.361.354-.9,1.514a7.429,7.429,0,0,1-3.593.96c-3.914,0-6.191-2.171-5.419-6.133a7.841,7.841,0,0,1,7.916-6.562,7.2,7.2,0,0,1,4.118,1.136l-1.469,2.625"
                        transform="translate(0 -67.53)" fill="#003288"></path><path
                        d="M174.376,1591.751l-.364,1.828a6.51,6.51,0,0,1,4.3-2.1c3.181,0,3.59,2.044,3,5.074l-1.438,7.354h-3.485l1.224-6.243c.459-2.348.489-4.065-1.278-4.065-2.2,0-2.77,2.954-3.081,4.544l-1.13,5.764h-3.482l2.384-12.16h3.356"
                        transform="translate(-103.433 -67.53)"
                        fill="#003288"></path><path
                        d="M106.79,1597.845c-.581,2.6-.081,4.695,2.6,4.695a5.86,5.86,0,0,0,3.175-1.136l.259.229-.831,1.412a7.7,7.7,0,0,1-3.83,1.135c-4.191,0-5.846-2.523-5.044-6.638a7.01,7.01,0,0,1,6.959-6.058c3.963,0,4.916,2.751,3.938,6.361H106.79m3.973-1.212c.259-1.339.629-4.013-.885-4.013-1.843,0-2.539,2.674-2.852,4.013h3.738"
                        transform="translate(-52.322 -67.53)"
                        fill="#003288"></path><path
                        d="M414.841,1581.561l2.383-12.16h3.483l-2.382,12.16h-3.483m5.386-18.815a1.626,1.626,0,0,1,1.631,1.995,2.6,2.6,0,0,1-2.406,2,1.6,1.6,0,0,1-1.58-2,2.563,2.563,0,0,1,2.355-1.995"
                        transform="translate(-294.917 -45.18)"
                        fill="#003288"></path><path
                        d="M354.841,1601.747c-.18.934.036,1.236,1.058,1.188l-.113.58a7.525,7.525,0,0,1-2.406.681,2.063,2.063,0,0,1-2.14-1.843,4.637,4.637,0,0,1-3.589,1.843c-2.069,0-3.389-1.136-2.962-3.333.466-2.4,2.068-3.1,5.37-3.861a7.152,7.152,0,0,0,1.971-.657,1.5,1.5,0,0,0,.571-.982,1.933,1.933,0,0,0-1.965-2.223,4.674,4.674,0,0,0-3.386,1.564h-.175l-.033-1.514a8.541,8.541,0,0,1,5-1.692c2.12,0,4.628.858,4.137,3.383l-1.336,6.866m-2.629-4.393a12.915,12.915,0,0,0-2.709,1.085,3.1,3.1,0,0,0-1.217,2.1c-.18.934-.089,2.019,1,2.019,1.539,0,2.158-1.488,2.454-2.752l.476-2.449"
                        transform="translate(-240.295 -67.541)"
                        fill="#003288"></path><path
                        d="M254.269,1576.21a32.995,32.995,0,0,1-3.639.8l-.549,2.818h-1.718l-.312,1.615h1.715l-1.318,6.766c-.456,2.346-.215,4.087,2.411,4.087a8.791,8.791,0,0,0,2.74-.577l.19-.988c-2.361.582-2.279-.35-1.939-2.093l1.4-7.2h2.143l.316-1.615h-2.145l.7-3.622"
                        transform="translate(-165.198 -55.651)"
                        fill="#003288"></path></g></svg>
    `;
}


async function appendBlock3(data, general) {
    let content = `
        
  
		<div class="tab_inner">
			<p class="title">${data.title}</p>
			<div class="schedule_wrap">
				<div class="schedule_item s1">
					<div class="__left">
						<span>30min</span>
					</div>
					<div class="__right">
						<div class="__right_box">
							<div class="__right_box_list">
								<div class="__icon">
									<svg
										xmlns="http://www.w3.org/2000/svg" width="26" height="26"
                                                    viewBox="0 0 26 26">
										<g fill="#fff" stroke="#367eff" stroke-width="6">
											<circle cx="13" cy="13" r="13" stroke="none"></circle>
											<circle cx="13" cy="13" r="10" fill="none"></circle>
										</g>
									</svg>
								</div>
								<div class="__inner">
									<div class="__title __img">
										<span class="__icon_i">
										${generateCentairLogo()}
										</span>${data.tab.schedule_item.centrair.title}
									</div>
									<div class="__text">${data.tab.schedule_item.centrair.item}</div>
								</div>
							</div>
							<div class="__right_box_list">
								<div class="__icon __h">
									${generateHuix()}
								</div>
								<div class="__inner">
									<div class="__title">${data.tab.schedule_item.hannda.title}</div>
									<div class="__text">${data.tab.schedule_item.hannda.item}</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="schedule_item s2 arrow2">
					<div class="__left">
						<span>40min</span>
					</div>
					<div class="__right">
						<div class="__icon __img">
							<svg
								xmlns="http://www.w3.org/2000/svg" width="34" height="34"
                                            viewBox="0 0 34 34">
								<g transform="translate(-409 -5486)">
									<g transform="translate(413 5490)" fill="#367eff" stroke="#fff"
                                                    stroke-width="4">
										<circle cx="13" cy="13" r="13" stroke="none"></circle>
										<circle cx="13" cy="13" r="15" fill="none"></circle>
									</g>
									<path
                                                    d="M18.154,82.278a.31.31,0,0,1-.089.23l-3.216,3.216a.324.324,0,0,1-.549-.23V83.567H11.725a2.462,2.462,0,0,0-.874.151,1.987,1.987,0,0,0-.694.452,4.075,4.075,0,0,0-.51.616,8.136,8.136,0,0,0-.452.778q-.322.626-.783,1.718c-.194.441-.36.815-.5,1.116s-.32.652-.543,1.056a8.488,8.488,0,0,1-.641,1,8.253,8.253,0,0,1-.746.835,4.1,4.1,0,0,1-.9.687,5.042,5.042,0,0,1-1.069.423,4.836,4.836,0,0,1-1.288.164H.474a.307.307,0,0,1-.32-.317v-1.93A.307.307,0,0,1,.474,90h2.25a2.455,2.455,0,0,0,.876-.151,1.988,1.988,0,0,0,.693-.452,4.027,4.027,0,0,0,.511-.616,8.137,8.137,0,0,0,.452-.778c.215-.415.475-.989.783-1.718.193-.441.36-.814.5-1.116s.32-.652.543-1.056a8.579,8.579,0,0,1,.641-1,8.138,8.138,0,0,1,.745-.835,4.136,4.136,0,0,1,.9-.688,5.04,5.04,0,0,1,1.07-.423A4.8,4.8,0,0,1,11.725,81H14.3V79.071a.307.307,0,0,1,.32-.317.374.374,0,0,1,.241.1l3.207,3.2a.289.289,0,0,1,.089.226Zm-11.311.974A18.837,18.837,0,0,0,5.468,86c-.148-.3-.269-.542-.372-.729a6.652,6.652,0,0,0-.408-.639,2.887,2.887,0,0,0-.51-.569,2.356,2.356,0,0,0-1.455-.5H.477a.307.307,0,0,1-.32-.32v-1.93a.307.307,0,0,1,.318-.318H2.727a4.857,4.857,0,0,1,4.116,2.258Zm11.311,8.028a.31.31,0,0,1-.089.23l-3.216,3.217a.325.325,0,0,1-.549-.23V92.568l-.853,0c-.356,0-.626.007-.815.012s-.432,0-.734-.012a7.427,7.427,0,0,1-1.354-.158,2.674,2.674,0,0,1-.634-.186q-.3-.137-.583-.288a2.952,2.952,0,0,1-.595-.4q-.287-.257-.553-.536a5.845,5.845,0,0,1-.562-.7,20.573,20.573,0,0,0,1.368-2.744c.147.3.269.544.37.729a6.33,6.33,0,0,0,.408.639,2.907,2.907,0,0,0,.511.57,2.389,2.389,0,0,0,1.453.5H14.3v-1.93a.307.307,0,0,1,.32-.318.374.374,0,0,1,.241.1l3.2,3.2A.282.282,0,0,1,18.154,91.279Z"
                                                    transform="translate(512.816 5493.846) rotate(90)" fill="#fff"></path>
								</g>
							</svg>
						</div>
						<div class="__inner">
                        <div class="__title">${data.tab.schedule_item.oogata.title}</div>
                        <div class="__text">${data.tab.schedule_item.oogata.t1}</div>
                        <div class="__text">${data.tab.schedule_item.oogata.t2}</div>
                        <div class="__text">${data.tab.schedule_item.oogata.t3}</div>
                        <div class="__text">${data.tab.schedule_item.oogata.t4}</div>
                        <div class="__text">${data.tab.schedule_item.oogata.t5}</div>
                        <div class="__text">${data.tab.schedule_item.oogata.t6}</div>
						</div>
					</div>
				</div>
				<div class="schedule_item s2">
					<div class="__left">
						<span>30min</span>
					</div>
					<div class="__right">
						<div class="__icon __img">
							<svg
								xmlns="http://www.w3.org/2000/svg" width="34" height="34"
                                            viewBox="0 0 34 34">
								<g transform="translate(-409 -5486)">
									<g transform="translate(413 5490)" fill="#367eff" stroke="#fff"
                                                    stroke-width="4">
										<circle cx="13" cy="13" r="13" stroke="none"></circle>
										<circle cx="13" cy="13" r="15" fill="none"></circle>
									</g>
									<path
                                                    d="M18.154,82.278a.31.31,0,0,1-.089.23l-3.216,3.216a.324.324,0,0,1-.549-.23V83.567H11.725a2.462,2.462,0,0,0-.874.151,1.987,1.987,0,0,0-.694.452,4.075,4.075,0,0,0-.51.616,8.136,8.136,0,0,0-.452.778q-.322.626-.783,1.718c-.194.441-.36.815-.5,1.116s-.32.652-.543,1.056a8.488,8.488,0,0,1-.641,1,8.253,8.253,0,0,1-.746.835,4.1,4.1,0,0,1-.9.687,5.042,5.042,0,0,1-1.069.423,4.836,4.836,0,0,1-1.288.164H.474a.307.307,0,0,1-.32-.317v-1.93A.307.307,0,0,1,.474,90h2.25a2.455,2.455,0,0,0,.876-.151,1.988,1.988,0,0,0,.693-.452,4.027,4.027,0,0,0,.511-.616,8.137,8.137,0,0,0,.452-.778c.215-.415.475-.989.783-1.718.193-.441.36-.814.5-1.116s.32-.652.543-1.056a8.579,8.579,0,0,1,.641-1,8.138,8.138,0,0,1,.745-.835,4.136,4.136,0,0,1,.9-.688,5.04,5.04,0,0,1,1.07-.423A4.8,4.8,0,0,1,11.725,81H14.3V79.071a.307.307,0,0,1,.32-.317.374.374,0,0,1,.241.1l3.207,3.2a.289.289,0,0,1,.089.226Zm-11.311.974A18.837,18.837,0,0,0,5.468,86c-.148-.3-.269-.542-.372-.729a6.652,6.652,0,0,0-.408-.639,2.887,2.887,0,0,0-.51-.569,2.356,2.356,0,0,0-1.455-.5H.477a.307.307,0,0,1-.32-.32v-1.93a.307.307,0,0,1,.318-.318H2.727a4.857,4.857,0,0,1,4.116,2.258Zm11.311,8.028a.31.31,0,0,1-.089.23l-3.216,3.217a.325.325,0,0,1-.549-.23V92.568l-.853,0c-.356,0-.626.007-.815.012s-.432,0-.734-.012a7.427,7.427,0,0,1-1.354-.158,2.674,2.674,0,0,1-.634-.186q-.3-.137-.583-.288a2.952,2.952,0,0,1-.595-.4q-.287-.257-.553-.536a5.845,5.845,0,0,1-.562-.7,20.573,20.573,0,0,0,1.368-2.744c.147.3.269.544.37.729a6.33,6.33,0,0,0,.408.639,2.907,2.907,0,0,0,.511.57,2.389,2.389,0,0,0,1.453.5H14.3v-1.93a.307.307,0,0,1,.32-.318.374.374,0,0,1,.241.1l3.2,3.2A.282.282,0,0,1,18.154,91.279Z"
                                                    transform="translate(512.816 5493.846) rotate(90)" fill="#fff"></path>
								</g>
							</svg>
						</div>
						<div class="__inner">
							<div class="__title">${data.tab.schedule_item.ichinomiya.title}</div>
							<div class="__text">&nbsp;</div>
						</div>
					</div>
				</div>
				<div class="schedule_item s2 wrap">
					<div class="__left">
						<span>20min</span>
					</div>
${generateCollapse(data.tab.schedule_item.tokai01, general)}
								<div class="schedule_item s2 wrap">
									<div class="__left">
										<span>25min</span>
									</div>
${generateCollapse(data.tab.schedule_item.tokai02, general)}
									
										<div class="schedule_item s2 wrap">
											<div class="__left">
												<span>25min</span>
											</div>
${generateCollapse(data.tab.schedule_item.tokai03, general)}
											
														<div class="schedule_item s2 wrap">
															<div class="__left">
																<span>20min</span>
															</div>
${generateCollapse(data.tab.schedule_item.tokai04, general)}
															
															<div class="schedule_item s2 wrap">
																<div class="__left">
																	<span></span>
																</div>
${generateCollapse(data.tab.schedule_item.tokai05, general)}
																
																</div>
															</div>
														</div>
													</div>
												</div>
`;

    document.querySelector('#drive').innerHTML += content;

}

async function appendBlock2(data, general) {
    let content = `
    
                    
<div class="tab_inner">
<p class="title">${data.title}</p>
<div class="schedule_wrap">
    <div class="schedule_item s1">
        <div class="__left">
            <span>30min</span>
        </div>
        <div class="__right">
            <div class="__right_box">
                <div class="__right_box_list">
                    <div class="__icon">
                        <svg
                            xmlns="http://www.w3.org/2000/svg" width="26" height="26"
                                                viewBox="0 0 26 26">
                            <g fill="#fff" stroke="#367eff" stroke-width="6">
                                <circle cx="13" cy="13" r="13" stroke="none"></circle>
                                <circle cx="13" cy="13" r="10" fill="none"></circle>
                            </g>
                        </svg>
                    </div>
                    <div class="__inner">
                        <div class="__title __img">
                            <span class="__icon_i">
                            ${generateCentairLogo()}

                            </span>${data.tab.schedule_item.centrair.title}
                        </div>
                        <div class="__text">${data.tab.schedule_item.centrair.item}</div>
                    </div>
                </div>
                <div class="__right_box_list">
                    <div class="__icon __h">
                    ${generateHuix()}

                    </div>
                    <div class="__inner">
                        <div class="__title">${data.tab.schedule_item.hannda.title}</div>
                        <div class="__text"><br></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="schedule_item s2 arrow2">
        <div class="__left">
            <span>40min</span>
        </div>
        <div class="__right">
            <div class="__icon __img">
                <svg
                    xmlns="http://www.w3.org/2000/svg" width="34" height="34"
                                        viewBox="0 0 34 34">
                    <g transform="translate(-409 -5486)">
                        <g transform="translate(413 5490)" fill="#367eff" stroke="#fff"
                                                stroke-width="4">
                            <circle cx="13" cy="13" r="13" stroke="none"></circle>
                            <circle cx="13" cy="13" r="15" fill="none"></circle>
                        </g>
                        <path
                                                d="M18.154,82.278a.31.31,0,0,1-.089.23l-3.216,3.216a.324.324,0,0,1-.549-.23V83.567H11.725a2.462,2.462,0,0,0-.874.151,1.987,1.987,0,0,0-.694.452,4.075,4.075,0,0,0-.51.616,8.136,8.136,0,0,0-.452.778q-.322.626-.783,1.718c-.194.441-.36.815-.5,1.116s-.32.652-.543,1.056a8.488,8.488,0,0,1-.641,1,8.253,8.253,0,0,1-.746.835,4.1,4.1,0,0,1-.9.687,5.042,5.042,0,0,1-1.069.423,4.836,4.836,0,0,1-1.288.164H.474a.307.307,0,0,1-.32-.317v-1.93A.307.307,0,0,1,.474,90h2.25a2.455,2.455,0,0,0,.876-.151,1.988,1.988,0,0,0,.693-.452,4.027,4.027,0,0,0,.511-.616,8.137,8.137,0,0,0,.452-.778c.215-.415.475-.989.783-1.718.193-.441.36-.814.5-1.116s.32-.652.543-1.056a8.579,8.579,0,0,1,.641-1,8.138,8.138,0,0,1,.745-.835,4.136,4.136,0,0,1,.9-.688,5.04,5.04,0,0,1,1.07-.423A4.8,4.8,0,0,1,11.725,81H14.3V79.071a.307.307,0,0,1,.32-.317.374.374,0,0,1,.241.1l3.207,3.2a.289.289,0,0,1,.089.226Zm-11.311.974A18.837,18.837,0,0,0,5.468,86c-.148-.3-.269-.542-.372-.729a6.652,6.652,0,0,0-.408-.639,2.887,2.887,0,0,0-.51-.569,2.356,2.356,0,0,0-1.455-.5H.477a.307.307,0,0,1-.32-.32v-1.93a.307.307,0,0,1,.318-.318H2.727a4.857,4.857,0,0,1,4.116,2.258Zm11.311,8.028a.31.31,0,0,1-.089.23l-3.216,3.217a.325.325,0,0,1-.549-.23V92.568l-.853,0c-.356,0-.626.007-.815.012s-.432,0-.734-.012a7.427,7.427,0,0,1-1.354-.158,2.674,2.674,0,0,1-.634-.186q-.3-.137-.583-.288a2.952,2.952,0,0,1-.595-.4q-.287-.257-.553-.536a5.845,5.845,0,0,1-.562-.7,20.573,20.573,0,0,0,1.368-2.744c.147.3.269.544.37.729a6.33,6.33,0,0,0,.408.639,2.907,2.907,0,0,0,.511.57,2.389,2.389,0,0,0,1.453.5H14.3v-1.93a.307.307,0,0,1,.32-.318.374.374,0,0,1,.241.1l3.2,3.2A.282.282,0,0,1,18.154,91.279Z"
                                                transform="translate(512.816 5493.846) rotate(90)" fill="#fff"></path>
                    </g>
                </svg>
            </div>
            <div class="__inner">
                <div class="__title">${data.tab.schedule_item.oogata.title}</div>
                <div class="__text">${data.tab.schedule_item.oogata.t1}</div>
                <div class="__text">${data.tab.schedule_item.oogata.t2}</div>
                <div class="__text">${data.tab.schedule_item.oogata.t3}</div>
                <div class="__text">${data.tab.schedule_item.oogata.t4}</div>
                <div class="__text">${data.tab.schedule_item.oogata.t5}</div>
                <div class="__text">${data.tab.schedule_item.oogata.t6}</div>
            </div>
        </div>
    </div>
    <div class="schedule_item s2">
        <div class="__left">
            <span>15min</span>
        </div>
        <div class="__right">
            <div class="__icon __img">
                <svg
                    xmlns="http://www.w3.org/2000/svg" width="34" height="34"
                                        viewBox="0 0 34 34">
                    <g transform="translate(-409 -5486)">
                        <g transform="translate(413 5490)" fill="#367eff" stroke="#fff"
                                                stroke-width="4">
                            <circle cx="13" cy="13" r="13" stroke="none"></circle>
                            <circle cx="13" cy="13" r="15" fill="none"></circle>
                        </g>
                        <path
                                                d="M18.154,82.278a.31.31,0,0,1-.089.23l-3.216,3.216a.324.324,0,0,1-.549-.23V83.567H11.725a2.462,2.462,0,0,0-.874.151,1.987,1.987,0,0,0-.694.452,4.075,4.075,0,0,0-.51.616,8.136,8.136,0,0,0-.452.778q-.322.626-.783,1.718c-.194.441-.36.815-.5,1.116s-.32.652-.543,1.056a8.488,8.488,0,0,1-.641,1,8.253,8.253,0,0,1-.746.835,4.1,4.1,0,0,1-.9.687,5.042,5.042,0,0,1-1.069.423,4.836,4.836,0,0,1-1.288.164H.474a.307.307,0,0,1-.32-.317v-1.93A.307.307,0,0,1,.474,90h2.25a2.455,2.455,0,0,0,.876-.151,1.988,1.988,0,0,0,.693-.452,4.027,4.027,0,0,0,.511-.616,8.137,8.137,0,0,0,.452-.778c.215-.415.475-.989.783-1.718.193-.441.36-.814.5-1.116s.32-.652.543-1.056a8.579,8.579,0,0,1,.641-1,8.138,8.138,0,0,1,.745-.835,4.136,4.136,0,0,1,.9-.688,5.04,5.04,0,0,1,1.07-.423A4.8,4.8,0,0,1,11.725,81H14.3V79.071a.307.307,0,0,1,.32-.317.374.374,0,0,1,.241.1l3.207,3.2a.289.289,0,0,1,.089.226Zm-11.311.974A18.837,18.837,0,0,0,5.468,86c-.148-.3-.269-.542-.372-.729a6.652,6.652,0,0,0-.408-.639,2.887,2.887,0,0,0-.51-.569,2.356,2.356,0,0,0-1.455-.5H.477a.307.307,0,0,1-.32-.32v-1.93a.307.307,0,0,1,.318-.318H2.727a4.857,4.857,0,0,1,4.116,2.258Zm11.311,8.028a.31.31,0,0,1-.089.23l-3.216,3.217a.325.325,0,0,1-.549-.23V92.568l-.853,0c-.356,0-.626.007-.815.012s-.432,0-.734-.012a7.427,7.427,0,0,1-1.354-.158,2.674,2.674,0,0,1-.634-.186q-.3-.137-.583-.288a2.952,2.952,0,0,1-.595-.4q-.287-.257-.553-.536a5.845,5.845,0,0,1-.562-.7,20.573,20.573,0,0,0,1.368-2.744c.147.3.269.544.37.729a6.33,6.33,0,0,0,.408.639,2.907,2.907,0,0,0,.511.57,2.389,2.389,0,0,0,1.453.5H14.3v-1.93a.307.307,0,0,1,.32-.318.374.374,0,0,1,.241.1l3.2,3.2A.282.282,0,0,1,18.154,91.279Z"
                                                transform="translate(512.816 5493.846) rotate(90)" fill="#fff"></path>
                    </g>
                </svg>
            </div>
            <div class="__inner">
                <div class="__title">${data.tab.schedule_item.ichinomiya.title}</div>
                <div class="__text">&nbsp;</div>
            </div>
        </div>
    </div>
    <div class="schedule_item s2 wrap">
        <div class="__left">
            <span>20min</span>
        </div>
   ${generateCollapse(data.tab.schedule_item.kagami, general)}
                            <div class="schedule_item s2 null">
                                <div class="__left">
                                    <span></span>
                                </div>
                                <div class="__right">
                                    <div class="__icon __img __dashed">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg" width="34" height="34"
                                        viewBox="0 0 34 34">
                                            <g transform="translate(4 4)" fill="#367eff" stroke="#fff" stroke-width="4">
                                                <circle cx="13" cy="13" r="13" stroke="none"></circle>
                                                <circle cx="13" cy="13" r="15" fill="none"></circle>
                                            </g>
                                        </svg>
                                    </div>
                                    <div class="__inner">
                                        <div class="__title">${data.tab.schedule_item.tokaijidou.title}</div>
                                        <div class="__text">&nbsp;</div>
                                    </div>
                                </div>
                            </div>
                            <div class="schedule_item s2 null">
                                <div class="__left">
                                    <span></span>
                                </div>
                                <div class="__right">
                                    <div class="__icon __h __dashed">
                                    ${generateHuix()}

                                    </div>
                                    <div class="__inner">
                                        <div class="__title __normal">${data.tab.schedule_item.mino.title}</div>
                                        <div class="__text">&nbsp;</div>
                                    </div>
                                </div>
                            </div>
                            <div class="schedule_item s2 wrap xnull">
                                <div class="__left">
                                    <span></span>
                                </div>
                                ${generateCollapse(data.tab.schedule_item.kannjou, general)}


    `;
    document.querySelector('#drive').innerHTML += content;

}
async function appendBlock1(data, general) {


    document.querySelector('.taC.map_image img').src = data.map;
    let content = `
<div class="tab_inner">
<p class="title">${data.title}</p>
<div class="schedule_wrap">
    <div class="schedule_item s1">
        <div class="__left">
            <span>30min</span>
        </div>
        <div class="__right">
            <div class="__right_box">
                <div class="__right_box_list">
                    <div class="__icon">
                        <svg
                            xmlns="http://www.w3.org/2000/svg" width="26" height="26"
                                                viewBox="0 0 26 26">
                            <g fill="#fff" stroke="#367eff" stroke-width="6">
                                <circle cx="13" cy="13" r="13" stroke="none" />
                                <circle cx="13" cy="13" r="10" fill="none" />
                            </g>
                        </svg>
                    </div>
                    <div class="__inner">
                        <div class="__title __img">
                            <span class="__icon_i">
                            ${generateCentairLogo()}

                            </span>${data.tab.schedule_item.centrair.title}
                        </div>
                        <div class="__text">${data.tab.schedule_item.centrair.item}</div>
                    </div>
                </div>
                <div class="__right_box_list">
                    <div class="__icon __h">
									${generateHuix()}

                    </div>
                    <div class="__inner">
                        <div class="__title">${data.tab.schedule_item.hannda.title}</div>
                        <div class="__text">${data.tab.schedule_item.hannda.item}</div>
                    </div>
                </div>
            </div>
            <div class="__right_box_list"></div>
        </div>
    </div>
    <div class="schedule_item s2 special open">
        <div class="__left">
            <span>40min</span>
        </div>
        <div class="__right">
            <div class="__icon __img">
                <svg
                    xmlns="http://www.w3.org/2000/svg" width="34" height="34"
                                        viewBox="0 0 34 34">
                    <g transform="translate(-409 -5486)">
                        <g transform="translate(413 5490)" fill="#367eff" stroke="#fff"
                                                stroke-width="4">
                            <circle cx="13" cy="13" r="13" stroke="none" />
                            <circle cx="13" cy="13" r="15" fill="none" />
                        </g>
                        <path
                                                d="M18.154,82.278a.31.31,0,0,1-.089.23l-3.216,3.216a.324.324,0,0,1-.549-.23V83.567H11.725a2.462,2.462,0,0,0-.874.151,1.987,1.987,0,0,0-.694.452,4.075,4.075,0,0,0-.51.616,8.136,8.136,0,0,0-.452.778q-.322.626-.783,1.718c-.194.441-.36.815-.5,1.116s-.32.652-.543,1.056a8.488,8.488,0,0,1-.641,1,8.253,8.253,0,0,1-.746.835,4.1,4.1,0,0,1-.9.687,5.042,5.042,0,0,1-1.069.423,4.836,4.836,0,0,1-1.288.164H.474a.307.307,0,0,1-.32-.317v-1.93A.307.307,0,0,1,.474,90h2.25a2.455,2.455,0,0,0,.876-.151,1.988,1.988,0,0,0,.693-.452,4.027,4.027,0,0,0,.511-.616,8.137,8.137,0,0,0,.452-.778c.215-.415.475-.989.783-1.718.193-.441.36-.814.5-1.116s.32-.652.543-1.056a8.579,8.579,0,0,1,.641-1,8.138,8.138,0,0,1,.745-.835,4.136,4.136,0,0,1,.9-.688,5.04,5.04,0,0,1,1.07-.423A4.8,4.8,0,0,1,11.725,81H14.3V79.071a.307.307,0,0,1,.32-.317.374.374,0,0,1,.241.1l3.207,3.2a.289.289,0,0,1,.089.226Zm-11.311.974A18.837,18.837,0,0,0,5.468,86c-.148-.3-.269-.542-.372-.729a6.652,6.652,0,0,0-.408-.639,2.887,2.887,0,0,0-.51-.569,2.356,2.356,0,0,0-1.455-.5H.477a.307.307,0,0,1-.32-.32v-1.93a.307.307,0,0,1,.318-.318H2.727a4.857,4.857,0,0,1,4.116,2.258Zm11.311,8.028a.31.31,0,0,1-.089.23l-3.216,3.217a.325.325,0,0,1-.549-.23V92.568l-.853,0c-.356,0-.626.007-.815.012s-.432,0-.734-.012a7.427,7.427,0,0,1-1.354-.158,2.674,2.674,0,0,1-.634-.186q-.3-.137-.583-.288a2.952,2.952,0,0,1-.595-.4q-.287-.257-.553-.536a5.845,5.845,0,0,1-.562-.7,20.573,20.573,0,0,0,1.368-2.744c.147.3.269.544.37.729a6.33,6.33,0,0,0,.408.639,2.907,2.907,0,0,0,.511.57,2.389,2.389,0,0,0,1.453.5H14.3v-1.93a.307.307,0,0,1,.32-.318.374.374,0,0,1,.241.1l3.2,3.2A.282.282,0,0,1,18.154,91.279Z"
                                                transform="translate(512.816 5493.846) rotate(90)" fill="#fff" />
                    </g>
                </svg>
            </div>
            <div class="__inner">
                <div class="__title">${data.tab.schedule_item.oogata.title}</div>
                <div class="__text">${data.tab.schedule_item.oogata.t1}</div>
                <div class="__text">${data.tab.schedule_item.oogata.t2}</div>
                <div class="__text">${data.tab.schedule_item.oogata.t3}</div>
            </div>
        </div>
    </div>
    <div class="schedule_item s2 null">
        <div class="__left">
            <span></span>
        </div>
        <div class="__right">
            <div class="__icon __h">
                <svg
                    xmlns="http://www.w3.org/2000/svg" width="30" height="16.995"
                                        viewBox="0 0 30 16.995">
                    <path
                                            d="M8093.875,554.995l6.991-8.5-6.991-8.5h5.133l6.993,8.5-6.993,8.5Zm-8.937,0,6.991-8.5-6.991-8.5h5.133l6.993,8.5-6.993,8.5Zm-8.937,0,6.991-8.5L8076,538h5.133l6.993,8.5-6.993,8.5Z"
                                            transform="translate(-8076.001 -538)" fill="#367eff" />
                </svg>
            </div>
            <div class="__inner">
                <div class="__title __huix">${data.tab.schedule_item.oogata.huix1}</div>
                <div class="__text">&nbsp;</div>
            </div>
        </div>
    </div>
    <div class="schedule_item s2 null">
        <div class="__left">
            <span></span>
        </div>
        <div class="__right">
            <div class="__icon __h">
            ${generateHuix()}

            </div>
            <div class="__inner">
                <div class="__title __huix">${data.tab.schedule_item.oogata.huixi2}</div>
                <div class="__text">&nbsp;</div>
            </div>
        </div>
    </div>
    <div class="schedule_item s2 wrap h_text arrow3">
        <div class="__left">
            <span>20min</span>
        </div>
 ${generateCollapse(data.tab.schedule_item.komaki, general)}
    <div class="schedule_item s2 dk">
        <div class="__left">
            <span>25min</span>
        </div>
        <div class="__right">
            <div class="__icon __h">
            ${generateHuix()}

            </div>
            <div class="__inner">
                <div class="__title __huix">${data.tab.schedule_item.komaki.huix1}</div>
                <div class="__text">${data.tab.schedule_item.komaki.text1}</div>
            </div>
        </div>
    </div>
    <div class="schedule_item s2">
        <div class="__left">
            <span></span>
        </div>
        <div class="__right">
            <div class="__icon __h">
            ${generateHuix()}

            </div>
            <div class="__inner">
                <div class="__title __huix">${data.tab.schedule_item.komaki.huix2}</div>
                <div class="__text">&nbsp;</div>
            </div>
        </div>
    </div>
    <div class="schedule_item s2 wrap">
        <div class="__left">
            <span></span>
        </div>
       ${generateCollapse(data.tab.schedule_item.chuou, general)}
    </div>
</div>
</div>
    `;

    document.querySelector('#drive').innerHTML += content;
}

function appendTop(data) {
    document.querySelector('h2.area').innerHTML = `<span>${data.title}</span><span class="__title_smail">${data.small_title}</span>`;
}

function appendBoxInfo(data) {
    let list = '';
    data.forEach(x => {
        list += `
        <div class="__body_list">
        <div class="__time">${x.time}</div>
        <div class="__star"></div>
        <div class="__body_wrap">
            <div class="__body_title">${x.title}</div>
            <div class="__image">
                <img src="${x.img}" />
            </div>
        </div>
        </div>
`
    });

    return list;
}

function generateHuix() {
    return `  <svg
    xmlns="http://www.w3.org/2000/svg" width="24.987" height="28"viewBox="0 0 24.987 28"><path d="M28.154,84.236a.483.483,0,0,1-.139.358l-5,5a.5.5,0,0,1-.854-.358v-3H18.153a3.83,3.83,0,0,0-1.36.235,3.091,3.091,0,0,0-1.08.7,6.34,6.34,0,0,0-.793.959,12.657,12.657,0,0,0-.7,1.21q-.5.975-1.219,2.673c-.3.686-.56,1.268-.773,1.736s-.5,1.015-.845,1.642a13.2,13.2,0,0,1-1,1.561,12.835,12.835,0,0,1-1.16,1.3,6.37,6.37,0,0,1-1.407,1.069,7.84,7.84,0,0,1-1.662.659,7.524,7.524,0,0,1-2,.255H.652a.477.477,0,0,1-.5-.493v-3a.477.477,0,0,1,.5-.5h3.5a3.819,3.819,0,0,0,1.362-.235,3.091,3.091,0,0,0,1.078-.7,6.262,6.262,0,0,0,.8-.959,12.658,12.658,0,0,0,.7-1.21c.334-.645.739-1.539,1.219-2.673.3-.686.56-1.266.773-1.736s.5-1.015.845-1.642a13.346,13.346,0,0,1,1-1.559,12.662,12.662,0,0,1,1.158-1.3,6.434,6.434,0,0,1,1.407-1.071,7.84,7.84,0,0,1,1.665-.659,7.472,7.472,0,0,1,2-.255h4v-3a.477.477,0,0,1,.5-.493.582.582,0,0,1,.374.157l4.989,4.973a.45.45,0,0,1,.139.352Zm-17.6,1.514a29.3,29.3,0,0,0-2.139,4.268c-.231-.47-.419-.842-.578-1.134a10.35,10.35,0,0,0-.634-.995,4.49,4.49,0,0,0-.793-.885,3.665,3.665,0,0,0-2.263-.773H.657a.477.477,0,0,1-.5-.5v-3a.477.477,0,0,1,.5-.5h3.5a7.556,7.556,0,0,1,6.4,3.513Zm17.6,12.487a.483.483,0,0,1-.139.358l-5,5a.505.505,0,0,1-.854-.358v-3l-1.326.007c-.553.007-.975.011-1.268.018s-.672,0-1.143-.018A11.55,11.55,0,0,1,16.316,100a4.161,4.161,0,0,1-.986-.289q-.459-.213-.907-.448a4.593,4.593,0,0,1-.925-.623q-.446-.4-.86-.833a9.094,9.094,0,0,1-.874-1.084,32,32,0,0,0,2.128-4.268c.229.47.419.847.576,1.134a9.845,9.845,0,0,0,.634.995,4.522,4.522,0,0,0,.8.887,3.717,3.717,0,0,0,2.26.773h4v-3a.477.477,0,0,1,.5-.5.582.582,0,0,1,.374.157l4.985,4.985A.438.438,0,0,1,28.154,98.238Z"transform="translate(103.74 -0.155) rotate(90)"></path></svg>`;
}