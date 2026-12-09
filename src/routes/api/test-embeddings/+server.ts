import { json } from '@sveltejs/kit';
import { dev } from '$app/env';

import { createEmbedding }
    from '#lib/server/ai/embeddings.ts';

import { cosineSimilarity }
    from '#lib/server/ai/similarity.ts';

export async function GET() {

    if (!dev) {
        return json({ error: 'Not found' }, { status: 404 });
    }

    const original = 'What is my job?';

    const questions = [
        'What is my job?',
        'What is my role?',
        'What am I supposed to do?',
        'What are my responsibilities?',
        'What is my purpose as an investigator?',
        'Who do I work for?',
        'How much will I get paid?',
        'Why did the planet stop paying taxes?',
        'Are there any survivors?',
        'What is my favourite colour?'
    ];

    const originalVector = await createEmbedding(original);

    const results = [];

    for (const question of questions) {

        const vector = await createEmbedding(question);

        results.push({
            question,
            similarity: cosineSimilarity(
                originalVector,
                vector
            )
        });

    }

    return json({
        original,
        results
    });
}
