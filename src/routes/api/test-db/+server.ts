import { json } from '@sveltejs/kit';
import { dev } from '$app/env';
import { generateReply } from '#lib/server/ai/dialogue.ts';

export async function GET() {

    if (!dev) {
        return json({ error: 'Not found' }, { status: 404 });
    }

    try {

        const reply = await generateReply(
            'What is my job as an investigator?'
        );

        return json({ reply });

    } catch (error) {

        console.error(error);

        return json(
            { error: 'AI request failed' },
            { status: 500 }
        );

    }
}
