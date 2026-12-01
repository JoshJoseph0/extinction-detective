import { redirect } from "@sveltejs/kit";
// src/routes/terminal/+page.server.ts
var load = ({ url }) => {
	redirect(307, `/desktop${url.search}`);
};
export { load };

//# sourceMappingURL=_page.server.ts.js.map