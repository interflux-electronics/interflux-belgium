import { api } from '$lib/helpers/api';
import chain from '$lib/helpers/chain';
import type { LayoutServerLoad } from './$types';
import type { Company, Event } from '$lib/types';

export const load: LayoutServerLoad = async ({ parent, fetch }) => {
  await parent();

  console.log('⛵️ /contact');

  const includes = ['country', 'public_members', 'public_members.person'].join(',');

  const [companies, events] = await Promise.all([
    api(fetch).get<Company[]>(
      `/v1/public/companies?filter[shownOnMainWebsite]=true&include=${includes}`
    ),
    api(fetch).get<Event[]>(`/v1/public/events?include=country&upcoming=true`)
  ]);

  console.log('✅ /contact', companies.length, events.length);

  const companiesExtended = companies.map((c: Company) => {
    const slug = c.businessName.replace(/\(|\)|®|,|\.|\//g, '').replace(/\s/g, '-');
    const coordinates = { lon: Number(c.longitude), lat: Number(c.latitude) };
    const websiteForRobots = c.website ? c.website.replace(/\/$/, '') : undefined;
    const websiteForHumans = c.website
      ? c.website.replace('https://', '').replace('http://', '').replace(/\/$/, '')
      : undefined;
    const hasOneEmail = !!c.emailGeneral && !(c.emailSupport || c.emailOrders || c.emailAccounting);
    const phoneForRobots = c.phone ? c.phone.replace(/\s|-|\.|\(|\)/g, '') : undefined;
    const phoneForHumans = c.phone;
    const faxForRobots = c.fax ? c.fax.replace(/\s|-|\.|\(|\)/g, '') : undefined;
    const faxForHumans = c.fax ? c.fax.replace(/\s|-|\.|\(|\)/g, '') : undefined;
    const hasMultipleContacts = c.publicMembers && c.publicMembers.length > 1;
    const publicMembers = chain(c.publicMembers)
      .sortBy('rankAmongMembers')
      .toArray()
      .map((m) => {
        // The backend should not serve member emails if member.publicEmail is false.
        // However, as backup, we hide them from view in case the backend does serve them.
        const email = m.publicEmail ? m.email : undefined;
        const phone = m.publicPhone ? m.phone : undefined;
        const landline = m.publicLandline ? m.landline : undefined;
        const phoneForRobots = phone ? phone.replace(/\s|-|\.|\(|\)/g, '') : undefined;
        const landlineForRobots = landline ? landline.replace(/\s|-|\.|\(|\)/g, '') : undefined;

        return { ...m, email, phone, landline, phoneForRobots, landlineForRobots };
      });

    return {
      ...c,
      slug,
      coordinates,
      websiteForRobots,
      websiteForHumans,
      hasOneEmail,
      phoneForRobots,
      phoneForHumans,
      faxForRobots,
      faxForHumans,
      hasMultipleContacts,
      publicMembers
    };
  });

  return {
    companies: companiesExtended,
    events,
    page: { id: 'contact' },
    header: { theme: 'blue overlap' }
  };
};
