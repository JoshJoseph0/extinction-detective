import { redirect } from "@sveltejs/kit";
import { t as auth } from "../../../chunks/auth.js";
// src/routes/terminal/+page.server.ts
var load = async ({ request, url }) => {
	const session = await auth.api.getSession({ headers: request.headers });
	if (!session) redirect(303, "/");
	return {
		userNumber: session.user.name,
		email: session.user.email,
		developmentPreview: false
	};
};
export { load };

//# sourceMappingURL=_page.server.ts.js.map