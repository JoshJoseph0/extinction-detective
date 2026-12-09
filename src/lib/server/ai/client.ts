//this imports the OpenAI class from the openai package, and the OPENROUTER_API_KEY variable from the $app/env/private module

import OpenAI from 'openai';
import { OPENROUTER_API_KEY } from '$app/env/private';
//this creates a new instance of the OpenAI class, and sets the apiKey, baseURL, timeout, and maxRetries properties
export const ai = new OpenAI({
    apiKey: OPENROUTER_API_KEY,
    baseURL: 'https://openrouter.ai/api/v1',
    timeout: 30000,
    maxRetries: 0
});