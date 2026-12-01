import { a as derived, d as attr, i as bind_props, l as spread_props, n as attr_style, o as ensure_array_like, p as escape_html, r as attributes, s as head, t as attr_class } from "./server2.js";
import { t as tick } from "./index-server.js";
import "./navigation.js";
import "./auth-client.js";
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
// src/lib/animation/PowerOnLines.svelte
function PowerOnLines($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const strips = [
			{
				color: "#016740",
				column: 26
			},
			{
				color: "#F5A43A",
				column: 22
			},
			{
				color: "#31979D",
				column: 20
			},
			{
				color: "#822052",
				column: 25
			},
			{
				color: "#8DBE43",
				column: 23
			},
			{
				color: "#BF2038",
				column: 24
			}
		];
		let active = false;
		let initialization;
		async function slidePanel(from, to, width, update) {
			if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			await initialization;
			await void 0;
		}
		async function powerOn(readout, reveal, complete) {
			if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) await initialization;
			reveal();
			complete();
		}
		$$renderer.push(`<div${attr_class("signal-lines svelte-idf8rr", void 0, { "active": active })} aria-hidden="true">`);
		{
			$$renderer.push(`<!--[0--><!--[-->`);
			const each_array = ensure_array_like(strips);
			for (let index = 0, $$length = each_array.length; index < $$length; index++) {
				let strip = each_array[index];
				$$renderer.push(`<div class="fallback svelte-idf8rr"${attr_style("", {
					background: strip.color,
					left: `${strip.column / 32 * 100}%`,
					top: `${(4 + index * 2) / 18 * 100}%`
				})}></div>`);
			}
			$$renderer.push(`<!--]-->`);
		}
		$$renderer.push(`<!--]--></div>`);
		bind_props($$props, {
			slidePanel,
			powerOn
		});
	});
}
// src/lib/assets/brand/welcome/button-outline.svg?url
var button_outline_default = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='540'%20height='180'%20viewBox='0%200%20540%20180'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Three-sided%20border'%20clip-path='url(%23clip0_0_21)'%3e%3cpath%20id='Vector'%20d='M0%203H450C473.074%203%20495.203%2012.166%20511.518%2028.4817C527.834%2044.7974%20537%2066.9262%20537%2090C537%20113.074%20527.834%20135.203%20511.518%20151.518C495.203%20167.834%20473.074%20177%20450%20177H0'%20stroke-width='6'%20stroke='%2331979D'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_21'%3e%3crect%20width='540'%20height='180'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
// src/lib/design-system/Button.svelte
function Button($$renderer, $$props) {
	let { children, type = "button", $$slots, $$events, ...attributes$1 } = $$props;
	$$renderer.push(`<button${attributes({
		type,
		...attributes$1
	})}>`);
	children?.($$renderer);
	$$renderer.push(`<!----></button>`);
}
// src/lib/applications/login/buttons/EdgeButton.svelte
function EdgeButton($$renderer, $$props) {
	let { children, $$slots, $$events, ...attributes } = $$props;
	$$renderer.push(`<div class="edge-button svelte-1uqga0"${attr_style("", { "--button-outline": `url("${button_outline_default}")` })}>`);
	Button($$renderer, spread_props([attributes, {
		children: ($$renderer) => {
			children?.($$renderer);
			$$renderer.push(`<!---->`);
		},
		$$slots: { default: true }
	}]));
	$$renderer.push(`<!----></div>`);
}
// src/lib/applications/login/buttons/RequestAccessButton.svelte
function RequestAccessButton($$renderer, $$props) {
	let { busy } = $$props;
	EdgeButton($$renderer, {
		type: "submit",
		disabled: busy,
		children: ($$renderer) => {
			$$renderer.push(`<!---->${escape_html(busy ? "REQUESTING…" : "REQUEST ACCESS")}`);
		},
		$$slots: { default: true }
	});
}
// src/lib/applications/login/buttons/ReturnToLoginButton.svelte
function ReturnToLoginButton($$renderer, $$props) {
	let { onclick } = $$props;
	EdgeButton($$renderer, {
		onclick,
		children: ($$renderer) => {
			$$renderer.push(`<!---->RETURN TO LOGIN`);
		},
		$$slots: { default: true }
	});
}
// src/lib/applications/login/AccessPanel.svelte
function AccessPanel($$renderer, $$props) {
	let useremail = "";
	let isSubmitting = false;
	let { onBack } = $$props;
	$$renderer.push(`<!--[-1--><section class="access-panel svelte-y644lh" aria-label="Request investigator access"><form${attr("aria-busy", isSubmitting)} class="svelte-y644lh"><label for="useremail" class="svelte-y644lh">Enter your email to request investigator credentials.</label> <input id="useremail" type="email"${attr("value", useremail)} autocomplete="email" required="" class="svelte-y644lh"/> `);
	$$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--> `);
	RequestAccessButton($$renderer, { busy: isSubmitting });
	$$renderer.push(`<!----></form> `);
	ReturnToLoginButton($$renderer, { onclick: onBack });
	$$renderer.push(`<!----></section>`);
	$$renderer.push(`<!--]-->`);
}
// src/lib/applications/login/SystemHelp.svelte
function SystemHelp($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { onBack } = $$props;
		$$renderer.push(`<section class="panel svelte-sovb33" aria-label="System help"><p class="svelte-sovb33">Enter your Afterlight email as your investigator ID. Use the access code issued with your credentials.</p> <p class="svelte-sovb33">First assignment? Return to login and select GET ACCESS to request investigator credentials.</p> `);
		ReturnToLoginButton($$renderer, { onclick: onBack });
		$$renderer.push(`<!----> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></section>`);
	});
}
// src/lib/assets/brand/welcome/w.svg?url
var w_default = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='54'%20height='54'%20viewBox='0%200%2054%2054'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='W%20/%20custom%20vector'%20clip-path='url(%23clip0_0_29)'%3e%3cpath%20id='Vector'%20d='M7%200C8.85652%200%2010.637%200.737498%2011.9497%202.05025C13.2625%203.36301%2014%205.14348%2014%207V40H20V7C20%205.14348%2020.7375%203.36301%2022.0503%202.05025C23.363%200.737498%2025.1435%200%2027%200C28.8565%200%2030.637%200.737498%2031.9497%202.05025C33.2625%203.36301%2034%205.14348%2034%207V40H40V7C40%205.14348%2040.7375%203.36301%2042.0503%202.05025C43.363%200.737498%2045.1435%200%2047%200C48.8565%200%2050.637%200.737498%2051.9497%202.05025C53.2625%203.36301%2054%205.14348%2054%207V47C54%2048.8565%2053.2625%2050.637%2051.9497%2051.9497C50.637%2053.2625%2048.8565%2054%2047%2054H7C5.14348%2054%203.36301%2053.2625%202.05025%2051.9497C0.737498%2050.637%200%2048.8565%200%2047L0%207C0%205.14348%200.737498%203.36301%202.05025%202.05025C3.36301%200.737498%205.14348%200%207%200Z'%20fill-rule='evenodd'%20clip-rule='evenodd'%20fill='%23E9E1C8'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_29'%3e%3crect%20width='54'%20height='54'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
// src/lib/assets/brand/welcome/e.svg?url
var e_default = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='54'%20height='54'%20viewBox='0%200%2054%2054'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='E%20/%20custom%20vector'%20clip-path='url(%23clip0_0_27)'%3e%3cpath%20id='Vector'%20d='M7%200H47C48.8565%200%2050.637%200.737498%2051.9497%202.05025C53.2625%203.36301%2054%205.14348%2054%207C54%208.85652%2053.2625%2010.637%2051.9497%2011.9497C50.637%2013.2625%2048.8565%2014%2047%2014H14V20H41C42.8565%2020%2044.637%2020.7375%2045.9497%2022.0503C47.2625%2023.363%2048%2025.1435%2048%2027C48%2028.8565%2047.2625%2030.637%2045.9497%2031.9497C44.637%2033.2625%2042.8565%2034%2041%2034H14V40H47C48.8565%2040%2050.637%2040.7375%2051.9497%2042.0503C53.2625%2043.363%2054%2045.1435%2054%2047C54%2048.8565%2053.2625%2050.637%2051.9497%2051.9497C50.637%2053.2625%2048.8565%2054%2047%2054H7C5.14348%2054%203.36301%2053.2625%202.05025%2051.9497C0.737498%2050.637%200%2048.8565%200%2047L0%207C0%205.14348%200.737498%203.36301%202.05025%202.05025C3.36301%200.737498%205.14348%200%207%200Z'%20fill-rule='evenodd'%20clip-rule='evenodd'%20fill='%23E9E1C8'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_27'%3e%3crect%20width='54'%20height='54'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
// src/lib/assets/brand/welcome/l.svg?url
var l_default = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='54'%20height='54'%20viewBox='0%200%2054%2054'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='L%20/%20custom%20vector'%20clip-path='url(%23clip0_0_31)'%3e%3cpath%20id='Vector'%20d='M7%200C8.85652%200%2010.637%200.737498%2011.9497%202.05025C13.2625%203.36301%2014%205.14348%2014%207V40H47C48.8565%2040%2050.637%2040.7375%2051.9497%2042.0503C53.2625%2043.363%2054%2045.1435%2054%2047C54%2048.8565%2053.2625%2050.637%2051.9497%2051.9497C50.637%2053.2625%2048.8565%2054%2047%2054H7C5.14348%2054%203.36301%2053.2625%202.05025%2051.9497C0.737498%2050.637%200%2048.8565%200%2047L0%207C0%205.14348%200.737498%203.36301%202.05025%202.05025C3.36301%200.737498%205.14348%200%207%200Z'%20fill-rule='evenodd'%20clip-rule='evenodd'%20fill='%23E9E1C8'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_31'%3e%3crect%20width='54'%20height='54'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
// src/lib/assets/brand/welcome/c.svg?url
var c_default = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='54'%20height='54'%20viewBox='0%200%2054%2054'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='C%20/%20custom%20vector'%20clip-path='url(%23clip0_0_25)'%3e%3cpath%20id='Vector'%20d='M7%200H47C48.8565%200%2050.637%200.737498%2051.9497%202.05025C53.2625%203.36301%2054%205.14348%2054%207C54%208.85652%2053.2625%2010.637%2051.9497%2011.9497C50.637%2013.2625%2048.8565%2014%2047%2014H14V40H47C48.8565%2040%2050.637%2040.7375%2051.9497%2042.0503C53.2625%2043.363%2054%2045.1435%2054%2047C54%2048.8565%2053.2625%2050.637%2051.9497%2051.9497C50.637%2053.2625%2048.8565%2054%2047%2054H7C5.14348%2054%203.36301%2053.2625%202.05025%2051.9497C0.737498%2050.637%200%2048.8565%200%2047L0%207C0%205.14348%200.737498%203.36301%202.05025%202.05025C3.36301%200.737498%205.14348%200%207%200Z'%20fill-rule='evenodd'%20clip-rule='evenodd'%20fill='%23E9E1C8'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_25'%3e%3crect%20width='54'%20height='54'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
// src/lib/assets/brand/welcome/o.svg?url
var o_default = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='54'%20height='54'%20viewBox='0%200%2054%2054'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='O%20/%20custom%20vector'%20clip-path='url(%23clip0_0_33)'%3e%3cpath%20id='Vector'%20d='M7%200H47C48.8565%200%2050.637%200.737498%2051.9497%202.05025C53.2625%203.36301%2054%205.14348%2054%207V47C54%2048.8565%2053.2625%2050.637%2051.9497%2051.9497C50.637%2053.2625%2048.8565%2054%2047%2054H7C5.14348%2054%203.36301%2053.2625%202.05025%2051.9497C0.737498%2050.637%200%2048.8565%200%2047L0%207C0%205.14348%200.737498%203.36301%202.05025%202.05025C3.36301%200.737498%205.14348%200%207%200ZM14%2014H40V40H14V14Z'%20fill-rule='evenodd'%20clip-rule='evenodd'%20fill='%23E9E1C8'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_33'%3e%3crect%20width='54'%20height='54'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
// src/lib/assets/brand/welcome/m.svg?url
var m_default = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='54'%20height='54'%20viewBox='0%200%2054%2054'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='M%20/%20custom%20vector'%20clip-path='url(%23clip0_0_23)'%3e%3cpath%20id='Vector'%20d='M7%200H47C48.8565%200%2050.637%200.737498%2051.9497%202.05025C53.2625%203.36301%2054%205.14348%2054%207V47C54%2048.8565%2053.2625%2050.637%2051.9497%2051.9497C50.637%2053.2625%2048.8565%2054%2047%2054C45.1435%2054%2043.363%2053.2625%2042.0503%2051.9497C40.7375%2050.637%2040%2048.8565%2040%2047V14H34V47C34%2048.8565%2033.2625%2050.637%2031.9497%2051.9497C30.637%2053.2625%2028.8565%2054%2027%2054C25.1435%2054%2023.363%2053.2625%2022.0503%2051.9497C20.7375%2050.637%2020%2048.8565%2020%2047V14H14V47C14%2048.8565%2013.2625%2050.637%2011.9497%2051.9497C10.637%2053.2625%208.85652%2054%207%2054C5.14348%2054%203.36301%2053.2625%202.05025%2051.9497C0.737498%2050.637%200%2048.8565%200%2047L0%207C0%205.14348%200.737498%203.36301%202.05025%202.05025C3.36301%200.737498%205.14348%200%207%200Z'%20fill-rule='evenodd'%20clip-rule='evenodd'%20fill='%23E9E1C8'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_23'%3e%3crect%20width='54'%20height='54'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
// src/lib/applications/login/WelcomeHeading.svelte
function WelcomeHeading($$renderer) {
	const letters = [
		w_default,
		e_default,
		l_default,
		c_default,
		o_default,
		m_default,
		e_default
	];
	$$renderer.push(`<h1 aria-label="Welcome" class="svelte-4su9wj"><span class="feeds svelte-4su9wj" aria-hidden="true"><i class="svelte-4su9wj"></i><i class="svelte-4su9wj"></i><i class="svelte-4su9wj"></i></span> <!--[-->`);
	const each_array = ensure_array_like(letters);
	for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
		let letter = each_array[$$index];
		$$renderer.push(`<span class="cell svelte-4su9wj"><img${attr("src", letter)} alt="" class="svelte-4su9wj"/></span>`);
	}
	$$renderer.push(`<!--]--></h1>`);
}
// src/lib/applications/login/buttons/GetAccessButton.svelte
function GetAccessButton($$renderer, $$props) {
	let { onclick } = $$props;
	EdgeButton($$renderer, {
		onclick,
		children: ($$renderer) => {
			$$renderer.push(`<!---->GET ACCESS`);
		},
		$$slots: { default: true }
	});
}
// src/lib/applications/login/buttons/GetHelpButton.svelte
function GetHelpButton($$renderer, $$props) {
	let { onclick } = $$props;
	EdgeButton($$renderer, {
		onclick,
		children: ($$renderer) => {
			$$renderer.push(`<!---->GET HELP`);
		},
		$$slots: { default: true }
	});
}
// src/lib/applications/login/buttons/LogInButton.svelte
function LogInButton($$renderer, $$props) {
	let { busy } = $$props;
	EdgeButton($$renderer, {
		type: "submit",
		disabled: busy,
		children: ($$renderer) => {
			$$renderer.push(`<!---->${escape_html(busy ? "AUTHENTICATING…" : "LOG IN")}`);
		},
		$$slots: { default: true }
	});
}
// src/lib/applications/login/buttons/PowerOnButton.svelte
function PowerOnButton($$renderer, $$props) {
	let { onclick } = $$props;
	EdgeButton($$renderer, {
		onclick,
		children: ($$renderer) => {
			$$renderer.push(`<!---->POWER ON`);
		},
		$$slots: { default: true }
	});
}
// src/lib/applications/login/LoginScreen.svelte
function LoginScreen($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { requirePowerOn = false } = $$props;
		let powerOnComplete = false;
		const powered = derived(() => !requirePowerOn || powerOnComplete);
		let powering = false;
		let username = "";
		let accessCode = "";
		const panels = {
			access: {
				label: "GET ACCESS",
				row: 11
			},
			help: {
				label: "GET HELP",
				row: 15
			}
		};
		let panel = void 0;
		let sliding = false;
		let titleRow = 0;
		let loading = false;
		function powerOn() {}
		async function slidePanel(from, to) {
			titleRow = from;
			await /* @__PURE__ */ tick();
			await void 0;
			titleRow = to;
		}
		async function openPanel(next) {
			if (sliding || loading) return;
			sliding = true;
			panel = next;
			await slidePanel(panels[next].row, 0);
			sliding = false;
			await /* @__PURE__ */ tick();
		}
		async function closePanel() {
			if (!panel || sliding) return;
			const previous = panel;
			sliding = true;
			await slidePanel(0, panels[previous].row);
			panel = void 0;
			sliding = false;
			await /* @__PURE__ */ tick();
		}
		head("9mks5w", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Afterlight | Investigator Access</title>`);
			});
		});
		$$renderer.push(`<main class="workstation svelte-9mks5w">`);
		PowerOnLines($$renderer, {});
		$$renderer.push(`<!----> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="interface svelte-9mks5w"${attr("inert", powering, true)}>`);
		if (!panel) {
			$$renderer.push(`<!--[0--><header class="svelte-9mks5w">`);
			WelcomeHeading($$renderer, {});
			$$renderer.push(`<!----> <p class="svelte-9mks5w">Planetary Recovery Division</p></header>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (!powered()) {
			$$renderer.push(`<!--[0--><div class="power-control svelte-9mks5w">`);
			PowerOnButton($$renderer, { onclick: powerOn });
			$$renderer.push(`<!----></div> `);
			$$renderer.push(`<!--[0--><aside class="power-welcome svelte-9mks5w" aria-label="Mr. Planet's welcome">`);
			AfterlightAnimation($$renderer, {
				name: "talking",
				alt: "Mr. Planet",
				width: "100%"
			});
			$$renderer.push(`<!----> <p class="svelte-9mks5w">Welcome, Investigator. Power on to start your workstation.</p></aside>`);
			$$renderer.push(`<!--]-->`);
		} else if (panel) {
			$$renderer.push(`<!--[1--><h1${attr_class("panel-title svelte-9mks5w", void 0, { "sliding": sliding })} id="panel-title" tabindex="-1"${attr_style("", {
				"--title-row": titleRow,
				"--panel-outline": `url("${button_outline_default}")`
			})}>${escape_html(panels[panel].label)}</h1> `);
			if (!sliding) {
				$$renderer.push(`<!--[0--><section class="secondary-screen svelte-9mks5w" aria-labelledby="panel-title">`);
				if (panel === "help") {
					$$renderer.push("<!--[0-->");
					SystemHelp($$renderer, { onBack: closePanel });
				} else {
					$$renderer.push("<!--[-1-->");
					AccessPanel($$renderer, { onBack: closePanel });
				}
				$$renderer.push(`<!--]--></section>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		} else {
			$$renderer.push(`<!--[-1--><form${attr("aria-busy", loading)} class="svelte-9mks5w"><input id="username" aria-label="Investigator ID" placeholder="Enter investigator ID"${attr("value", username)} autocomplete="username" autocapitalize="none"${attr("spellcheck", false)}${attr("aria-invalid", void 0)}${attr("aria-describedby", void 0)} required="" class="svelte-9mks5w"/> <input id="access-code" type="password" aria-label="Access code" placeholder="Enter your access code"${attr("value", accessCode)} autocomplete="current-password"${attr("aria-invalid", void 0)}${attr("aria-describedby", void 0)} required="" class="svelte-9mks5w"/> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div class="actions svelte-9mks5w">`);
			LogInButton($$renderer, { busy: loading });
			$$renderer.push(`<!----> <div>`);
			GetAccessButton($$renderer, { onclick: () => openPanel("access") });
			$$renderer.push(`<!----></div> <div>`);
			GetHelpButton($$renderer, { onclick: () => openPanel("help") });
			$$renderer.push(`<!----></div></div></form>`);
		}
		$$renderer.push(`<!--]--></div></main>`);
	});
}
export { LoginScreen as t };

//# sourceMappingURL=LoginScreen.js.map