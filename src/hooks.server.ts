
//this imports the svelteKitHandler from the better-auth package, and the building variable from the $app/env module
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/env';
import type { Handle } from '@sveltejs/kit/hooks';
//
export const handle: Handle = async ({ event, resolve }) => {
  if (building) return resolve(event);



  const { auth } = await import('./lib/server/auth');
  //this returns the svelteKitHandler function, which takes in the event, resolve, auth, and building variables as parameters
  return svelteKitHandler({
    event,
    resolve,
    auth,
    building
  });
};