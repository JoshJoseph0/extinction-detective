export { matchers } from './matchers.js';

export const nodes = [
	() => import('./nodes/0'),
	() => import('./nodes/1'),
	() => import('./nodes/2'),
	() => import('./nodes/3'),
<<<<<<< HEAD
	() => import('./nodes/4')
=======
	() => import('./nodes/4'),
	() => import('./nodes/5')
>>>>>>> 6e4e9c623a9100575efa47bcbae19e323ed391fb
];

export const server_loads = [];

export const dictionary = {
		"/": [2],
<<<<<<< HEAD
		"/login": [3],
		"/terminal": [~4]
=======
		"/desktop": [~3],
		"/login": [4],
		"/terminal": [~5]
>>>>>>> 6e4e9c623a9100575efa47bcbae19e323ed391fb
	};

export const hooks = {
	handleError: (({ kind, error }) => { if (kind === 'unknown') { console.error(error); } }),
	
	reroute: (() => {}),
	transport: {}
};

export const decoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.decode]));
export const encoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.encode]));

export const hash = false;

export const decode = (type, value) => decoders[type](value);

export const get_error_template = () => import('../shared/error-template.js').then(m => m.default);