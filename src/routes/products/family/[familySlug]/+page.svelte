<script lang="ts">
  import { m } from '$lib/paraglide/messages';
  import chain from '$lib/helpers/chain';
  import ProductList from '$lib/components/ProductList.svelte';
  import capitalize from '$lib/helpers/capitalize';
  import type { PageProps } from './$types';
  import type { Product, GroupBy, ProductFamily } from '$lib/types';

  let { data }: PageProps = $props();
  let products: Product[] = $derived(data.products);
  let family: ProductFamily = $derived(data.family);
  let title = $derived(`${capitalize(family.namePlural)}`);
  let groupBy: GroupBy = $derived.by(() => {
    if (['soldering-fluxes', 'auxiliaries'].includes(family.id)) {
      return 'subFamily';
    }

    if (['solder-pastes', 'solder-wires', 'solder-alloys'].includes(family.id)) {
      return 'alloy';
    }

    return 'none';
  });

  let description = $derived.by(() => {
    const sorted = chain(products).sortBy('rankAmongProducts');
    const popular = sorted.filterBy('status', 'popular').toArray();
    const _new = sorted.filterBy('status', 'new').toArray();
    const promoted = sorted.filterBy('status', 'promoted').toArray();

    return [...popular, ..._new, ...promoted].map((p) => p.name).join(', ');
  });
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content="https://cdn.interflux.com/images/public/og/og-products.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={m.interflux_logo()} />
</svelte:head>

<ProductList {title} {products} {groupBy} {family} />
