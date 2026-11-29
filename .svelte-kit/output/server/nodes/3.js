import * as server from '../entries/pages/terminal/_page.server.ts.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/terminal/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/terminal/+page.server.ts";
export const imports = ["_app/immutable/nodes/3.DHu3mR2l.js","_app/immutable/chunks/BzChk40j.js","_app/immutable/chunks/CgQmzTEN.js","_app/immutable/chunks/BuIbfmhE.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/ChS_R0Mi.js"];
export const stylesheets = ["_app/immutable/assets/3.DA1EEZRp.css"];
export const fonts = [];
