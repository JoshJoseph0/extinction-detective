import { json } from '@sveltejs/kit';
import { dev } from '$app/env';
import { APIError } from 'openai';
import { getRememberedReply } from '#lib/server/ai/memory.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url }) => {
//this checks if the app is in development mode, if it is not it will return a 404 error
    if (!dev) {
        return json(
            { error: 'Not found' },
            { status: 404 }
        );
    }
//this gets the question from the url search params, if there is no question it will use a default question
    const question = url.searchParams.get('question')
        ?? 'What is my job as an investigator?';

    if (!question.trim() || question.length > 1000) {
        return json(
            { error: 'Invalid question' },
            { status: 400 }
        );
    }

    try {

        const result = await getRememberedReply(question);

        return json(result);

    } catch (error) {

        if (error instanceof APIError && error.status === 429) {
            return json(
                { error: 'OpenRouter request limit reached. Try again after your quota resets, or check your OpenRouter account limits.' },
                { status: 429 }
            );
        }

        console.error('AI request failed:', error instanceof Error ? error.message : 'Unknown error');

        return json(
            {
                error: error instanceof Error
                    ? error.message
                    : 'Unknown error'
            },
            { status: 500 }
        );

    }

};
