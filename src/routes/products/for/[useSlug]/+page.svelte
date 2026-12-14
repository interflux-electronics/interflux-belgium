<script lang="ts">
  import ProductList from '$lib/components/ProductList.svelte';
  import chain from '$lib/helpers/chain';
  import { m } from '$lib/paraglide/messages';
  import type { PageProps } from './$types';
  import type { Use, Product, GroupBy } from '$lib/types';

  let { data }: PageProps = $props();
  let use: Use = $derived(data.use);
  let products: Product[] = $derived(use.products || []);
  let title = $derived(`Products for ${use.text}`); // TODO
  let groupBy: GroupBy = 'mainFamilyForUse';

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

<ProductList {title} {products} {groupBy} {use} />
