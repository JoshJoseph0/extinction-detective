import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    MONGODB_URI: {
        schema: (value) => value
    },
    BETTER_AUTH_SECRET: {
        schema: (value) => value
    },
    BETTER_AUTH_URL: {
        schema: (value) => value
    },
    OPENROUTER_API_KEY: {
        schema: (value) => value
    }
});