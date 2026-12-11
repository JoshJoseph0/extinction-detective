export type MailTemplate = {
//this is the type for the mail template that will be used to send the mail
//all of the emails data is stored here.
    _id: string;
    sender: string;
    subject: string;
    body: string;
    department: string;
    trigger: string;
    rewritten?: boolean;

};
export type MailThread = {
//this is the type for the mail thread that will be used to send the mail
    _id: string;
    investigatorId: string;
    templateId: string;
    subject: string;
    department: string;
    createdAt: Date;
    updatedAt: Date;

};

export type MailMessage = {

    _id: string;
    threadId: string;
    //who owns the correspdence
    investigatorId: string;

    sender: 'investigator' | 'department';

    body: string;
    createdAt: Date;

    source: 'template' | 'ai' | 'database' | 'semantic' | 'user';
//links ai to the original awnser 
    canonicalAnswerId?: string;
    rewritten?: boolean;

};
