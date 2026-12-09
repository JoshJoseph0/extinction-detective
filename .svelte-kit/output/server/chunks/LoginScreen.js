import { a as derived, d as attr, i as bind_props, l as spread_props, m as escape_html, n as attr_style, o as ensure_array_like, r as attributes, s as head, t as attr_class } from "./server2.js";
import { t as tick } from "./index-server.js";
import "./navigation.js";
import "./auth-client.js";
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
// src/lib/applications/login/WelcomeHeading.svelte
function WelcomeHeading($$renderer) {
	$$renderer.push(`<h1 aria-label="Welcome" class="svelte-4su9wj"><span class="feeds svelte-4su9wj" aria-hidden="true"><i class="svelte-4su9wj"></i><i class="svelte-4su9wj"></i><i class="svelte-4su9wj"></i></span> <span class="word svelte-4su9wj">WELCOME</span></h1>`);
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
			$$renderer.push(`<!----></div>`);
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