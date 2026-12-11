import { ai } from '../ai/client';
//this sets the embedding model to be used for creating embeddings, chat gpt said to use tghis one as free and good
export const EMBEDDING_MODEL =
    'nvidia/nemotron-3.5-embed-1b:free';

export async function createEmbedding(text: string) {

    const response = await ai.embeddings.create({
        model: EMBEDDING_MODEL,
        input: `An investigator working for Afterlight Systems asks: ${text}`,
        encoding_format: 'float'
    });

    const embedding = response.data[0]?.embedding;

    if (!embedding?.length) {
        throw new Error('No embedding returned');
    }

    return embedding;
}
