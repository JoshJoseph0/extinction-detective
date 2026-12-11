import { db } from '../database/mongo-client';
//this imports mongo database
import type { MailThread } from './types';
//this imports threads, the structure of the mail threads that will be used to send the mail
import { getMailTemplate } from './templates';
//this imports the mail templates that will be used to send the mail
import { createHash } from 'node:crypto';
//this imports the crypto module to create a hash of the mail thread id
import { createInitialMessage } from './messages';
//this connects to mongdb
const threads = db.collection<MailThread>(
    'mailThreads'
);
function createThreadId(
    //this function creates a unique id for the mail thread based on the investigator id and the template id
    investigatorId: string,
    templateId: string
) {

    return createHash('sha256')
        .update(JSON.stringify([
            investigatorId,
            templateId
        ]))
        .digest('hex');

}
export async function getOrCreateThread(
    investigatorId: string,
    templateId: string
) {

    const threadId = createThreadId(
        investigatorId,
        templateId
    );

    const existing = await threads.findOne({
        _id: threadId,
        investigatorId
    });

    if (existing) {
        return existing;
    }

    const template = await getMailTemplate(
        templateId
    );

    const now = new Date();

    await threads.updateOne(
        { _id: threadId, investigatorId },
        {
            $setOnInsert: {
                investigatorId,
                templateId,
                subject: template.subject,
                department: template.department,
                createdAt: now,
                updatedAt: now
            }
        },
        { upsert: true }
    );

    const thread = await threads.findOne({
        _id: threadId,
        investigatorId
    });

    if (!thread) {
        throw new Error('Unable to create mail thread');
    }

    return thread;

}

export async function initialiseMailbox(
    investigatorId: string
) {

    const template = await getMailTemplate(
        'initial-assignment'
    );

    const thread = await getOrCreateThread(
        investigatorId,
        template._id
    );

    await createInitialMessage(
        thread,
        template
    );

    return thread;

}