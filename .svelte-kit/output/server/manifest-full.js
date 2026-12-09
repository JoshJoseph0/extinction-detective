export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["audio/boot/welcome-investigator.mp3","fonts/.gitkeep","fonts/Afterlight-Display.woff2","models/.gitkeep","robots.txt"]),
	mime_types: {".mp3":"audio/mpeg",".woff2":"font/woff2",".txt":"text/plain"},
	client: {start:"_app/immutable/entry/start.ByKRmjt3.js",app:"_app/immutable/entry/app.D46u_9KU.js",imports:["_app/immutable/entry/start.ByKRmjt3.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/DUTjbZNf.js","_app/immutable/chunks/CCaGpTNQ.js","_app/immutable/chunks/Csux9qGd.js","_app/immutable/chunks/BZh3cCQy.js","_app/immutable/chunks/CYP_QwWr.js","_app/immutable/entry/app.D46u_9KU.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js')),
		__memo(() => import('./nodes/5.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/api/register",
			pattern: /^\/api\/register\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/api/register/_server.ts.js'))
		},
		{
			id: "/api/test-db",
			pattern: /^\/api\/test-db\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/api/test-db/_server.ts.js'))
		},
		{
			id: "/desktop",
			pattern: /^\/desktop\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/login",
			pattern: /^\/login\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/terminal",
			pattern: /^\/terminal\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
