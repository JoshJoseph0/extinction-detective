// @ts-nocheck
//this imports the redirect function from the @sveltejs/kit package, the dev variable from the $app/env module, and the auth object from the ../../lib/server/auth module

import { redirect } from '@sveltejs/kit';
import { dev } from '$app/env';
import { auth } from '../../lib/server/auth';
import type { PageServerLoad } from './$types';
export const load = async ({ request, url }: Parameters<PageServerLoad>[0]) => {
    if (dev && url.searchParams.get('preview') === '1') {
        return {
            //test for loging in fast when checking code
            userNumber: 'Test Investigator',
            email: 'test@afterlight.invalid',
            developmentPreview: true
        };
    }
    const session = await auth.api.getSession({
        headers: request.headers
    });
    //this makes sure the session is there, if it is not it will redirect to the home page

    if (!session) {
        redirect(303, '/');
    }
//this returns the userNumber, email, and developmentPreview variables as an object
    return {
        userNumber: session.user.name,
        email: session.user.email,
        developmentPreview: false
    };
};
