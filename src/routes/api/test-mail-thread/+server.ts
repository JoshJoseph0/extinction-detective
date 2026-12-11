import { json } from '@sveltejs/kit';
import { dev } from '$app/env';

import { auth } from '#lib/server/auth.ts';

import { initialiseMailbox }
    from '#lib/server/mail/threads.ts';

import { getMessages }
    from '#lib/server/mail/messages.ts';

import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({
    request
}) => {

    if (!dev) {
        return json(
            { error: 'Not found' },
            { status: 404 }
        );
    }

    const session = await auth.api.getSession({
        headers: request.headers
    });

    if (!session) {
        return json(
            { error: 'Not authenticated' },
            { status: 401 }
        );
    }

    try {

        const investigatorId = session.user.id;

        const thread = await initialiseMailbox(
            investigatorId
        );

        const messages = await getMessages(
            investigatorId,
            thread._id
        );

        return json({
            thread,
            messages
        });

    } catch (error) {

        console.error(error);

        return json(
            { error: 'Unable to initialise mailbox' },
            { status: 500 }
        );

    }

};