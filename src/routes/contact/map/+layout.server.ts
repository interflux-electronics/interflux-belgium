import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ parent }) => {
  const parentData = await parent();

  console.log('⛵️ /contact/map');

  const { companies } = parentData;

  console.log('✅ /contact/map', companies.length);

  return { companies, header: { theme: 'hidden' }, footer: { visible: false } };
};
