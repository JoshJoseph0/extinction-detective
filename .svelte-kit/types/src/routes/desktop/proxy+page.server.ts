// @ts-nocheck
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

    if (!session) {
        redirect(303, '/');
    }

    return {
        userNumber: session.user.name,
        email: session.user.email,
        developmentPreview: false
    };
};
