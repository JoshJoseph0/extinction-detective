import "../../chunks/server2.js";
import "../../chunks/index-server.js";
import { t as LoginScreen } from "../../chunks/LoginScreen.js";
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		LoginScreen($$renderer, { requirePowerOn: true });
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map