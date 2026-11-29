import { l as escape_html, n as attr_style, r as derived, s as attr, t as attr_class } from "../../chunks/server2.js";
import { t as onDestroy } from "../../chunks/index-server.js";
import "../../chunks/navigation.js";
import "../../chunks/auth-client.js";
// src/lib/components/AfterlightAnimation.svelte
function AfterlightAnimation($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { name = "idle", alt = "", width = 240, animated = true } = $$props;
		const size = derived(() => typeof width === "number" ? `${width}px` : width);
		const folder = "/animations/afterlight";
		const visible = derived(() => ({
			name,
			animated
		}));
		$$renderer.push(`<span class="animation svelte-1nh2ps4"${attr_style("", { width: size() })}><!---->`);
		$$renderer.push(`<picture class="svelte-1nh2ps4"><source media="(prefers-reduced-motion: reduce)"${attr("srcset", `${folder}/${visible().name}-still.svg`)}/> <img${attr("src", `${folder}/${visible().name}${visible().animated ? "" : "-still"}.svg`)}${attr("alt", alt)} decoding="async" class="svelte-1nh2ps4"/></picture>`);
		$$renderer.push(`<!----></span>`);
	});
}
// src/lib/components/startup/BootSequence.svelte
function BootSequence($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { onComplete, onEnter = () => {} } = $$props;
		onDestroy(() => {});
		$$renderer.push(`<div${attr_class("boot-shell svelte-1v9hpqx", void 0, { "entering": false })}><div class="crt-background svelte-1v9hpqx" aria-hidden="true"></div> <div class="boot-content svelte-1v9hpqx">`);
		$$renderer.push(`<!--[0--><div class="power-screen svelte-1v9hpqx"><div class="logo-animation svelte-1v9hpqx">`);
		AfterlightAnimation($$renderer, {
			name: "loading-wordmark",
			alt: "Mr. Planet loading",
			width: 520
		});
		$$renderer.push(`<!----></div> <h1 style="font-size: 3rem;" class="svelte-1v9hpqx">Welcome, Investigator</h1> <button class="svelte-1v9hpqx">POWER ON</button> <aside class="mr-planet svelte-1v9hpqx" aria-label="Mr Planet's welcome"><div class="speech-bubble svelte-1v9hpqx">Welcome, Investigator.<br class="svelte-1v9hpqx"/>For the best experience, use headphones and go full screen.</div> `);
		AfterlightAnimation($$renderer, {
			name: "talking",
			alt: "Mr Planet talking",
			width: "100%"
		});
		$$renderer.push(`<!----></aside></div>`);
		$$renderer.push(`<!--]--></div> <div class="tv-static svelte-1v9hpqx" aria-hidden="true"></div> <div class="scanlines svelte-1v9hpqx" aria-hidden="true"></div></div>`);
	});
}
// src/lib/components/startup/SystemHelp.svelte
function SystemHelp($$renderer, $$props) {
	let { onBack } = $$props;
	$$renderer.push(`<main class="help-screen"><h1>System Help</h1> <button type="button">Return to login</button></main>`);
}
// src/lib/components/startup/Access.svelte
function Access($$renderer, $$props) {
	let useremail = "";
	let isSubmitting = false;
	let { onBack } = $$props;
	$$renderer.push(`<!--[-1--><div class="access-screen svelte-1f8hbeo"><div class="window svelte-1f8hbeo"><div class="title-bar svelte-1f8hbeo">Afterlight Sign Up System</div> <div class="window-main svelte-1f8hbeo"><div class="content svelte-1f8hbeo"><h2 class="svelte-1f8hbeo">Welcome, New Investigator.</h2> <p class="svelte-1f8hbeo">Please identify yourself.</p> <form class="svelte-1f8hbeo"><label for="useremail">Enter your real email:</label> <input id="useremail" type="email"${attr("value", useremail)} autocomplete="email" required="" class="svelte-1f8hbeo"/> `);
	$$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--> <button type="submit"${attr("disabled", isSubmitting, true)} class="svelte-1f8hbeo">${escape_html("Get Access")}</button></form> <button type="button" class="svelte-1f8hbeo">Return to login</button></div></div> <div class="status svelte-1f8hbeo"><h3 class="svelte-1f8hbeo">System Status: ONLINE</h3> <h3 class="svelte-1f8hbeo">Research Net: CONNECTED</h3></div></div></div>`);
	$$renderer.push(`<!--]-->`);
}
// src/lib/components/LoginScreen.svelte
function LoginScreen($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let username = "";
		let accessCode = "";
		let showSystemHelp = false;
		let showAccess = false;
		let loading = false;
		const mascotAnimation = derived(() => "idle");
		const mascotDescription = derived(() => "Mr Planet waiting to welcome you");
		$$renderer.push(`<div class="desktop svelte-2jpsc9"><div class="login-static svelte-2jpsc9" aria-hidden="true"><span class="svelte-2jpsc9"></span><span class="svelte-2jpsc9"></span><span class="svelte-2jpsc9"></span></div> `);
		if (showSystemHelp) {
			$$renderer.push("<!--[0-->");
			SystemHelp($$renderer, { onBack: () => showSystemHelp = false });
		} else if (showAccess) {
			$$renderer.push("<!--[1-->");
			Access($$renderer, { onBack: () => showAccess = false });
		} else {
			$$renderer.push(`<!--[-1--><div class="window svelte-2jpsc9"><div class="title-bar svelte-2jpsc9">Afterlight System Login</div> <div class="window-main svelte-2jpsc9"><div class="content svelte-2jpsc9"><h2 class="svelte-2jpsc9">Welcome, Investigator.</h2> <p>Please identify yourself.</p> <form class="svelte-2jpsc9"><label for="username">Enter Afterlight Email:</label> <input id="username"${attr("value", username)} autocomplete="username"${attr("aria-invalid", void 0)}${attr("aria-describedby", void 0)} required="" class="svelte-2jpsc9"/> <label for="access-code">Access Code:</label> <input id="access-code"${attr("value", accessCode)} autocomplete="off"${attr("aria-invalid", void 0)}${attr("aria-describedby", void 0)} required="" class="svelte-2jpsc9"/> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div><button type="submit"${attr("disabled", loading, true)} class="svelte-2jpsc9">${escape_html("Log In")}</button> <button type="button" class="svelte-2jpsc9">System Help</button> <button type="button" class="svelte-2jpsc9">Get Access</button> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div></form></div> <div class="brand-panel svelte-2jpsc9"><div class="login-mascot svelte-2jpsc9">`);
			AfterlightAnimation($$renderer, {
				name: mascotAnimation(),
				alt: mascotDescription(),
				width: "100%"
			});
			$$renderer.push(`<!----></div></div></div> <div class="status svelte-2jpsc9"><h3 class="svelte-2jpsc9">System Status: ONLINE</h3> <h3 class="svelte-2jpsc9">Research Net : CONNECTED</h3></div></div>`);
		}
		$$renderer.push(`<!--]--></div>`);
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