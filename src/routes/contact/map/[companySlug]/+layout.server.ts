import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';
import type { Company } from '$lib/types';

export const load: LayoutServerLoad = async ({ parent, params }) => {
  const parentData = await parent();

  console.log('⛵️ /contact/map/:slug');

  const { companies } = parentData;

  const company: Company | undefined = companies.find(
    (c: Company) => c.slug === params.companySlug
  );

  if (!company) {
    console.warn(`no company found for ${params.companySlug}`);
    console.warn('redirecting to /contact/map');
    redirect(307, '/contact/map');
  }

  console.log('✅ /contact/map/:slug', company.slug);

  return { company };
};
