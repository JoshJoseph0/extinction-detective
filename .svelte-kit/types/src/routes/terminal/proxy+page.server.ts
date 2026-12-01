// @ts-nocheck
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load = ({ url }: Parameters<PageServerLoad>[0]) => {
    redirect(307, `/desktop${url.search}`);
};