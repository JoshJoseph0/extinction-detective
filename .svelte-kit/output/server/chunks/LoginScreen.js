import { d as escape_html, i as ensure_array_like, l as attr, n as attr_style, o as stringify, r as derived } from "./server2.js";
import "./navigation.js";
import "./auth-client.js";
import "./index-server.js";
// src/lib/assets/mr-planet/animations/access-denied-still.svg?url&no-inline
var access_denied_still_default = "/_app/immutable/assets/access-denied-still.COc_F663.svg";
// src/lib/assets/mr-planet/animations/access-denied.svg?url&no-inline
var access_denied_default = "/_app/immutable/assets/access-denied.DKzqzkUn.svg";
// src/lib/assets/mr-planet/animations/celebration-still.svg?url&no-inline
var celebration_still_default = "/_app/immutable/assets/celebration-still.B7OVNPdA.svg";
// src/lib/assets/mr-planet/animations/celebration.svg?url&no-inline
var celebration_default = "/_app/immutable/assets/celebration.CH87z8qs.svg";
// src/lib/assets/mr-planet/animations/fake-reassurance-still.svg?url&no-inline
var fake_reassurance_still_default = "/_app/immutable/assets/fake-reassurance-still.C2mcRqa-.svg";
// src/lib/assets/mr-planet/animations/fake-reassurance.svg?url&no-inline
var fake_reassurance_default = "/_app/immutable/assets/fake-reassurance.B0VR_Isf.svg";
// src/lib/assets/mr-planet/animations/hiding-evidence-still.svg?url&no-inline
var hiding_evidence_still_default = "/_app/immutable/assets/hiding-evidence-still.xSoScc-S.svg";
// src/lib/assets/mr-planet/animations/hiding-evidence.svg?url&no-inline
var hiding_evidence_default = "/_app/immutable/assets/hiding-evidence.D6yQeTgR.svg";
// src/lib/assets/mr-planet/animations/idle-still.svg?url&no-inline
var idle_still_default = "/_app/immutable/assets/idle-still.DJhJ_8ZG.svg";
// src/lib/assets/mr-planet/animations/idle.svg?url&no-inline
var idle_default = "/_app/immutable/assets/idle.BHWs4I5v.svg";
// src/lib/assets/mr-planet/animations/legacy-attention-still.svg?url&no-inline
var legacy_attention_still_default = "/_app/immutable/assets/legacy-attention-still.WPMqWy1P.svg";
// src/lib/assets/mr-planet/animations/legacy-attention.svg?url&no-inline
var legacy_attention_default = "/_app/immutable/assets/legacy-attention.uC5TEYYj.svg";
// src/lib/assets/mr-planet/animations/legacy-celebration-still.svg?url&no-inline
var legacy_celebration_still_default = "/_app/immutable/assets/legacy-celebration-still.DGRiXSmw.svg";
// src/lib/assets/mr-planet/animations/legacy-celebration.svg?url&no-inline
var legacy_celebration_default = "/_app/immutable/assets/legacy-celebration.BLNbOT8i.svg";
// src/lib/assets/mr-planet/animations/legacy-idle-still.svg?url&no-inline
var legacy_idle_still_default = "/_app/immutable/assets/legacy-idle-still.D580Gf-M.svg";
// src/lib/assets/mr-planet/animations/legacy-idle.svg?url&no-inline
var legacy_idle_default = "/_app/immutable/assets/legacy-idle.S3EnGC1P.svg";
// src/lib/assets/mr-planet/animations/legacy-nervous-still.svg?url&no-inline
var legacy_nervous_still_default = "/_app/immutable/assets/legacy-nervous-still.D1UmE3ko.svg";
// src/lib/assets/mr-planet/animations/legacy-nervous.svg?url&no-inline
var legacy_nervous_default = "/_app/immutable/assets/legacy-nervous.v4ZjlFud.svg";
// src/lib/assets/mr-planet/animations/legacy-system-glitch-still.svg?url&no-inline
var legacy_system_glitch_still_default = "/_app/immutable/assets/legacy-system-glitch-still.DlG_BdH1.svg";
// src/lib/assets/mr-planet/animations/legacy-system-glitch.svg?url&no-inline
var legacy_system_glitch_default = "/_app/immutable/assets/legacy-system-glitch.DAKTjMNl.svg";
// src/lib/assets/mr-planet/animations/loading-full-turn-still.svg?url&no-inline
var loading_full_turn_still_default = "/_app/immutable/assets/loading-full-turn-still.CjWrqZ0D.svg";
// src/lib/assets/mr-planet/animations/loading-full-turn.svg?url&no-inline
var loading_full_turn_default = "/_app/immutable/assets/loading-full-turn.CLDAN-ta.svg";
// src/lib/assets/mr-planet/animations/loading-wordmark-still.svg?url&no-inline
var loading_wordmark_still_default = "/_app/immutable/assets/loading-wordmark-still.DqWkQixN.svg";
// src/lib/assets/mr-planet/animations/loading-wordmark.svg?url&no-inline
var loading_wordmark_default = "/_app/immutable/assets/loading-wordmark.fywpNRs6.svg";
// src/lib/assets/mr-planet/animations/planet-front.svg?url&no-inline
var planet_front_default = "/_app/immutable/assets/planet-front.2T1UCrBv.svg";
// src/lib/assets/mr-planet/animations/planet-rear.svg?url&no-inline
var planet_rear_default = "/_app/immutable/assets/planet-rear.BfKMO8b-.svg";
// src/lib/assets/mr-planet/animations/planet-spin-still.svg?url&no-inline
var planet_spin_still_default = "/_app/immutable/assets/planet-spin-still.DnqAMUQQ.svg";
// src/lib/assets/mr-planet/animations/planet-spin.svg?url&no-inline
var planet_spin_default = "/_app/immutable/assets/planet-spin.Dp0UbGWR.svg";
// src/lib/assets/mr-planet/animations/pointing-still.svg?url&no-inline
var pointing_still_default = "/_app/immutable/assets/pointing-still.C03BanwY.svg";
// src/lib/assets/mr-planet/animations/pointing.svg?url&no-inline
var pointing_default = "/_app/immutable/assets/pointing.6JxJDyj0.svg";
// src/lib/assets/mr-planet/animations/reading-clipboard-still.svg?url&no-inline
var reading_clipboard_still_default = "/_app/immutable/assets/reading-clipboard-still.DiothTLI.svg";
// src/lib/assets/mr-planet/animations/reading-clipboard.svg?url&no-inline
var reading_clipboard_default = "/_app/immutable/assets/reading-clipboard.BHn4MoIn.svg";
// src/lib/assets/mr-planet/animations/searching-still.svg?url&no-inline
var searching_still_default = "/_app/immutable/assets/searching-still.tQ4r7F1V.svg";
// src/lib/assets/mr-planet/animations/searching.svg?url&no-inline
var searching_default = "/_app/immutable/assets/searching.c6z1qBR0.svg";
// src/lib/assets/mr-planet/animations/silent-stare-still.svg?url&no-inline
var silent_stare_still_default = "/_app/immutable/assets/silent-stare-still.B8d3N0rK.svg";
// src/lib/assets/mr-planet/animations/silent-stare.svg?url&no-inline
var silent_stare_default = "/_app/immutable/assets/silent-stare.BO7--oOQ.svg";
// src/lib/assets/mr-planet/animations/suspicious-glance-still.svg?url&no-inline
var suspicious_glance_still_default = "/_app/immutable/assets/suspicious-glance-still.DllQu-RD.svg";
// src/lib/assets/mr-planet/animations/suspicious-glance.svg?url&no-inline
var suspicious_glance_default = "/_app/immutable/assets/suspicious-glance.CQ5cGT3F.svg";
// src/lib/assets/mr-planet/animations/system-glitch-still.svg?url&no-inline
var system_glitch_still_default = "/_app/immutable/assets/system-glitch-still.YMncj_03.svg";
// src/lib/assets/mr-planet/animations/system-glitch.svg?url&no-inline
var system_glitch_default = "/_app/immutable/assets/system-glitch.DdBxZrHj.svg";
// src/lib/assets/mr-planet/animations/talking-still.svg?url&no-inline
var talking_still_default = "/_app/immutable/assets/talking-still.Dv5L0iPc.svg";
// src/lib/assets/mr-planet/animations/talking.svg?url&no-inline
var talking_default = "/_app/immutable/assets/talking.D2wSxnED.svg";
// src/lib/assets/mr-planet/animations/thinking-still.svg?url&no-inline
var thinking_still_default = "/_app/immutable/assets/thinking-still.CMYwzAKL.svg";
// src/lib/assets/mr-planet/animations/thinking.svg?url&no-inline
var thinking_default = "/_app/immutable/assets/thinking.B9IlYVDh.svg";
// src/lib/assets/mr-planet/animations/thumbs-down-still.svg?url&no-inline
var thumbs_down_still_default = "/_app/immutable/assets/thumbs-down-still.GFSX9kGy.svg";
// src/lib/assets/mr-planet/animations/thumbs-down.svg?url&no-inline
var thumbs_down_default = "/_app/immutable/assets/thumbs-down.DLcf4ovD.svg";
// src/lib/assets/mr-planet/animations/warning-still.svg?url&no-inline
var warning_still_default = "/_app/immutable/assets/warning-still.Dsxs4qF-.svg";
// src/lib/assets/mr-planet/animations/warning.svg?url&no-inline
var warning_default = "/_app/immutable/assets/warning.BDCMQKmr.svg";
// src/lib/assets/mr-planet/animations/welcome-wave-still.svg?url&no-inline
var welcome_wave_still_default = "/_app/immutable/assets/welcome-wave-still.BHN_N8Xk.svg";
// src/lib/assets/mr-planet/animations/welcome-wave.svg?url&no-inline
var welcome_wave_default = "/_app/immutable/assets/welcome-wave.JEcfoxYW.svg";
// src/lib/animation/AfterlightAnimation.svelte
function AfterlightAnimation($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { name = "idle", alt = "", width = 240, animated = true } = $$props;
		const size = derived(() => typeof width === "number" ? `${width}px` : width);
		const animationFiles = /* #__PURE__ */ Object.assign({
			"../assets/mr-planet/animations/access-denied-still.svg": access_denied_still_default,
			"../assets/mr-planet/animations/access-denied.svg": access_denied_default,
			"../assets/mr-planet/animations/celebration-still.svg": celebration_still_default,
			"../assets/mr-planet/animations/celebration.svg": celebration_default,
			"../assets/mr-planet/animations/fake-reassurance-still.svg": fake_reassurance_still_default,
			"../assets/mr-planet/animations/fake-reassurance.svg": fake_reassurance_default,
			"../assets/mr-planet/animations/hiding-evidence-still.svg": hiding_evidence_still_default,
			"../assets/mr-planet/animations/hiding-evidence.svg": hiding_evidence_default,
			"../assets/mr-planet/animations/idle-still.svg": idle_still_default,
			"../assets/mr-planet/animations/idle.svg": idle_default,
			"../assets/mr-planet/animations/legacy-attention-still.svg": legacy_attention_still_default,
			"../assets/mr-planet/animations/legacy-attention.svg": legacy_attention_default,
			"../assets/mr-planet/animations/legacy-celebration-still.svg": legacy_celebration_still_default,
			"../assets/mr-planet/animations/legacy-celebration.svg": legacy_celebration_default,
			"../assets/mr-planet/animations/legacy-idle-still.svg": legacy_idle_still_default,
			"../assets/mr-planet/animations/legacy-idle.svg": legacy_idle_default,
			"../assets/mr-planet/animations/legacy-nervous-still.svg": legacy_nervous_still_default,
			"../assets/mr-planet/animations/legacy-nervous.svg": legacy_nervous_default,
			"../assets/mr-planet/animations/legacy-system-glitch-still.svg": legacy_system_glitch_still_default,
			"../assets/mr-planet/animations/legacy-system-glitch.svg": legacy_system_glitch_default,
			"../assets/mr-planet/animations/loading-full-turn-still.svg": loading_full_turn_still_default,
			"../assets/mr-planet/animations/loading-full-turn.svg": loading_full_turn_default,
			"../assets/mr-planet/animations/loading-wordmark-still.svg": loading_wordmark_still_default,
			"../assets/mr-planet/animations/loading-wordmark.svg": loading_wordmark_default,
			"../assets/mr-planet/animations/planet-front.svg": planet_front_default,
			"../assets/mr-planet/animations/planet-rear.svg": planet_rear_default,
			"../assets/mr-planet/animations/planet-spin-still.svg": planet_spin_still_default,
			"../assets/mr-planet/animations/planet-spin.svg": planet_spin_default,
			"../assets/mr-planet/animations/pointing-still.svg": pointing_still_default,
			"../assets/mr-planet/animations/pointing.svg": pointing_default,
			"../assets/mr-planet/animations/reading-clipboard-still.svg": reading_clipboard_still_default,
			"../assets/mr-planet/animations/reading-clipboard.svg": reading_clipboard_default,
			"../assets/mr-planet/animations/searching-still.svg": searching_still_default,
			"../assets/mr-planet/animations/searching.svg": searching_default,
			"../assets/mr-planet/animations/silent-stare-still.svg": silent_stare_still_default,
			"../assets/mr-planet/animations/silent-stare.svg": silent_stare_default,
			"../assets/mr-planet/animations/suspicious-glance-still.svg": suspicious_glance_still_default,
			"../assets/mr-planet/animations/suspicious-glance.svg": suspicious_glance_default,
			"../assets/mr-planet/animations/system-glitch-still.svg": system_glitch_still_default,
			"../assets/mr-planet/animations/system-glitch.svg": system_glitch_default,
			"../assets/mr-planet/animations/talking-still.svg": talking_still_default,
			"../assets/mr-planet/animations/talking.svg": talking_default,
			"../assets/mr-planet/animations/thinking-still.svg": thinking_still_default,
			"../assets/mr-planet/animations/thinking.svg": thinking_default,
			"../assets/mr-planet/animations/thumbs-down-still.svg": thumbs_down_still_default,
			"../assets/mr-planet/animations/thumbs-down.svg": thumbs_down_default,
			"../assets/mr-planet/animations/warning-still.svg": warning_still_default,
			"../assets/mr-planet/animations/warning.svg": warning_default,
			"../assets/mr-planet/animations/welcome-wave-still.svg": welcome_wave_still_default,
			"../assets/mr-planet/animations/welcome-wave.svg": welcome_wave_default
		});
		function animationUrl(name, animated) {
			return animationFiles[`../assets/mr-planet/animations/${name}${animated ? "" : "-still"}.svg`];
		}
		const visible = derived(() => ({
			name,
			animated
		}));
		$$renderer.push(`<span class="animation svelte-h0ud04"${attr_style("", { width: size() })}><!---->`);
		$$renderer.push(`<picture class="svelte-h0ud04"><source media="(prefers-reduced-motion: reduce)"${attr("srcset", animationUrl(visible().name, false))}/> <img${attr("src", animationUrl(visible().name, visible().animated))}${attr("alt", alt)} decoding="async" class="svelte-h0ud04"/></picture>`);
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