<script lang="ts">
  import { m } from '$lib/paraglide/messages';
  import { markdown } from '$lib/helpers/markdown';
  import { toDefinitionList } from '$lib/helpers/toDefinitionList';
  import { PUBLIC_CDN_HOST as cdnHost } from '$env/static/public';
  import Button from '$lib/components/Button.svelte';
  import Svg from '$lib/components/Svg.svelte';
  import Accordion from '$lib/components/Accordion.svelte';
  import ResponsiveImage from '$lib/components/ResponsiveImage.svelte';
  import ResponsiveVideo from '$lib/components/ResponsiveVideo.svelte';
  import chain from '$lib/helpers/chain';
  import { getLanguages } from '$lib/helpers/getLanguages';
  import type { PageProps } from './$types';
  import type {
    Product,
    Use,
    Quality,
    Document,
    Image,
    Language,
    Video,
    OpenGraphImage
  } from '$lib/types';
  import type { Section } from '$lib/components/AccordionSection.svelte';

  let { data }: PageProps = $props();
  let product: Product = $derived(data.product);

  let status = $derived(product.status);

  let familyLabel = $derived.by(() => {
    return product.label || product.subFamily?.nameSingle || product.mainFamily?.nameSingle || '?';
  });

  let isReplaced = $derived(
    product.superiorProduct?.id && (status === 'outdated' || status === 'discontinued')
  );

  // IMAGES

  let images: Image[] = $derived.by(() => {
    return chain(product.productImages).filterBy('public').sortBy('rank').mapBy('image').toArray();
  });

  let avatar: Image | undefined = $derived(images.find((img) => img.path === product.avatarPath));
  let chosenImage: Image | undefined = $state(undefined);
  let heroImage: Image = $derived.by(() => {
    return chosenImage ? chosenImage : avatar ? avatar : images[0];
  });

  function setHero(image: Image) {
    chosenImage = image;
  }

  // VIDEOS

  let videos: Video[] = $derived.by(() => {
    return chain(product.productVideos).sortBy('rank').mapBy('video').toArray();
  });

  let hasVideos: boolean = $derived(videos.length > 0);

  // USES

  let uses: Use[] = $derived(product.uses || []);

  let usesExtended = $derived.by(() => {
    return uses.map((u) => {
      const iconURL = u.icon ? `${cdnHost}/${u.icon}` : `${cdnHost}/images/icons/check.svg`;

      return { ...u, iconURL };
    });
  });

  let useSections: Section[] = $derived.by(() => {
    return usesExtended.map((use) => {
      return {
        id: use.id,
        label: use.text,
        content: use.gist,
        iconURL: use.iconURL
      };
    });
  });

  let hasUses = $derived(useSections.length > 0);

  // QUALITIES

  let qualities: Quality[] = $derived(product.qualities || []);

  let qualitiesExtended = $derived.by(() => {
    return qualities.map((u) => {
      const iconURL = u.icon ? `${cdnHost}/${u.icon}` : `${cdnHost}/images/icons/check.svg`;

      return { ...u, iconURL };
    });
  });

  let qualitySections: Section[] = $derived.by(() => {
    return qualitiesExtended.map((quality) => {
      return {
        id: quality.id,
        label: quality.text,
        content: quality.gist,
        iconURL: quality.iconURL
      };
    });
  });

  let hasQualities = $derived(qualitySections.length > 0);

  // DOCUMENTS

  const languages: Language[] = getLanguages();

  let documents: Document[] = $derived(product.documents || []);

  let documentSections: Section[] = $derived.by(() => {
    return documents.map((doc) => {
      const variationParts = doc.variations.split(',');

      let links = variationParts.map((ext: string, i: number) => {
        let locale = ext.split('.')[0] || 'EN';
        let language = languages.find((l) => l.id === locale);

        return {
          id: i,
          label: language?.label || m.english(),
          url: `${cdnHost}/${doc.path}-${ext}`
        };
      });

      const n = links.length;

      const ext = (variationParts[0].split('.').at(-1) || 'pdf').toUpperCase();

      return {
        id: doc.id,
        label: `${doc.name} (${ext})`,
        content: m.available_in_x_languages({ count: n }),
        iconURL: `${cdnHost}/images/icons/file-download.svg`,
        links
      };
    });
  });

  let hasDocuments = $derived(documentSections.length > 0);

  // COMPLIANCE

  let compliesWithIpc = $derived.by(() => {
    return (
      product.compliesWithIpcjstd004A ||
      product.compliesWithIpcjstd004B ||
      product.compliesWithIpcjstd005
    );
  });

  let showCompliance = $derived.by(() => {
    return (
      compliesWithIpc ||
      product.compliesWithIec ||
      product.compliesWithRohs ||
      product.compliesWithIso
    );
  });

  let testResultsArray = $derived(product.testResults ? JSON.parse(product.testResults) : []);

  // SEO

  let title = $derived(product.name);
  let description = $derived(product.pitch || familyLabel);

  // Finds the best image to serve the Open Graph protocol (social media)
  // The logic below searches through all image variations and find the JPG
  // which has a width of exact 1200 (or closest to).
  let ogImage: OpenGraphImage | undefined = $derived.by(() => {
    const JPGs = product.avatarVariations
      ? product.avatarVariations.split(',').filter((x) => x.split('.')[1] === 'jpg')
      : [];

    if (!JPGs.length) {
      return undefined;
    }

    const optimalWidth: number = 1200;

    // ['200x200','400x400', ...]
    const sizes: string[] = JPGs.map((x) => x.split('.')[0].replace('@', ''));

    // [400, 200, 0, -200, ...]
    const distances: number[] = sizes.map((size) => {
      const width = Number(size.split('x')[0]);
      return width - optimalWidth;
    });

    // [400, 200, 0]
    const larger: number[] = distances.filter((d) => d >= 0);

    // [-200, ...]
    const smaller: number[] = distances.filter((d) => d < 0);

    // 0
    const closestDistance: number = larger.length ? Math.min(...larger) : Math.max(...smaller);

    // "1200x1200"
    const optimalSize: string | undefined = sizes.find((size) => {
      return Number(size.split('x')[0]) - optimalWidth === closestDistance;
    });

    if (!optimalSize) {
      return undefined;
    }

    const width: string = optimalSize.split('x')[0];
    const height: string = optimalSize.split('x')[1];
    const path = `${cdnHost}/${product.avatarPath}@${width}x${height}.jpg`;
    const alt = product.avatarAlt;

    return { path, width, height, alt };
  });

  let productURL = $derived(`https://interflux.com/product/${product.id}`);

  let microData = $derived.by(() => {
    const { id, name, pitch } = product;

    let productHash = {
      '@type': 'Product',
      '@id': productURL,
      url: productURL,
      name: name,
      category: familyLabel,
      description: pitch,
      brand: { '@type': 'Brand', name: 'Interflux Electronics' },
      manufacturer: { '@id': 'https://interflux.com' },
      productID: id,

      // TODO: all images
      image: ogImage ? [ogImage.path] : undefined
      // sku: "IF 2005M",
      // mpn: "IF 2005M",

      // TODO: qualities and uses
      // additionalProperty": [
      //   { "@type": "PropertyValue", "name": "Flash point", "value": "…" }
      // ],

      // TODO: compliance
      // "hasCertification": [
      //   { "@type": "Certification", "name": "IPC J-STD-004B" }
      // ],

      // TODO: documents
      // "subjectOf": [{ "@id": "https://cdn.interflux.com/…pdf" }],
      // DigitalDocument nodes (url, name, encodingFormat: application/pdf, inLanguage

      // TODO: superiorProduct
      // "isRelatedTo": { "@id": "https://interflux.com/product/…" },
    };

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://interflux.com',
          url: 'https://interflux.com',
          name: 'Interflux Electronics'
        },
        productHash
      ]
    };
  });

  let microDataScript = $derived(
    '<script type="application/ld+json">' + JSON.stringify(microData) + '</' + 'script>'
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />

  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />

  {#if ogImage}
    <meta property="og:image" content={ogImage.path} />
    <meta property="og:image:width" content={ogImage.width} />
    <meta property="og:image:height" content={ogImage.height} />
    <meta property="og:image:alt" content={ogImage.alt} />
  {/if}

  {@html microDataScript}
</svelte:head>

<div class="liner">
  <nav id="back-nav">
    <a href="/products/family/{product.mainFamily.id}">
      <Svg name="arrow-left" />
      <span>{m.see_all_x({ x: product.mainFamily.namePlural || '' })}</span>
    </a>
  </nav>

  <div class="columns">
    <article data-status={status}>
      <section id="hero">
        <div id="title">
          <h1 id="h1">{product.name}</h1>

          <div class="tags">
            <h2 class="blue">{familyLabel}</h2>

            {#if status === 'new'}
              <h2 class="orange">{m.new()}</h2>
            {/if}

            {#if status === 'popular'}
              <h2 class="orange">{m.popular()}</h2>
            {/if}

            {#if status === 'outdated'}
              <h2 class="blue">{m.outdated()}</h2>
            {/if}

            {#if status === 'discontinued'}
              <h2 class="red">{m.out_of_production()}</h2>
            {/if}
          </div>

          {#if isReplaced}
            <div id="replaced-by">
              <p>
                {m.a_has_been_replace_by_b({ a: product.name, b: product.superiorProduct.name })}
              </p>
              {#if product.pitch}
                <div id="pitch">
                  {@html markdown(product.pitch)}
                </div>
              {/if}
            </div>
          {:else}
            {#if product.pitch}
              <div id="pitch">
                {@html markdown(product.pitch)}
              </div>
            {/if}
          {/if}
        </div>

        {#if hasVideos}
          <ul class="videos">
            {#each videos as video (video.id)}
              <li>
                <ResponsiveVideo path={video.path} variations={video.variations} />
              </li>
            {/each}
          </ul>
        {/if}

        {#if heroImage}
          <div id="avatar">
            <ResponsiveImage
              path={heroImage.path}
              variations={heroImage.variations}
              caption={heroImage.caption}
              alt={heroImage.alt}
            />
          </div>
        {/if}

        {#if images.length > 1}
          <div id="images">
            {#each images as image (image.id)}
              <button
                type="button"
                class={image === heroImage ? 'hero' : 'npc'}
                onclick={() => setHero(image)}
              >
                <ResponsiveImage path={image.path} variations={image.variations} alt={image.alt} />
              </button>
            {/each}
          </div>
        {/if}
      </section>

      {#if product.summary}
        <section id="summary" class="markdown">
          <div>
            <h3>{m.summary()}</h3>
            <div class="two-columns">
              {@html markdown(product.summary)}
            </div>
          </div>
        </section>
      {/if}

      {#if hasUses}
        <section id="uses">
          {#if product.uses}
            <div>
              <h3 id="h3-uses">{m.suitable_for()}</h3>
              <Accordion sections={useSections} />
            </div>
          {/if}
        </section>
      {/if}

      {#if hasQualities}
        <section id="qualities">
          {#if product.qualities}
            <div>
              <h3>{m.key_advantages()}</h3>
              <Accordion sections={qualitySections} />
            </div>
          {/if}
        </section>
      {/if}

      {#if product.properties}
        <section id="properties">
          <div>
            <h3>
              {m.physical_and_chemical_properties()}
            </h3>

            {@html toDefinitionList(product.properties)}
          </div>
        </section>
      {/if}

      {#if showCompliance}
        <section id="compliance">
          <div>
            <h3>
              {m.quality_compliance()}
            </h3>
            <div class="single-column">
              {#if compliesWithIpc}
                <h4>IPC</h4>
                {#if product.compliesWithIpcjstd004A}
                  <p>
                    {@html markdown(m.complies_with_IPCJSTD004A({ product: product.name }), {
                      noParagraphs: true
                    })}
                  </p>
                {/if}

                {#if product.compliesWithIpcjstd004B}
                  <p>
                    {@html markdown(m.complies_with_IPCJSTD004B({ product: product.name }), {
                      noParagraphs: true
                    })}
                  </p>
                {/if}

                {#if product.compliesWithIpcjstd005}
                  <p>
                    {@html markdown(m.complies_with_IPCJSTD005({ product: product.name }), {
                      noParagraphs: true
                    })}
                  </p>
                {/if}
              {/if}

              {#if product.compliesWithIec}
                <h4>IEC</h4>
                <p>
                  {@html markdown(m.complies_with_IEC({ product: product.name }), {
                    noParagraphs: true
                  })}
                </p>
              {/if}

              {#if product.compliesWithRohs}
                <h4>RoHS</h4>
                <p>
                  {@html markdown(m.complies_with_ROHS({ product: product.name }), {
                    noParagraphs: true
                  })}
                </p>
              {/if}

              {#if product.compliesWithIso}
                <h4>ISO 9001</h4>
                <p>
                  {@html markdown(m.complies_with_ISO({ product: product.name }), {
                    noParagraphs: true
                  })}
                </p>
              {/if}

              {#if product.testResults}
                <h4>{m.test_results()}</h4>
                <table class="results">
                  <thead>
                    <tr>
                      <th>{m.property()}</th>
                      <th>{m.result()}</th>
                      <th>{m.method()}</th>
                    </tr>
                  </thead>

                  <tbody>
                    {#each testResultsArray as row, i (i)}
                      <tr>
                        {#each row as cell, i (i)}
                          <td>{@html markdown(cell)}</td>
                        {/each}
                      </tr>
                    {/each}
                  </tbody>
                </table>
              {/if}
            </div>
          </div>
        </section>
      {/if}

      {#if product.instructions}
        <section id="instructions">
          <div>
            <h3>{m.how_to_use({ product: product.name })}</h3>
            <div class="single-column">
              {@html markdown(product.instructions)}
            </div>
          </div>
        </section>
      {/if}

      <section>
        {#if hasDocuments}
          <div id="documents">
            <h3>{m.documents()}</h3>
            <Accordion sections={documentSections} />
          </div>
        {/if}
      </section>
    </article>

    <aside>
      <div class="sticky">
        <div class="box">
          <h4>{m.need_help()}</h4>
          <p>
            {m.ask_someone_with_experience()}
          </p>

          <Button
            label={m.ask_interflux()}
            icon="people"
            size="large"
            iconPosition="left"
            theme="primary orange"
            url="mailto:askinterflux.com"
          />
        </div>
      </div>
    </aside>
  </div>
</div>

<style lang="scss">
  @use '$lib/styles/components' as *;

  nav#back-nav {
    display: flex;
    padding-bottom: 30px;
    @include tablet {
      display: none;
    }
    @include mobile {
      display: none;
    }
    a {
      box-sizing: border-box;
      height: 42px;
      line-height: 42px;
      font-size: 16px;
      font-family: var(--regular);
      color: var(--blue-0);
      border: 1px solid #ddd;
      border-radius: 4px;
      box-sizing: border-box;
      padding: 0 25px 0 20px;
      display: flex;
      align-items: center;
      transition: all 200ms ease-out;
      transition-property:
        transform,
        padding border-color;
      &:hover,
      &:focus {
        border-color: var(--blue-0);
        transform: translateX(-10px);
        padding: 0 30px 0 25px;
      }
      &:focus {
        box-shadow: inset 0 0 0 1px var(--blue-0);
        outline: 0;
      }
      :global {
        svg {
          height: 9px;
          width: auto;
          margin-right: 10px;
          transition: transform 200ms ease-out;
          [fill] {
            fill: var(--blue-0);
          }
        }
      }
    }
  }

  .liner {
    margin: 0 auto;
    @include widescreen {
      max-width: calc(1070px); // 720px + 30px + 320px
      padding: 30px;
      padding-bottom: 70px;
    }
    @include desktop {
      max-width: vw(1070px);
      padding: vw(30px);
      padding-bottom: vw(70px);
    }
    @include tablet {
      padding: 3vw;
      padding-top: 12vw; // TODO
    }
    @include mobile {
      padding: 21vw 0 16vw; // TODO
    }
  }

  .columns {
    display: flex;
    @include tablet {
      flex-direction: column;
    }
    @include mobile {
      flex-direction: column;
    }
  }

  article {
    width: 100%;

    @include widescreen {
      max-width: 720px;
    }
    @include desktop {
      max-width: vw(720px);
    }

    &[data-status='discontinued'] {
      section {
        :global {
          h1,
          h2.blue,
          h3,
          h4,
          img,
          p,
          a,
          table {
            filter: grayscale(1) opacity(0.6);
          }
        }
      }
    }

    section {
      background: white;
      box-shadow: 0 4px 8px rgba(black, 0.05);
      & + section {
        @include widescreen {
          margin-top: 20px;
        }
        @include desktop {
          margin-top: vw(20px);
        }
        @include tablet {
          margin-top: 2vw;
        }
        @include mobile {
          margin-top: 6vw;
        }
      }
      > div {
        display: flex;
        flex-direction: column;
      }
    }

    h1 {
      // @include white-on-blue-text(1);
      font-family: var(--extra-bold);
      background: var(--blue-3);
      color: white;
      line-height: 145%;
      border-radius: 2px;
      @include widescreen {
        font-size: px(2.9vw);
        padding: px(0.2vw) px(1.4vw) 0;
      }
      @include desktop {
        font-size: 2.9vw;
        padding: 0.2vw 1.4vw 0;
      }
      @include tablet {
        font-size: 4.8vw;
        padding: 0.36vw 1.8vw 0;
      }
      @include mobile {
        font-size: 9vw;
        padding: 0.6vw 3vw 0;
      }
    }

    h2 {
      font-family: var(--regular);
      background: var(--grey-1);
      color: white;
      line-height: 165%;
      border-radius: 2px;
      @include widescreen {
        font-size: px(1.5vw);
        padding: px(0.1vw) px(0.8vw) 0;
      }
      @include desktop {
        font-size: 1.5vw;
        padding: 0.1vw 0.8vw 0;
      }
      @include tablet {
        font-size: 2.5vw;
        padding: 0.06vw 1.68vw 0;
      }
      @include mobile {
        font-size: 5vw;
        padding: 0.2vw 3vw 0;
      }
      &.blue {
        background: var(--blue-0);
      }
      &.orange {
        background: var(--orange-2);
        font-family: var(--bold);
      }
      &.red {
        background: var(--red-1);
      }
    }

    h3 {
      font-family: var(--extra-bold);
      color: var(--grey-7);
      @include widescreen {
        font-size: px(1.583vw);
        padding: 50px;
      }
      @include desktop {
        font-size: 1.583vw;
        padding: vw(50px);
      }
      @include tablet {
        font-size: 2.9vw;
        padding: 8vw 6vw;
      }
      @include mobile {
        font-size: 6vw;
        padding: 16vw 6vw;
      }
    }

    :global {
      h4 {
        font-family: var(--bold);
        font-size: 16px;
        color: white;
        background: var(--blue-3);
        align-self: flex-start;
        @include widescreen {
          font-size: px(1.33vw);
          padding: px(0.5vw) px(0.5vw) px(0.35vw);
        }
        @include desktop {
          font-size: 1.33vw;
          padding: 0.5vw 0.5vw 0.35vw;
        }
        @include tablet {
          font-size: 2.2vw;
          padding: 1vw 1.6vw 0.8vw;
        }
        @include mobile {
          font-size: 5vw;
          padding: 1.2vw 2vw 1vw;
        }
      }
    }

    h1 + .tags {
      @include widescreen {
        margin-top: px(1.4vw);
      }
      @include desktop {
        margin-top: 1.4vw;
      }
      @include tablet {
        margin-top: 2vw;
      }
      @include mobile {
        margin-top: 3vw;
      }
    }

    h2 + h2 {
      @include widescreen {
        margin-left: px(1.4vw);
      }
      @include desktop {
        margin-left: 1.4vw;
      }
      @include tablet {
        margin-left: 2vw;
      }
      @include mobile {
        margin-left: 3vw;
      }
    }

    .tags {
      & + #pitch,
      & + #replaced-by {
        @include widescreen {
          margin-top: px(3vw);
        }
        @include desktop {
          margin-top: 3vw;
        }
        @include tablet {
          margin-top: 4vw;
        }
        @include mobile {
          margin-top: 7vw;
        }
      }
    }

    #title + #avatar {
      @include widescreen {
        margin-top: px(1.66vw);
      }
      @include desktop {
        margin-top: 1.66vw;
      }
      @include tablet {
        margin-top: 4vw;
      }
      @include mobile {
        margin-top: 6vw;
      }
    }

    :global {
      h4 + p,
      h4 + table {
        @include widescreen {
          margin-top: px(1.33vw);
        }
        @include desktop {
          margin-top: 1.33vw;
        }
        @include tablet {
          margin-top: 3vw;
        }
        @include mobile {
          margin-top: 6vw;
        }
      }

      p + h4,
      table + h4,
      blockquote + p {
        @include widescreen {
          margin-top: px(2.66vw);
        }
        @include desktop {
          margin-top: 2.66vw;
        }
        @include tablet {
          margin-top: 5vw;
        }
        @include mobile {
          margin-top: 12vw;
        }
      }
    }

    .single-column,
    .two-columns {
      @include widescreen {
        padding: 0 50px 50px;
      }
      @include desktop {
        padding: 0 vw(50px) vw(50px);
      }
      @include tablet {
        padding: 0 6vw 6vw;
      }
      @include mobile {
        padding: 0 6vw 16vw;
      }
    }

    .single-column {
      display: flex;
      flex-direction: column;
    }

    .two-columns {
      @include widescreen {
        column-count: 2;
        column-gap: 50px;
      }
      @include desktop {
        column-count: 2;
        column-gap: vw(50px);
      }
    }

    :global {
      blockquote {
        p {
          color: white;
          line-height: 150%;
          font-family: var(--semi-bold);
          display: flex;
          flex-flow: wrap;
          @include widescreen {
            font-size: px(2.4vw);
          }
          @include desktop {
            font-size: 2.4vw;
          }
          @include tablet {
            font-size: 10vw;
          }
          @include mobile {
            font-size: 7vw;
          }
          span {
            flex-shrink: 0;
            line-height: 100%;
            margin-bottom: 2px;
            &.word {
              background: var(--green-1);
              padding: 6px 6px 4px;
              margin-right: -5px;
            }
            &.space {
              width: 2px;
            }
          }
          sup {
            font-size: 65%;
          }
        }
      }

      dl {
        display: flex;
        flex-wrap: wrap;
        @include widescreen {
          padding: 0 35px 35px;
        }
        @include desktop {
          padding: 0 vw(35px) vw(35px);
        }
        @include tablet {
          padding: 0 6vw 3vw;
          width: calc(100% - 6vw);
          transform: translateX(-3vw);
        }
        @include mobile {
          width: 100vw;
        }
        dt,
        dd {
          @include paragraph;
          box-sizing: border-box;
          line-height: 150%;
          @include widescreen {
            padding: 10px 15px;
          }
          @include desktop {
            padding: vw(10px) vw(15px);
          }
          @include tablet {
            padding: 2vw 3vw;
          }
          @include mobile {
            padding: 4vw 6vw;
          }
          &:nth-of-type(odd) {
            background: var(--grey-0);
          }
        }
        dt {
          @include widescreen {
            width: 30%;
          }
          @include desktop {
            width: 30%;
          }
          @include tablet {
            width: 100%;
            padding-bottom: 1vw;
          }
          @include mobile {
            width: 100%;
            padding-bottom: 1vw;
          }
          &:after {
            @include tablet {
              content: ':';
            }
            @include mobile {
              content: ':';
            }
            content: ':';
          }
        }
        dd {
          @include widescreen {
            width: 70%;
          }
          @include desktop {
            width: 70%;
          }
          @include tablet {
            width: 100%;
            padding-top: 0;
          }
          @include mobile {
            width: 100%;
            padding-top: 0;
          }
          ul {
            li {
              line-height: 150%;
            }
          }
        }
      }
    }

    table {
      border-spacing: 0;
      @include tablet {
        width: calc(100% + 6vw);
        transform: translateX(-3vw);
      }
      @include mobile {
        width: 100vw;
        transform: translateX(-6vw);
      }
      thead {
        @include mobile {
          display: none;
        }
      }
      tr {
        @include mobile {
          display: flex;
          flex-direction: column;
          padding: 6vw;
        }
        &:nth-child(even) {
          @include tablet {
            background: var(--grey-0);
          }
        }
        &:nth-child(odd) {
          @include mobile {
            background: var(--grey-0);
          }
        }
        &:first-child {
          th {
            @include widescreen {
              border-top: 1px solid var(--grey-1);
            }
            @include desktop {
              border-top: 1px solid var(--grey-1);
            }
            @include tablet {
              border-top: 1px solid var(--grey-1);
            }
          }
        }
        td,
        th {
          @include paragraph;
          flex-shrink: 0;
          text-align: left;
          box-sizing: border-box;
          line-height: 150%;
          @include widescreen {
            border-bottom: 1px solid var(--grey-1);
            border-right: 1px solid var(--grey-1);
            padding: 10px 15px;
          }
          @include desktop {
            border-bottom: 1px solid var(--grey-1);
            border-right: 1px solid var(--grey-1);
            padding: vw(10px) vw(15px);
          }
          @include tablet {
            border-bottom: 1px solid var(--grey-1);
            border-right: 1px solid var(--grey-1);
            padding: 1vw 3vw;
          }
          @include mobile {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-start;
            width: 100%;
          }
          &:first-child {
            @include tablet {
              border-left: 1px solid var(--grey-1);
            }
            @include widescreen {
              border-left: 1px solid var(--grey-1);
            }
            @include desktop {
              border-left: 1px solid var(--grey-1);
            }
          }
        }
        th {
          font-family: var(--regular);
          color: var(--grey-7);
          background: var(--grey-0);
        }
      }
    }

    #hero {
      @include widescreen {
        padding: 50px;
      }
      @include desktop {
        padding: vw(50px);
      }
      @include tablet {
        padding: 6vw;
      }
      @include mobile {
        padding: 16vw 6vw;
      }
      #title {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        .tags {
          display: flex;
        }
      }

      #avatar {
        @include widescreen {
          margin-top: px(3vw);
          height: 720px - 50px - 50px;
        }
        @include desktop {
          margin-top: 3vw;
          height: vw(720px - 50px - 50px);
        }
        @include tablet {
          height: 100vw - 6vw - 6vw - 3vw - 3vw;
        }
        @include mobile {
          height: 100vw - 6vw - 6vw;
          width: calc(100vw);
          transform: translateX(-6vw);
        }
        :global {
          figure {
            height: 100%;
            a {
              background-color: transparent;
            }
          }
        }
      }

      #images {
        padding: 0;
        display: flex;
        flex-flow: wrap;
        justify-content: center;
        @include widescreen {
          gap: 5px;
          margin-top: 5px;
        }
        @include desktop {
          gap: vw(5px);
          margin-top: vw(5px);
        }
        @include tablet {
          gap: 1vw;
          margin-top: 1vw;
        }
        @include mobile {
          gap: 1.5vw;
          margin-top: 1.5vw;
          width: calc(100vw);
          transform: translateX(-6vw);
        }
        button {
          outline: 0;
          border: 0;
          padding: 0;
          transition: transform 100ms ease;
          outline: 0 solid white;
          box-shadow: 0;
          transform: scale(1);
          cursor: pointer;
          &:hover,
          &:focus {
            z-index: 1;
            transform: scale(1.15);
          }
          &.hero {
            z-index: 2;
            transform: scale(1.3);
          }
          &:hover,
          &:focus,
          &.hero {
            transform-origin: center;
            @include widescreen {
              box-shadow: 0 px(0.2vw) px(0.3vw) rgba(black, 0.2);
              outline: 4px solid white;
            }
            @include desktop {
              box-shadow: 0 0.2vw 0.3vw rgba(black, 0.2);
              outline: vw(4px) solid white;
            }
            @include tablet {
              box-shadow: 0 0.5vw 0.8vw rgba(black, 0.2);
              outline: 0.8vw solid white;
            }
            @include mobile {
              box-shadow: 0 1vw 2vw rgba(black, 0.2);
              outline: 1.5vw solid white;
            }
          }
          :global {
            figure {
              @include widescreen {
                // max 10 thumbs in a row
                // keep even number so that 11th would center more aesthetically
                // 620 - (57.5 * 10) - (5 * 9) = 57.5px
                width: 57.5px;
                height: 57.5px;
              }
              @include desktop {
                width: vw(57.5px);
                height: vw(57.5px);
              }
              @include tablet {
                // max 8 thumbs in one row
                // keep even number so that 9th would center more aesthetically
                // 100 - 3 - 6 - 6 - 3 - 7 = 75vw to divide by 8
                width: calc(75vw / 8);
                height: calc(75vw / 8);
              }
              @include mobile {
                // max 6 thumbs in one row
                // keep even number so that 7th would center more aesthetically
                // 100 - (7 * 1.5) = 89.5vw to divide by 6
                width: calc(89.5vw / 6);
                height: calc(89.5vw / 6);
              }
              figcaption {
                display: none;
              }
            }
          }
        }
      }
    }

    section#compliance {
      table {
        td,
        th {
          &:nth-child(1) {
            flex: 4;
          }
          &:nth-child(2) {
            flex: 1;
          }
          &:nth-child(3) {
            flex: 5;
          }
          :global {
            mark {
              display: inline-block;
              font-family: var(--semi-bold);
              background: var(--green-1);
              color: white;
              line-height: 100%;
              padding: 4px;
              border-radius: 2px;
              white-space: nowrap;
            }
          }
        }
      }
    }

    ul.videos {
      padding: 30px 0;
      display: flex;
      flex-direction: column;
      gap: 30px;
    }
  }

  aside {
    flex-shrink: 0;
    @include widescreen {
      width: 320px;
      margin-left: 30px;
    }
    @include desktop {
      width: vw(320px);
      margin-left: vw(30px);
    }
    @include tablet {
      margin: 3vw 0 6vw;
      width: 100%;
    }
    @include mobile {
      margin: 10vw 0 10vw;
      width: 100%;
    }
    .sticky {
      @include widescreen {
        position: sticky;
        top: 30px;
        bottom: 0;
      }
      @include desktop {
        position: sticky;
        top: vw(30px);
        bottom: 0;
      }
      .box {
        display: flex;
        flex-direction: column;
        border: 1px solid #e3e3e3;
        @include widescreen {
          padding: 20px;
        }
        @include desktop {
          padding: vw(20px);
        }
        @include tablet {
          max-width: 45%;
          margin: 0 auto;
          padding: 4vw;
        }
        @include mobile {
          padding: 20px; // TODO
        }
      }
    }
    :global {
      a {
        & + a {
          margin-top: 12px;
        }
      }
      h4 {
        @include paragraph;
        font-family: var(--bold);
        padding: 0 15px;
        margin-top: 10px;
      }
      p {
        padding: 0 15px;
      }
      a + h4 {
        margin-top: 40px;
      }
      h4 + p {
        margin-top: 10px;
      }
      p + a {
        margin-top: 20px;
      }
    }
  }
</style>
