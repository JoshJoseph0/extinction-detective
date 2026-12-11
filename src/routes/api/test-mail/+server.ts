import { json } from '@sveltejs/kit';
import { dev } from '$app/env';
//going to be honist, i did this and did not note it and now i dont know how it works LOL.
import { getMailTemplate }
    from '#lib/server/mail/templates.ts';

export async function GET() {

    if (!dev) {
        return json(
            { error: 'Not found' },
            { status: 404 }
        );
    }

    try {

        const email = await getMailTemplate(
            'initial-assignment'
        );

        return json(email);

    } catch (error) {

        console.error(error);

        return json(
            { error: 'Unable to retrieve email' },
            { status: 500 }
        );

    }

}