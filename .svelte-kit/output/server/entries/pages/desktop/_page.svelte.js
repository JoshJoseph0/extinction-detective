import { d as escape_html, i as ensure_array_like, l as attr } from "../../../chunks/server2.js";
import "../../../chunks/auth-client.js";
import "../../../chunks/navigation.js";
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
				icon: "/images/icons/mail.svg"
			},
			{
				id: "planet-scan",
				name: "Planet Scan",
				icon: "/images/icons/planet-scan.svg"
			},
			{
				id: "messaging",
				name: "Survivor Messaging",
				icon: "/images/icons/comms.svg"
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