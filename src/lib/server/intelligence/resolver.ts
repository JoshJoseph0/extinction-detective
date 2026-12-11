import { getRememberedReply } from './memory';

import type { RememberedReply } from './memory';

export type IntelligenceRequest = {
    type: 'dialogue';
    question: string;
};

export async function resolveIntelligence(
    request: IntelligenceRequest
): Promise<RememberedReply> {

    switch (request.type) {

        case 'dialogue':
            return await getRememberedReply(
                request.question
            );

        default:
            throw new Error(
                'Unsupported intelligence request'
            );

    }

}
