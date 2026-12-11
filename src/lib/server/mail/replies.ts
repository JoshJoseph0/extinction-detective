import { resolveIntelligence }
    from '../intelligence/resolver';
import { rewriteReply } from '../ai/rewrite';

import { validateRewrite }
    from '../intelligence/validation';

import { initialiseMailbox } from './threads';

import {
    saveCorrespondence,
    getMessages
} from './messages';
export async function sendMailReply(
    investigatorId: string,
    question: string
) {

    const cleanQuestion = question.trim();

    if (
        !cleanQuestion ||
        cleanQuestion.length > 1000
    ) {
        throw new Error('Invalid email');
    }

    const thread = await initialiseMailbox(
        investigatorId
    );

    const reply = await generateMailReply(
        cleanQuestion
    );

    await saveCorrespondence(
        thread,
        cleanQuestion,
        reply
    );

    const messages = await getMessages(
        investigatorId,
        thread._id
    );

    return {
        thread,
        messages
    };

}

export async function generateMailReply(
    question: string
) {
    const result = await resolveIntelligence({
        type: 'dialogue',
        question
    });

    // Deliver newly generated answers without rewriting.

    if (result.source === 'ai') {
        return {
            ...result,
            rewritten: false
        };
    }

    try {

        // Rewrite an existing canonical answer.

        const rewritten = await rewriteReply(
            result.answer
        );

        // Check that the information hasn't changed.

        const valid = await validateRewrite(
            result.answer,
            rewritten
        );

        if (valid) {
            return {
                ...result,
                answer: rewritten,
                rewritten: true
            };
        }

    } catch (error) {

        console.error(
            'Email rewrite failed',
            error instanceof Error
                ? error.message
                : 'Unknown error'
        );

    }

    // Fall back to the original answer.

    return {
        ...result,
        rewritten: false
    };

}
