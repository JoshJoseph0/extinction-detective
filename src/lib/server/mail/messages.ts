import { db } from '../database/mongo-client';
import { randomUUID } from 'node:crypto';
import type { RememberedReply } from '../intelligence/memory';
import type {
    MailMessage,
    MailThread,
    MailTemplate
} from './types';

const messages = db.collection<MailMessage>(
    'mailMessages'
);
export async function createInitialMessage(
    thread: MailThread,
    template: MailTemplate
) {

    const messageId = `${thread._id}:initial`;

    await messages.updateOne(
        {
            _id: messageId,
            investigatorId: thread.investigatorId
        },
        {
            $setOnInsert: {
                threadId: thread._id,
                investigatorId: thread.investigatorId,
                sender: 'department',
                body: template.body,
                source: 'template',
                createdAt: new Date()
            }
        },
        { upsert: true }
    );

    const message = await messages.findOne({
        _id: messageId,
        investigatorId: thread.investigatorId
    });

    if (!message) {
        throw new Error('Unable to create initial email');
    }

    return message;

}
export async function getMessages(
    investigatorId: string,
    threadId: string
) {

    return messages.find({
        investigatorId,
        threadId
    })
    .sort({
        createdAt: 1,
        _id: 1
    })
    .toArray();

}

export async function saveCorrespondence(
    thread: MailThread,
    question: string,
    reply: RememberedReply & {
        rewritten: boolean;
    }
) {

    const exchangeId = randomUUID();

    const sentAt = new Date();

    const outgoing: MailMessage = {

        _id: `${exchangeId}:outgoing`,

        threadId: thread._id,
        investigatorId: thread.investigatorId,

        sender: 'investigator',
        body: question,
        source: 'user',

        createdAt: sentAt

    };

    const incoming: MailMessage = {

        _id: `${exchangeId}:incoming`,

        threadId: thread._id,
        investigatorId: thread.investigatorId,

        sender: 'department',
        body: reply.answer,
        source: reply.source,

        canonicalAnswerId: reply.canonicalAnswerId,
        rewritten: reply.rewritten,

        createdAt: new Date(
            sentAt.getTime() + 1
        )

    };

    await messages.insertMany([
        outgoing,
        incoming
    ]);

    return {
        outgoing,
        incoming
    };

}
