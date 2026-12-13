<script lang="ts">
  import { PUBLIC_CDN_HOST as cdnHost } from '$env/static/public';
  import { Page, Modal } from '$lib/components';
  import { page } from '$app/state';
  import { getLocale, deLocalizeUrl } from '$lib/paraglide/runtime';
  import { m } from '$lib/paraglide/messages';
  import type { LayoutData } from './$types';
  import type { Snippet } from 'svelte';

  import '$lib/styles/app.scss';

  const mode = import.meta.env.MODE;
  const gitBranch = import.meta.env.BUILD_GIT_BRANCH;
  const gitRevision = import.meta.env.BUILD_GIT_COMMIT;
  const buildTime = import.meta.env.BUILD_TIME;

  const localeMap = {
    en: 'en_US',
    de: 'de_DE',
    fr: 'fr_FR',
    es: 'es_ES',
    nl: 'nl_BE',
    zh: 'zh_CN'
  } as const;

  let { data, children }: { data: LayoutData; children: Snippet } = $props();

  let locale = $derived(localeMap[getLocale()]);

  let canonicalPath = $derived(deLocalizeUrl(page.url).pathname);
</script>

<svelte:head>
  <title>Interflux Electronics</title>

  <link
    rel="icon"
    type="image/svg+xml"
    href="{cdnHost}/images/logos/secondary-interflux-electronics-symbol-1.svg"
    sizes="any"
  />

  <meta name="robots" content="index, follow" />

  <meta property="og:locale" content={locale} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://interflux.com{canonicalPath}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={m.interflux_logo()} />

  <link rel="canonical" href="https://interflux.com{canonicalPath}" />

  <link rel="alternate" hreflang="en" href="https://interflux.com{canonicalPath}" />
  <link rel="alternate" hreflang="de" href="https://interflux.de{canonicalPath}" />
  <link rel="alternate" hreflang="fr" href="https://interflux.fr{canonicalPath}" />
  <link rel="alternate" hreflang="nl" href="https://interflux.be{canonicalPath}" />
  <link rel="alternate" hreflang="zh" href="https://interflux.cn.com{canonicalPath}" />
  <link rel="alternate" hreflang="es" href="https://interflux.es{canonicalPath}" />

  <meta name="theme-color" content="#23578c" />
  <meta name="environment" content={mode} />
  <meta name="git-branch" content={gitBranch} />
  <meta name="git-revision" content={gitRevision} />
  <meta name="build-time" content={buildTime} />
  <meta name="built-with" content="Svelte 5 - https://svelte.dev/" />
  <meta name="built-by" content="Jan Werkhoven - jw@interflux.au" />
  <meta name="copyright" content="© since 1980 by Interflux Electronics NV ®" />
</svelte:head>

<Page device={data.device}>
  {@render children()}
</Page>

<Modal />
