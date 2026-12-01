import * as server from '../entries/pages/desktop/_page.server.ts.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/desktop/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/desktop/+page.server.ts";
export const imports = ["_app/immutable/nodes/3.BDQEJLDd.js","_app/immutable/chunks/Bp97ZbgB.js","_app/immutable/chunks/CgQmzTEN.js","_app/immutable/chunks/NiD59vjM.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/BIqjAj8n.js"];
export const stylesheets = ["_app/immutable/assets/3.Lx0ATGQB.css"];
export const fonts = [];
