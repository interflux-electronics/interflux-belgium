<script lang="ts">
  import { m } from '$lib/paraglide/messages';
  import chain from '$lib/helpers/chain';
  import ProductList from '$lib/components/ProductList.svelte';
  import type { PageProps } from './$types';
  import type { Product, GroupBy } from '$lib/types';

  let { data }: PageProps = $props();
  let products: Product[] = $derived(data.products);
  let groupBy: GroupBy = 'mainFamily';
  let title = m.all_products();
  let description = $derived.by(() => {
    return chain(products)
      .filterBy('onFrontPage')
      .sortBy('frontPageRank')
      .toArray()
      .map((p) => p.name)
      .join(', ');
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

<ProductList {title} {products} {groupBy} />
