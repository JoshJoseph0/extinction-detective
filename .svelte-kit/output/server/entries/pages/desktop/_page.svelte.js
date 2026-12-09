import { d as attr, f as clsx, m as escape_html, o as ensure_array_like, t as attr_class } from "../../../chunks/server2.js";
import { t as authClient } from "../../../chunks/auth-client.js";
import { n as goto } from "../../../chunks/navigation.js";
// src/lib/applications/desktop/DesktopIcon.svelte
function DesktopIcon($$renderer, $$props) {
	let { name, symbol, onOpen } = $$props;
	$$renderer.push(`<button class="desktop-icon svelte-1qq23nl"><span class="cell svelte-1qq23nl" aria-hidden="true"><span${attr_class(clsx(symbol), "svelte-1qq23nl")}></span></span> <span>${escape_html(name)}</span></button>`);
}
// src/lib/applications/desktop/Taskbar.svelte
function Taskbar($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { userNumber } = $$props;
		const now = /* @__PURE__ */ new Date();
		$$renderer.push(`<footer class="taskbar svelte-1yuetci"><p class="session svelte-1yuetci">Investigator <span class="svelte-1yuetci">${escape_html(userNumber)}</span></p> <p class="date svelte-1yuetci"><time${attr("datetime", now.toISOString())}>${escape_html(now.toLocaleDateString())}</time></p> <p class="clock svelte-1yuetci"><time${attr("datetime", now.toISOString())}>${escape_html(now.toLocaleTimeString())}</time></p></footer>`);
	});
}
// src/lib/applications/desktop/Desktop.svelte
function Desktop($$renderer, $$props) {
	let { userNumber, onSignOut } = $$props;
	const apps = [
		{
			id: "mail",
			name: "Mail",
			symbol: "mail"
		},
		{
			id: "planet-scan",
			name: "Planet Scan",
			symbol: "scan"
		},
		{
			id: "messaging",
			name: "Survivor Messaging",
			symbol: "comms"
		}
	];
	function openApp(id) {
		console.log("Opening:", id);
	}
	$$renderer.push(`<main class="workstation svelte-q7n9xk"><header class="identity svelte-q7n9xk"><h1 class="svelte-q7n9xk">AFTERLIGHT</h1> <p class="svelte-q7n9xk">Planetary Recovery Division</p></header> <section class="applications svelte-q7n9xk" aria-labelledby="applications-title"><h2 id="applications-title" class="svelte-q7n9xk">APPLICATIONS</h2> <ul class="svelte-q7n9xk"><!--[-->`);
	const each_array = ensure_array_like(apps);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let app = each_array[$$index];
		$$renderer.push(`<li class="svelte-q7n9xk">`);
		DesktopIcon($$renderer, {
			name: app.name,
			symbol: app.symbol,
			onOpen: () => openApp(app.id)
		});
		$$renderer.push(`<!----></li>`);
	}
	$$renderer.push(`<!--]--></ul></section> <div class="sign-out svelte-q7n9xk">`);
	DesktopIcon($$renderer, {
		name: "Sign Out",
		symbol: "exit",
		onOpen: onSignOut
	});
	$$renderer.push(`<!----></div> <div class="recovery-mark svelte-q7n9xk" aria-hidden="true"><span class="green svelte-q7n9xk"></span> <span class="orange svelte-q7n9xk"></span> <span class="teal svelte-q7n9xk"></span> <span class="plum svelte-q7n9xk"></span> <span class="lime svelte-q7n9xk"></span></div> `);
	Taskbar($$renderer, { userNumber });
	$$renderer.push(`<!----></main>`);
}
// src/routes/desktop/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		async function logout() {
			if (data.developmentPreview) {
				await goto("/login");
				return;
			}
			const { error } = await authClient.signOut();
			if (error) throw new Error("Sign out failed");
			await goto("/login");
		}
		let { data } = $$props;
		Desktop($$renderer, {
			userNumber: data.userNumber,
			onSignOut: logout
		});
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map