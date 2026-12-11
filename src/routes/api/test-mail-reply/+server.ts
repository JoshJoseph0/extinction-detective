import { json } from '@sveltejs/kit';
import { dev } from '$app/env';

import { auth } from '#lib/server/auth.ts';

import { sendMailReply }
    from '#lib/server/mail/replies.ts';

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

        const data = await request.json();

        if (
            typeof data?.question !== 'string' ||
            !data.question.trim() ||
            data.question.length > 1000
        ) {
            return json(
                { error: 'Invalid email' },
                { status: 400 }
            );
        }

        const result = await sendMailReply(
            session.user.id,
            data.question
        );

        return json(result);

    } catch (error) {

        console.error(
            'Mail reply failed:',
            error instanceof Error
                ? error.message
                : 'Unknown error'
        );

        return json(
            { error: 'Unable to send email' },
            { status: 500 }
        );

    }

};