import * as server from '../entries/pages/desktop/_page.server.ts.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/desktop/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/desktop/+page.server.ts";
export const imports = ["_app/immutable/nodes/3.egtrSipZ.js","_app/immutable/chunks/BzChk40j.js","_app/immutable/chunks/CgQmzTEN.js","_app/immutable/chunks/BuIbfmhE.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/ChS_R0Mi.js"];
export const stylesheets = ["_app/immutable/assets/3.Lx0ATGQB.css"];
export const fonts = [];
