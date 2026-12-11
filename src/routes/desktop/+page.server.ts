//this imports the redirect function and the auth object

import { redirect } from '@sveltejs/kit';
import { auth } from '../../lib/server/auth';
import type { PageServerLoad } from './$types';
export const load: PageServerLoad = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers
    });
    //this makes sure the session is there, if it is not it will redirect to the home page

    if (!session) {
        redirect(303, '/');
    }
//this returns the userNumber and email as an object
    return {
        userNumber: session.user.name,
        email: session.user.email
    };
};
