import { api } from '$lib/helpers/api';
import type { LayoutServerLoad } from './$types';
import type { Company, Event } from '$lib/types';

export const load: LayoutServerLoad = async ({ parent, fetch }) => {
  await parent();

  console.log('⛵️ /contact');

  const includes = ['country', 'public_members', 'public_members.person'].join(',');

  const [companies, events] = await Promise.all([
    api(fetch).get<Company[]>(
      `/v1/public/companies?filter[shownOnMainWebsite]=true&include==${includes}`
    ),
    api(fetch).get<Event[]>(`/v1/public/events?include=country&upcoming=true`)
  ]);

  console.log('✅ /contact', companies.length, events.length);

  return {
    companies,
    events,
    page: { id: 'contact' },
    header: { theme: 'blue overlap' }
  };
};
