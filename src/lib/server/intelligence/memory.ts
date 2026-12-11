
//these imports are used to access the database and generate replies from the AI
import { db } from '../database/mongo-client';
import { generateReply } from '../ai/dialogue';
import { findMatchingQuestion, verifyQuestionMatch } from '../ai/verification';
import { WORLD_VERSION } from './knowledge';
//this defines what i want to store in the database
type SharedQuestion = {
    _id: string;
    question: string;
    normalisedQuestion: string;
    answer: string;
    department: string;
    worldVersion: number;
    approved: boolean;
    createdAt: Date;
    //stores number meaning of the questions
    embedding?: number[];
    embeddingVersion?: string;
    canonicalId?: string;
};

const questions = db.collection<SharedQuestion>(
    'sharedQuestions'
);
//memery based on world version, this is so that if the world knowledge changes the memory will be reset and the AI will generate new answers based on the new world knowledge
const MEMORY_PREFIX = `dev:recovery:v${WORLD_VERSION}:`;
//access to mongodb

//this functions makes sure the same question done in diffrent ways is stored as the same question 
function normaliseQuestion(question: string) {

    return question
        .toLowerCase()
        .trim()
        .replace(/\s+/g, ' ')
        .replace(/[?!]+$/, '')
        .trim();
}


async function findSimilarQuestions(
    question: string
) {
    //DeepSeek selects a possible match from the stored questions.
    const stored = await questions.find({
        _id: { $regex: `^${MEMORY_PREFIX}` },
        department: 'recovery',
        worldVersion: WORLD_VERSION,
        canonicalId: { $exists: false }
    }).sort({ _id: 1 }).limit(101).toArray();
//this is a limit to make sure the database does not get too big, this is a prototype so it is not meant to be used in production
    if (stored.length > 100) {
        throw new Error('Prototype memory limit reached');
    }

    const index = await findMatchingQuestion(question, stored.map(item => item.question));
    return index === null ? [] : [{ item: stored[index] }];
}

//this function resolves the answer for a similar question, if the similar question has a canonicalId it will find the original question and return its answer, otherwise it will return the answer of the similar question
async function resolveAnswer(item: SharedQuestion) {

    if (!item.canonicalId) {
        return item.answer;
    }

    const original = await questions.findOne({
        _id: item.canonicalId
    });

    if (!original) {
        throw new Error('Original answer not found');
    }

    return original.answer;
}
//this function verifies if the question is a match for a similar question, if it is it will store the similar question as the canonicalId for the new question
export type RememberedReply = {
    answer: string;
    source: 'ai' | 'database' | 'semantic';
    canonicalAnswerId?: string;
    matchedQuestion?: string;
};
//changes awnsers based on diffrent departments in app, i will add more later on
//this searches through the database for a similar question, if it finds one it will return the answer, if not it will generate a new answer and store it in the database
export async function getRememberedReply(
    question: string
): Promise<RememberedReply> {
    const normalised = normaliseQuestion(question);

    if (!normalised || question.length > 1000) {
        throw new Error('Invalid question');
    }

    const id = `${MEMORY_PREFIX}${normalised}`;

    // STAGE 1: EXACT MATCH

    const existing = await questions.findOne({
        _id: id
    });

    if (existing) {
        return {
            answer: await resolveAnswer(existing),
            source: 'database',
            canonicalAnswerId:
                existing.canonicalId ?? existing._id
        };
    }

    // STAGE 2: SEMANTIC SEARCH

    const candidates = await findSimilarQuestions(
        question
    );

    // STAGE 3: VERIFY POTENTIAL MATCHES

    for (const candidate of candidates) {

        const match = await verifyQuestionMatch(
            question,
            candidate.item.question
        );

        if (match) {

            const saved = await questions.updateOne(
                { _id: id },
                {
                    $setOnInsert: {
                        question,
                        normalisedQuestion: normalised,
                        answer: candidate.item.answer,
                        canonicalId: candidate.item._id,
                        department: 'recovery',
                        worldVersion: WORLD_VERSION,
                        approved: false,
                        createdAt: new Date()
                    }
                },
                { upsert: true }
            );

            const record = await questions.findOne({
                _id: id
            });

            if (!record) {
                throw new Error('Saved question not found');
            }

            return {
                answer: await resolveAnswer(record),
                source: saved.upsertedCount
                    ? 'semantic'
                    : 'database',
                canonicalAnswerId:
                    record.canonicalId ?? record._id,
                matchedQuestion: candidate.item.question
            };
        }
    }

    // STAGE 4: GENERATE A NEW ANSWER

    const answer = await generateReply(question);
if (
    answer.trim().toLowerCase() ===
    'information currently unavailable.'
) {
    return {
        answer,
        source: 'ai'
    };
}
    if (!answer?.trim()) {
        throw new Error('AI returned an empty answer');
    }

    const saved = await questions.updateOne(
        { _id: id },
        {
            $setOnInsert: {
                question,
                normalisedQuestion: normalised,
                answer,
                department: 'recovery',
                worldVersion: WORLD_VERSION,
                approved: false,
                createdAt: new Date()
            }
        },
        { upsert: true }
    );

    const record = await questions.findOne({
        _id: id
    });

    if (!record) {
        throw new Error('Saved question not found');
    }

    return {
        //operator means that if a canonical ID exists, we use it. Otherwise, we use the document's own ID
    answer: await resolveAnswer(record),
    source: 'database',
    canonicalAnswerId:
        record.canonicalId ?? record._id
};
}
