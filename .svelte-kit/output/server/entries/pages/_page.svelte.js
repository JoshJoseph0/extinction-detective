import { t as attr_class } from "../../chunks/server2.js";
import { t as onDestroy } from "../../chunks/index-server.js";
import { n as AfterlightAnimation, t as LoginScreen } from "../../chunks/LoginScreen.js";
// src/lib/animation/BootSequence.svelte
function BootSequence($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { onComplete, onEnter = () => {} } = $$props;
		onDestroy(() => {});
		$$renderer.push(`<div${attr_class("boot-shell svelte-kd49xp", void 0, { "entering": false })}><div class="crt-background svelte-kd49xp" aria-hidden="true"></div> <div class="boot-content svelte-kd49xp">`);
		$$renderer.push(`<!--[0--><div class="power-screen svelte-kd49xp"><div class="logo-animation svelte-kd49xp">`);
		AfterlightAnimation($$renderer, {
			name: "loading-wordmark",
			alt: "Mr. Planet loading",
			width: 520
		});
		$$renderer.push(`<!----></div> <h1 style="font-size: 3rem;" class="svelte-kd49xp">Welcome, Investigator</h1> <button class="svelte-kd49xp">POWER ON</button> <aside class="mr-planet svelte-kd49xp" aria-label="Mr Planet's welcome"><div class="speech-bubble svelte-kd49xp">Welcome, Investigator.<br class="svelte-kd49xp"/>For the best experience, use headphones and go full screen.</div> `);
		AfterlightAnimation($$renderer, {
			name: "talking",
			alt: "Mr Planet talking",
			width: "100%"
		});
		$$renderer.push(`<!----></aside></div>`);
		$$renderer.push(`<!--]--></div> <div class="tv-static svelte-kd49xp" aria-hidden="true"></div> <div class="scanlines svelte-kd49xp" aria-hidden="true"></div></div>`);
	});
}
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let bootComplete = false;
		let loginVisible = false;
		if (loginVisible) {
			$$renderer.push(`<!--[0--><div${attr_class("login-reveal svelte-1uha8ag", void 0, { "transitioning": !bootComplete })}>`);
			LoginScreen($$renderer, {});
			$$renderer.push(`<!----></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (!bootComplete) {
			$$renderer.push("<!--[0-->");
			BootSequence($$renderer, {
				onEnter: () => loginVisible = true,
				onComplete: () => bootComplete = true
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map