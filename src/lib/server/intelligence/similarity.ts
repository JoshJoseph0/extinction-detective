//mathematical technique called cosine similarity.
export function cosineSimilarity(
    a: number[],
    b: number[]
) {
//this is a server side calculation
    if (a.length !== b.length) {
        throw new Error('Vector dimensions do not match');
    }

    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < a.length; i++) {

        dotProduct += a[i] * b[i];

        magnitudeA += a[i] ** 2;
        magnitudeB += b[i] ** 2;

    }

    const magnitude =
        Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB);

    return magnitude === 0
        ? 0
        : dotProduct / magnitude;
}