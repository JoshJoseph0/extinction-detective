import { a as derived, d as attr, i as bind_props, l as spread_props, n as attr_style, o as ensure_array_like, p as escape_html, r as attributes, s as head, t as attr_class } from "./server2.js";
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
		function powerOn(reveal, complete) {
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
		bind_props($$props, { powerOn });
	});
}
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
// src/lib/assets/brand/welcome/button-outline.svg?url
var button_outline_default = "data:image/svg+xml,%3csvg%20preserveAspectRatio='none'%20overflow='visible'%20style='display:%20block;'%20width='540'%20height='180'%20viewBox='0%200%20540%20180'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Three-sided%20border'%20clip-path='url(%23clip0_0_21)'%3e%3cpath%20id='Vector'%20d='M0%203H450C473.074%203%20495.203%2012.166%20511.518%2028.4817C527.834%2044.7974%20537%2066.9262%20537%2090C537%20113.074%20527.834%20135.203%20511.518%20151.518C495.203%20167.834%20473.074%20177%20450%20177H0'%20stroke-width='6'%20stroke='%2331979D'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_0_21'%3e%3crect%20width='540'%20height='180'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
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
		$$renderer.push(`<section class="panel svelte-sovb33" aria-label="System help"><p class="svelte-sovb33">Use your Afterlight email as your investigator ID. Enter the access code issued with your credentials.</p> <p class="svelte-sovb33">Use GET ACCESS on the login screen to request credentials.</p> `);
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
		let showSystemHelp = false;
		let showAccess = false;
		let loading = false;
		function powerOn() {}
		async function closePanel(panel) {
			showAccess = false;
			showSystemHelp = false;
			await /* @__PURE__ */ tick();
		}
		head("9mks5w", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Afterlight | Investigator Access</title>`);
			});
		});
		$$renderer.push(`<main class="workstation svelte-9mks5w">`);
		PowerOnLines($$renderer, {});
		$$renderer.push(`<!----> <div class="interface svelte-9mks5w"${attr("inert", powering, true)}><header class="svelte-9mks5w">`);
		WelcomeHeading($$renderer, {});
		$$renderer.push(`<!----> <p class="svelte-9mks5w">Planetary Recovery Division</p></header> `);
		if (!powered()) {
			$$renderer.push(`<!--[0--><div class="power-control svelte-9mks5w">`);
			PowerOnButton($$renderer, { onclick: powerOn });
			$$renderer.push(`<!----></div>`);
		} else if (showSystemHelp) {
			$$renderer.push(`<!--[1--><div class="secondary-screen svelte-9mks5w">`);
			SystemHelp($$renderer, { onBack: () => closePanel("help") });
			$$renderer.push(`<!----></div>`);
		} else if (showAccess) {
			$$renderer.push(`<!--[2--><div class="secondary-screen svelte-9mks5w">`);
			AccessPanel($$renderer, { onBack: () => closePanel("access") });
			$$renderer.push(`<!----></div>`);
		} else {
			$$renderer.push(`<!--[-1--><form${attr("aria-busy", loading)} class="svelte-9mks5w"><input id="username" aria-label="Investigator ID" placeholder="Enter investigator ID"${attr("value", username)} autocomplete="username" autocapitalize="none"${attr("spellcheck", false)}${attr("aria-invalid", void 0)}${attr("aria-describedby", void 0)} required="" class="svelte-9mks5w"/> <input id="access-code" type="password" aria-label="Access code" placeholder="Enter your access code"${attr("value", accessCode)} autocomplete="current-password"${attr("aria-invalid", void 0)}${attr("aria-describedby", void 0)} required="" class="svelte-9mks5w"/> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div class="actions svelte-9mks5w">`);
			LogInButton($$renderer, { busy: loading });
			$$renderer.push(`<!----> <div>`);
			GetAccessButton($$renderer, { onclick: () => showAccess = true });
			$$renderer.push(`<!----></div> <div>`);
			GetHelpButton($$renderer, { onclick: () => showSystemHelp = true });
			$$renderer.push(`<!----></div></div></form>`);
		}
		$$renderer.push(`<!--]--></div></main>`);
	});
}
export { LoginScreen as t };

//# sourceMappingURL=LoginScreen.js.map