import { json } from '@sveltejs/kit';
import { dev } from '$app/env';
import { APIError } from 'openai';
import { auth } from '#lib/server/auth.ts';
import { generateMailReply }
    from '#lib/server/mail/replies.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ request, url }) => {
    if (!dev) {
        return json({ error: 'Not found' }, { status: 404 });
    }

    try {
        const session = await auth.api.getSession({ headers: request.headers });
        if (!session) {
            return json({ error: 'Not authenticated' }, { status: 401 });
        }

        const question = url.searchParams.get('question')
            ?? 'What is my job as an investigator?';

        if (!question.trim() || question.length > 1000) {
            return json({ error: 'Invalid question' }, { status: 400 });
        }

        return json(await generateMailReply(question), {
            headers: { 'Cache-Control': 'no-store' }
        });
    } catch (error) {
        if (error instanceof APIError && error.status === 429) {
            return json({ error: 'Request limit reached. Please try again later.' }, { status: 429 });
        }

        console.error('AI test request failed');
        return json({ error: 'Request failed' }, { status: 500 });
    }
};
