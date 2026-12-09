import * as server from '../entries/pages/desktop/_page.server.ts.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/desktop/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/desktop/+page.server.ts";
export const imports = ["_app/immutable/nodes/3.ChlbOWxc.js","_app/immutable/chunks/BZh3cCQy.js","_app/immutable/chunks/CgQmzTEN.js","_app/immutable/chunks/Csux9qGd.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/CYP_QwWr.js"];
export const stylesheets = ["_app/immutable/assets/3.CulRtllV.css"];
export const fonts = [];
