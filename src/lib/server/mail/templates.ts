import { db } from '../database/mongo-client';
import type { MailTemplate } from './types';
//this is the collection for the mail templates that will be used to send the mail
const templates = db.collection<MailTemplate>(
    'mailTemplates'
);
//this function retrieves a mail template 
export async function getMailTemplate(
    templateId: string
) {

    const template = await templates.findOne({
        _id: templateId
    });
//(!template ) = no template found, then i desplay an error 
    if (!template) {
        throw new Error('Mail template not found');
    }

    return template;

}