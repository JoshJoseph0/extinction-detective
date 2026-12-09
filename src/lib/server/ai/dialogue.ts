import { ai } from './client';

export async function generateReply(question: string) {

    const response = await ai.chat.completions.create({
        model: 'deepseek/deepseek-v4-flash-0731',

        messages: [
            {
                role: 'system',
                content: `
                    You are an employee of Afterlight Systems.
                    Afterlight is a planetary debt collection
                    corporation.

                    The investigator is responsible for
                    investigating a planet that has stopped
                    paying taxes to Earth.

                    Be formal, professional and concise.
                    Do not invent historical information.
                `
            },
            {
                role: 'user',
                content: question
            }
        ],

        temperature: 0.4,
        reasoning_effort: 'none',
        max_tokens: 1024
    });

    const reply = response.choices[0]?.message.content?.trim();
    if (!reply) {
        throw new Error('The AI provider returned an empty reply. Please try again.');
    }
    return reply;
}
