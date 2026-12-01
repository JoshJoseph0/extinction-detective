import { d as attr, o as ensure_array_like, p as escape_html } from "../../../chunks/server2.js";
import "../../../chunks/auth-client.js";
import "../../../chunks/navigation.js";
// src/lib/assets/icons/comms.svg?url
var comms_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='84'%20height='84'%20viewBox='0%200%2084%2084'%3e%3cdefs%3e%3clinearGradient%20id='tile'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20stop-color='%23152342'/%3e%3cstop%20offset='1'%20stop-color='%2303091D'/%3e%3c/linearGradient%3e%3clinearGradient%20id='edge'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20stop-color='%238CDCee'%20stop-opacity='.65'/%3e%3cstop%20offset='1'%20stop-color='%235792B0'%20stop-opacity='.22'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20x='.7'%20y='.7'%20width='82.6'%20height='82.6'%20rx='18'%20fill='url(%23tile)'%20stroke='url(%23edge)'%20stroke-width='1.4'/%3e%3cg%20transform='translate(18%2018)'%20fill='none'%20stroke='%23A8EAFF'%20stroke-width='2.6'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M8%2011c-1%2015%209%2026%2024%2027L8%2011Z'%20fill='%23A8EAFF'%20fill-opacity='.15'/%3e%3cpath%20d='m8%2011%2024%2027M20%2025%2032%2013m-9%2021-5%207h16m1-29a9%209%200%200%201%209%209m-9-16a16%2016%200%200%201%2016%2016'%20transform='translate(-2%200)'/%3e%3ccircle%20cx='30'%20cy='13'%20r='2.5'%20fill='%23A8EAFF'%20stroke='none'/%3e%3c/g%3e%3c/svg%3e";
// src/lib/assets/icons/mail.svg?url
var mail_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='84'%20height='84'%20viewBox='0%200%2084%2084'%3e%3cdefs%3e%3clinearGradient%20id='tile'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20stop-color='%23152342'/%3e%3cstop%20offset='1'%20stop-color='%2303091D'/%3e%3c/linearGradient%3e%3clinearGradient%20id='edge'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20stop-color='%238CDCee'%20stop-opacity='.65'/%3e%3cstop%20offset='1'%20stop-color='%235792B0'%20stop-opacity='.22'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20x='.7'%20y='.7'%20width='82.6'%20height='82.6'%20rx='18'%20fill='url(%23tile)'%20stroke='url(%23edge)'%20stroke-width='1.4'/%3e%3cg%20transform='translate(18%2018)'%20fill='none'%20stroke='%23A8EAFF'%20stroke-width='2.6'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='6'%20y='11'%20width='36'%20height='26'%20rx='2'/%3e%3cpath%20d='m7%2012%2017%2014%2017-14M7%2036l12-13m22%2013L29%2023'/%3e%3c/g%3e%3c/svg%3e";
// src/lib/assets/icons/planet-scan.svg?url
var planet_scan_default = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='84'%20height='84'%20viewBox='0%200%2084%2084'%3e%3cdefs%3e%3clinearGradient%20id='tile'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20stop-color='%23152342'/%3e%3cstop%20offset='1'%20stop-color='%2303091D'/%3e%3c/linearGradient%3e%3clinearGradient%20id='edge'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20stop-color='%238CDCee'%20stop-opacity='.65'/%3e%3cstop%20offset='1'%20stop-color='%235792B0'%20stop-opacity='.22'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20x='.7'%20y='.7'%20width='82.6'%20height='82.6'%20rx='18'%20fill='url(%23tile)'%20stroke='url(%23edge)'%20stroke-width='1.4'/%3e%3cg%20transform='translate(18%2018)'%20fill='none'%20stroke='%23A8EAFF'%20stroke-width='2.6'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='24'%20cy='24'%20r='16'/%3e%3cellipse%20cx='24'%20cy='24'%20rx='7.5'%20ry='16'/%3e%3cpath%20d='M8%2024H40M12%2015h24M12%2033h24M24%203v5m0%2032v5M3%2024h5m32%200h5'/%3e%3ccircle%20cx='32'%20cy='17'%20r='2.5'%20fill='%23A8EAFF'%20stroke='none'/%3e%3c/g%3e%3c/svg%3e";
// src/lib/applications/desktop/DesktopIcon.svelte
function DesktopIcon($$renderer, $$props) {
	let { name, icon, onOpen } = $$props;
	$$renderer.push(`<button class="desktop-icon svelte-1qq23nl"><img${attr("src", icon)} alt="" class="svelte-1qq23nl"/> <span class="svelte-1qq23nl">${escape_html(name)}</span></button>`);
}
// src/lib/applications/desktop/Desktop.svelte
function Desktop($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { userNumber } = $$props;
		const apps = [
			{
				id: "mail",
				name: "Mail",
				icon: mail_default
			},
			{
				id: "planet-scan",
				name: "Planet Scan",
				icon: planet_scan_default
			},
			{
				id: "messaging",
				name: "Survivor Messaging",
				icon: comms_default
			}
		];
		function openApp(id) {
			console.log("Opening:", id);
		}
		const now = /* @__PURE__ */ new Date();
		$$renderer.push(`<main class="desktop svelte-q7n9xk"><header class="svelte-q7n9xk"></header> <div class="desktop-icons svelte-q7n9xk"><!--[-->`);
		const each_array = ensure_array_like(apps);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let app = each_array[$$index];
			DesktopIcon($$renderer, {
				name: app.name,
				icon: app.icon,
				onOpen: () => openApp(app.id)
			});
		}
		$$renderer.push(`<!--]--></div> <footer class="svelte-q7n9xk"><p><time${attr("datetime", now.toISOString())}>${escape_html(now.toLocaleTimeString())}</time></p> <p>${escape_html(now.toLocaleDateString())}</p></footer></main>`);
	});
}
// src/routes/desktop/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data } = $$props;
		Desktop($$renderer, { userNumber: data.userNumber });
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map