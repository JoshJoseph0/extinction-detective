// empty during dev
export const immutable = [];
export const prerendered = [];

export const assets = [
	{"path":"audio/boot/welcome-investigator.mp3"},
	{"path":"fonts/.gitkeep"},
	{"path":"fonts/Afterlight-Display.woff2"},
	{"path":"models/.gitkeep"},
	{"path":"robots.txt"}
];

export const routes = [
	{"id":"/","page":true,"endpoint":false},
	{"id":"/api/register","page":false,"endpoint":true},
	{"id":"/api/test-ai","page":false,"endpoint":true},
	{"id":"/api/test-db","page":false,"endpoint":true},
	{"id":"/api/test-embeddings","page":false,"endpoint":true},
	{"id":"/desktop","page":true,"endpoint":false},
	{"id":"/login","page":true,"endpoint":false},
	{"id":"/terminal","page":true,"endpoint":false}
];