<script lang="ts">
  import { m } from '$lib/paraglide/messages';
  import type { PageProps } from './$types';
  import type { Company } from '$lib/types';

  let { data }: PageProps = $props();

  let company: Company = $derived(data.company);
  let title = $derived(company.businessName);
  let description = $derived(company.description || m.seo_contact_partner_desc());
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content="https://cdn.interflux.com/images/public/og/og-contact.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={m.interflux_logo()} />
</svelte:head>
