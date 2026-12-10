import type { LayoutServerLoad } from './$types';
import type { Company } from '$lib/types';

export const load: LayoutServerLoad = async ({ parent, params }) => {
  const parentData = await parent();

  console.log('⛵️ /contact/map/:slug');

  const { companies } = parentData;

  const company = companies.find((c: Company) => c.slug === params.slug);

  console.log('✅ /contact/map/:slug', params.slug);

  return { company };
};
