import { d as escape_html, i as ensure_array_like, l as attr, n as attr_style, o as stringify, r as derived } from "./server2.js";
import "./navigation.js";
import "./auth-client.js";
import "./index-server.js";
// src/lib/animation/AfterlightAnimation.svelte
function AfterlightAnimation($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { name = "idle", alt = "", width = 240, animated = true } = $$props;
		const size = derived(() => typeof width === "number" ? `${width}px` : width);
		const folder = "/animations/afterlight";
		const visible = derived(() => ({
			name,
			animated
		}));
		$$renderer.push(`<span class="animation svelte-h0ud04"${attr_style("", { width: size() })}><!---->`);
		$$renderer.push(`<picture class="svelte-h0ud04"><source media="(prefers-reduced-motion: reduce)"${attr("srcset", `${folder}/${visible().name}-still.svg`)}/> <img${attr("src", `${folder}/${visible().name}${visible().animated ? "" : "-still"}.svg`)}${attr("alt", alt)} decoding="async" class="svelte-h0ud04"/></picture>`);
		$$renderer.push(`<!----></span>`);
	});
}
// src/lib/applications/login/SystemHelp.svelte
function SystemHelp($$renderer, $$props) {
	let { onBack } = $$props;
	$$renderer.push(`<main class="help-screen"><h1>System Help</h1> <button type="button">Return to login</button></main>`);
}
// src/lib/applications/login/AccessPanel.svelte
function AccessPanel($$renderer, $$props) {
	let useremail = "";
	let isSubmitting = false;
	let { onBack } = $$props;
	$$renderer.push(`<!--[-1--><div class="access-screen svelte-y644lh"><div class="window svelte-y644lh"><div class="title-bar svelte-y644lh">Afterlight Sign Up System</div> <div class="window-main svelte-y644lh"><div class="content svelte-y644lh"><h2 class="svelte-y644lh">Welcome, New Investigator.</h2> <p class="svelte-y644lh">Please identify yourself.</p> <form class="svelte-y644lh"><label for="useremail">Enter your real email:</label> <input id="useremail" type="email"${attr("value", useremail)} autocomplete="email" required="" class="svelte-y644lh"/> `);
	$$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--> <button type="submit"${attr("disabled", isSubmitting, true)} class="svelte-y644lh">${escape_html("Get Access")}</button></form> <button type="button" class="svelte-y644lh">Return to login</button></div></div> <div class="status svelte-y644lh"><h3 class="svelte-y644lh">System Status: ONLINE</h3> <h3 class="svelte-y644lh">Research Net: CONNECTED</h3></div></div></div>`);
	$$renderer.push(`<!--]-->`);
}
// src/lib/animation/SignInGlitch.svelte
function SignInGlitch($$renderer) {
	const lines = [
		{
			y: 22.22,
			width: 18.75,
			color: "#056344",
			delay: 0,
			jump: 12
		},
		{
			y: 33.33,
			width: 31.25,
			color: "#F9A638",
			delay: 70,
			jump: -10
		},
		{
			y: 44.44,
			width: 37.5,
			color: "#308F97",
			delay: 120,
			jump: 15
		},
		{
			y: 55.56,
			width: 21.875,
			color: "#80204F",
			delay: 50,
			jump: -18
		},
		{
			y: 66.67,
			width: 28.125,
			color: "#91BF44",
			delay: 180,
			jump: -7
		},
		{
			y: 77.78,
			width: 25,
			color: "#BE1E38",
			delay: 240,
			jump: -20
		}
	];
	$$renderer.push(`<div class="boot-lines svelte-1yapckr" aria-hidden="true"><!--[-->`);
	const each_array = ensure_array_like(lines);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let line = each_array[$$index];
		$$renderer.push(`<div class="stripe svelte-1yapckr"${attr_style(` --y: ${stringify(line.y)}%; --w: ${stringify(line.width)}%; --c: ${stringify(line.color)}; --d: ${stringify(line.delay)}ms; --jump: ${stringify(line.jump)}vw; `)}></div>`);
	}
	$$renderer.push(`<!--]--></div>`);
}
// src/lib/applications/login/LoginScreen.svelte
function LoginScreen($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let username = "";
		let accessCode = "";
		let showSystemHelp = false;
		let showAccess = false;
		let loading = false;
		const mascotAnimation = derived(() => "idle");
		const mascotDescription = derived(() => "Mr Planet waiting to welcome you");
		$$renderer.push(`<div id="welcome"><h1>WELCOME</h1></div> <div>`);
		SignInGlitch($$renderer, {});
		$$renderer.push(`<!----> `);
		if (showSystemHelp) {
			$$renderer.push("<!--[0-->");
			SystemHelp($$renderer, { onBack: () => showSystemHelp = false });
		} else if (showAccess) {
			$$renderer.push("<!--[1-->");
			AccessPanel($$renderer, { onBack: () => showAccess = false });
		} else {
			$$renderer.push(`<!--[-1--><form class="svelte-9mks5w"><input id="username"${attr("value", username)} autocomplete="username"${attr("aria-invalid", void 0)}${attr("aria-describedby", void 0)} required="" class="svelte-9mks5w"/> <input id="access-code"${attr("value", accessCode)} autocomplete="off"${attr("aria-invalid", void 0)}${attr("aria-describedby", void 0)} required="" class="svelte-9mks5w"/> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div><button type="submit"${attr("disabled", loading, true)} class="svelte-9mks5w">${escape_html("Log In")}</button> <button type="button" class="svelte-9mks5w">System Help</button> <button type="button" class="svelte-9mks5w">Get Access</button> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div></form> <div class="brand-panel svelte-9mks5w"><div class="login-mascot svelte-9mks5w">`);
			AfterlightAnimation($$renderer, {
				name: mascotAnimation(),
				alt: mascotDescription(),
				width: "100%"
			});
			$$renderer.push(`<!----></div></div> <div class="status svelte-9mks5w"><h3 class="svelte-9mks5w">System Status: ONLINE</h3> <h3 class="svelte-9mks5w">Research Net : CONNECTED</h3></div>`);
		}
		$$renderer.push(`<!--]--></div>`);
	});
}
export { AfterlightAnimation as n, LoginScreen as t };

//# sourceMappingURL=LoginScreen.js.map