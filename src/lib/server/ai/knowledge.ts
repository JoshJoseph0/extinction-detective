//database connection i have allready set up in the mongo-client.ts file

import { db } from '../database/mongo-client';

export const WORLD_VERSION = 2;

export async function getWorldKnowledge() {

    const facts = await db
    //selecting the worldknowlesge collection 
        .collection('worldKnowledge')
        .find({
            //finding relevant facts that are approved and have the correct access level and world version
            //true only gets confirmed facts
            approved: true,
            //what info is available to the user based on their access level
            accessLevel: 'briefing',
            worldVersion: WORLD_VERSION
        })
        .toArray();

    return facts
        .map(item => item.fact)
        .join('\n');

}