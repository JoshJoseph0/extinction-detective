export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["audio/boot/welcome-investigator.mp3","fonts/.gitkeep","models/.gitkeep","robots.txt"]),
	mime_types: {".mp3":"audio/mpeg",".txt":"text/plain"},
	client: {start:"_app/immutable/entry/start.RJEi_QAW.js",app:"_app/immutable/entry/app.1IBj-NAu.js",imports:["_app/immutable/entry/start.RJEi_QAW.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/DUTjbZNf.js","_app/immutable/chunks/BRk4AaKH.js","_app/immutable/chunks/BTq2c4AN.js","_app/immutable/chunks/DxxYwWsy.js","_app/immutable/chunks/BOKx7-9Q.js","_app/immutable/entry/app.1IBj-NAu.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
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
