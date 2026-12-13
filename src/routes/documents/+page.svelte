<script lang="ts">
  import { PUBLIC_CDN_HOST } from '$env/static/public';
  import { modal } from '$lib/state/modal.svelte';
  import { mark, downcase } from '$lib/helpers';
  import { m } from '$lib/paraglide/messages';
  import { mobile } from '$lib/state/media.svelte';
  import { getLanguages } from '$lib/helpers/getLanguages';
  import chain from '$lib/helpers/chain';
  import Svg from '$lib/components/Svg.svelte';
  import HeaderHero from '$lib/components/HeaderHero.svelte';
  import Pills from '$lib/components/Pills.svelte';
  import TextInput from '$lib/components/TextInput.svelte';
  import Button from '$lib/components/Button.svelte';
  import RequestDocumentModal from '$lib/components/RequestDocumentModal.svelte';
  import type { PageProps } from './$types';
  import type { Option } from '$lib/components/Pills.svelte';
  import type { Document, DocumentVariation, Product, Language, Category } from '$lib/types';

  let { data }: PageProps = $props();

  let documents: Document[] = $derived(data.documents);
  let products: Product[] = $derived(data.products);

  const categories: Category[] = [
    { id: 'TD', label: 'TD', long: m.td(), icon: 'file-spreadsheet' },
    { id: 'SDS', label: 'SDS', long: m.sds(), icon: 'file-medical' },
    { id: 'REACH', label: m.reach(), icon: 'flask-potion' },
    { id: 'certificates', label: m.certificate(), icon: 'file-certificate' },
    { id: 'declarations', label: m.declaration(), icon: 'megaphone' },
    { id: 'webinars', label: downcase(m.webinar()), icon: 'video' },
    { id: 'guides', label: m.guide(), icon: 'lightbulb' },
    { id: 'presentations', label: m.presentation(), icon: 'presentation' }
  ];

  const languages: Language[] = getLanguages();

  // The filters as set by the users
  let query: string | undefined = $state(undefined);
  let category: Option | undefined = $state(undefined);
  let language: Option | undefined = $state(undefined);

  // Extend the list of Document records as served by the API:
  //
  // * Create 1 row per translation variant on Document record
  // * Create 1 row per product for SDS
  // * Create 1 row for REACH
  //
  let variations: DocumentVariation[] = $derived.by(() => {
    const english = languages.find((l) => l.id === 'EN');
    const sds = categories.find((c) => c.id === 'SDS');
    const reach = categories.find((c) => c.id === 'REACH');

    if (!english || !sds || !reach) {
      return [];
    }

    const list: DocumentVariation[] = documents
      .map((doc: Document) => {
        return doc.variations.split(',').map((ext: string) => {
          let language = languages.find((l) => l.id === ext.split('.')[0]);
          let category = categories.find((c) => c.id === doc.documentCategory.id);

          // For documents without language naming convention, assume English.
          if (!language) {
            language = english;
          }

          // Guard
          if (!category) {
            category = { id: 'document', label: 'document', icon: 'document' };
          }

          return {
            id: `${doc.path}-${ext}`,
            label: doc.name,
            language,
            category,
            url: `${PUBLIC_CDN_HOST}/${doc.path}-${ext}`
          };
        });
      })
      .flat();

    products.forEach((p: Product) => {
      list.push({
        id: p.id,
        label: `SDS ${p.name}`,
        language: english,
        category: sds,
        onClick: (v: DocumentVariation) => modal.open(RequestDocumentModal, { variation: v })
      });
    });

    list.push({
      id: 'reach',
      label: m.reach_related_docs(),
      language: english,
      category: reach,
      onClick: (v: DocumentVariation) => modal.open(RequestDocumentModal, { variation: v })
    });

    return list;
  });

  // The document list is always shown alphabetically
  let variationsSorted = $derived(chain(variations).sortBy('label').toArray());

  // Remove documents which do not match the user inputs:
  //
  // * query
  // * category
  // * language
  //
  let variationsFiltered = $derived.by(() => {
    let arr = variationsSorted;

    // Split search queries in to words so that "pac mlf" would show "IF Pacific 2009MLF"
    if (query) {
      const words = query.trim().split(' ');

      // Filter the original list
      arr = arr.filter((v: DocumentVariation) => {
        // All words in the search query must match
        return words.every((word) => {
          const regex = new RegExp(word, 'gi');

          return regex.test(v.label);
        });
      });
    }

    if (category) {
      arr = arr.filter((v: DocumentVariation) => v.category?.id === category?.id);
    }

    if (language) {
      arr = arr.filter((v: DocumentVariation) => v.language?.id === language?.id);
    }

    return arr;
  });

  let count = $derived(variationsFiltered.length);
  let count_in_words = $derived.by(() => {
    if (query && count < 1) {
      return m.no_matches_for({ query });
    }

    if (query && count === 1) {
      return m.one_document();
    }

    return m.many_documents({ count });
  });

  // The amount of docs shown on page load
  const TRUNC = 12;

  // Truncate the list on page load
  let showAll = $state(false);

  // The documents the user gets to see (after extend, sort, filter and truncate)
  let variationsShown: DocumentVariation[] = $derived(
    showAll ? variationsFiltered : variationsFiltered.slice(0, TRUNC)
  );

  // As users apply filters, the available categories shrinks
  let categoryOptions: Option[] = $derived.by(() => {
    return categories.filter((cat) => {
      return variationsFiltered.find((v: DocumentVariation) => v.category.id === cat.id);
    });
  });

  // As users apply filters, the available languages shrinks
  let languageOptions: Option[] = $derived.by(() => {
    return languages.filter((lang) => {
      return variationsFiltered.find((v: DocumentVariation) => v.language.id === lang.id);
    });
  });

  // SEO

  const title = m.documents();
  const description = m.seo_documents_desc();
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content="https://cdn.interflux.com/images/public/og/og-documents.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={m.interflux_logo()} />
</svelte:head>

{#snippet rowContent(v: DocumentVariation)}
  <div class="labels">
    {#if mobile.current}
      <p>
        {#if query}
          {@html mark(v.label, query)}
        {:else}
          {v.label}
        {/if}

        {#if v.language}
          | {v.language.label}
        {/if}

        {#if v.category}
          | {v.category.long || v.category.label}
        {/if}
      </p>
    {:else}
      <div class="left">
        <p>
          {#if query}
            {@html mark(v.label, query)}
          {:else}
            {v.label}
          {/if}
        </p>
      </div>

      <div class="right">
        {#if v.language}
          <p><small>{v.language.label}</small></p>
        {/if}

        {#if v.category}
          <p><small>{v.category.long || v.category.label}</small></p>
        {/if}
      </div>
    {/if}
  </div>

  <div class="icon">
    <Svg name={v.category.icon} />
  </div>
{/snippet}

<HeaderHero h1={m.documents()} theme="one" />

<section id="search">
  <div class="liner">
    <h2 class={mobile.current ? 'label' : 'h2'}>{m.document_search_h2()}</h2>

    <div class="fields">
      <div class="filter">
        <TextInput
          size={mobile.current ? 'medium' : 'large'}
          theme="grey-border"
          icon="search"
          onKeyUp={(e) => (query = e.currentTarget.value)}
        />
      </div>

      {#if categoryOptions.length > 0 || category}
        <div class="filter">
          <h3 class="label">{m.category()}</h3>

          <Pills
            options={categoryOptions}
            selected={category}
            onSelect={(option: Option | undefined) => (category = option)}
          />
        </div>
      {/if}

      {#if languageOptions.length > 0 || language}
        <div class="filter">
          <h3 class="label">{m.language()}</h3>

          <Pills
            options={languageOptions}
            selected={language}
            onSelect={(option: Option | undefined) => (language = option)}
          />
        </div>
      {/if}
    </div>

    <div class="results">
      <p class="count">{count_in_words}</p>
      {#if count > 0}
        <div class="documents">
          {#each variationsShown as doc (doc.id)}
            {#if doc.url}
              <a href={doc.url} target="_blank" class="document">
                {@render rowContent(doc)}
              </a>
            {/if}

            {#if doc.onClick}
              {@const onClick = doc.onClick}
              <button onclick={() => onClick(doc)} class="document">
                {@render rowContent(doc)}
              </button>
            {/if}
          {/each}
        </div>
      {/if}
      {#if count > TRUNC}
        <div class="expand">
          {#if showAll}
            <Button
              label={m.show_less()}
              onClick={() => (showAll = false)}
              theme="secondary"
              size="medium"
            />
          {:else}
            <Button
              label={`${m.show_all()} (${count})`}
              onClick={() => (showAll = true)}
              theme="secondary"
              size="medium"
            />
          {/if}
        </div>
      {/if}
    </div>
  </div>
</section>

<section id="request">
  <div class="liner">
    <h2 class="h2">{m.document_request_h2()}</h2>
    <p class="p">{m.document_request_p()}</p>
    <Button
      label="Request document"
      theme="primary orange"
      size="large"
      icon="email"
      onClick={() => modal.open(RequestDocumentModal)}
    />
  </div>
</section>

<style lang="scss">
  @use '$lib/styles/components' as *;

  .liner {
    width: 100%;
    margin: 0 auto;
    @include widescreen {
      max-width: 800px;
    }
    @include desktop {
      max-width: vw(800px);
    }
  }

  #search {
    .liner {
      display: flex;
      flex-direction: column;
      @include widescreen {
        padding-top: 80px;
        gap: 30px;
      }
      @include desktop {
        padding-top: vw(80px);
        gap: vw(30px);
      }
      @include tablet {
        gap: 0;
      }
      @include mobile {
        gap: 0;
      }
    }

    h2 {
      @include tablet {
        padding: 5vw;
      }
      @include mobile {
        padding: 10vw 5vw 2vw;
      }
    }

    .fields {
      display: flex;
      flex-direction: column;

      @include widescreen {
        gap: 10px;
      }
      @include desktop {
        gap: vw(10px);
      }
      @include tablet {
        padding: 0 5vw 5vw;
        gap: 2vw;
      }
      @include mobile {
        padding: 0 5vw 5vw;
        gap: 0;
      }

      .filter {
        display: flex;
        @include widescreen {
          min-height: 36px;
        }
        @include desktop {
          min-height: vw(36px);
        }
        @include tablet {
          flex-direction: column;
        }
        @include mobile {
          flex-direction: column;
        }
        &:first-child {
          @include widescreen {
            margin-bottom: 20px;
          }
          @include desktop {
            margin-bottom: vw(20px);
          }
        }
        h3 {
          @include widescreen {
            width: 90px;
            line-height: 35px;
            flex-shrink: 0;
          }
          @include desktop {
            width: vw(90px);
            line-height: vw(35px);
            flex-shrink: 0;
          }
          @include tablet {
            padding: 0 0 1vw;
          }
          @include mobile {
            padding: 5vw 0 2vw;
          }
        }
      }
    }

    .results {
      background-color: var(--grey-0);
      display: flex;
      flex-direction: column;
      @include widescreen {
        gap: 20px;
        padding: 20px;
      }
      @include desktop {
        gap: vw(20px);
        padding: vw(20px);
      }
      @include tablet {
        padding-bottom: 2vw;
      }
      @include mobile {
        padding-bottom: 2vw;
      }
      p.count {
        line-height: 100%;
        @include widescreen {
        }
        @include desktop {
        }
        @include tablet {
          padding: 3vw 5vw 1vw;
        }
        @include mobile {
          padding: 5vw 5vw 3vw;
        }
      }
      .documents {
        display: flex;
        flex-direction: column;
        @include widescreen {
          gap: 10px;
        }
        @include desktop {
          gap: vw(10px);
        }
        @include tablet {
          gap: 1vw;
          padding: 2vw;
        }
        @include mobile {
          gap: 2vw;
          padding: 2vw;
        }
        .document {
          display: flex;
          align-items: stretch;
          background: none;
          border: none;
          padding: 0;
          color: var(--grey-7);
          &:hover,
          &:focus {
            cursor: pointer;
            box-shadow: 0 3px 6px rgba(black, 0.2);
            border-radius: 3px;
            outline: 0;
            .labels {
              border-color: var(--green-1);
              box-shadow: 0 0 0 1px var(--green-1);
            }
            .icon {
              border-color: var(--green-1);
              box-shadow: 0 0 0 1px var(--green-1);
            }
          }
          .labels {
            background-color: white;
            border: 1px solid var(--grey-2);
            border-right: 0;
            display: flex;
            box-sizing: border-box;
            width: 100%;
            transition: box-shadow 400ms var(--ease-out-expo);
            text-align: left;

            @include widescreen {
              min-height: 50px;
              padding: 10px 20px;
              border-radius: 3px 0 0 3px;
              justify-content: space-between;
              align-items: center;
            }
            @include desktop {
              min-height: vw(50px);
              padding: vw(10px) vw(20px);
              border-radius: vw(3px) 0 0 vw(3px);
              justify-content: space-between;
              align-items: center;
            }
            @include tablet {
              justify-content: space-between;
              align-items: center;
              padding: 2vw 3vw;
              border-radius: 0.5vw 0 0 0.5vw;
            }
            @include mobile {
              flex-direction: column;
              padding: 2vw 3vw;
              border-radius: 1vw 0 0 1vw;
            }

            .right {
              display: flex;
              align-items: center;
              @include widescreen {
                gap: 20px;
              }
              @include desktop {
                gap: vw(20px);
              }
              @include tablet {
                gap: 1vw;
              }
              p {
                font-size: 15px;
                color: var(--grey-5);
                margin: 0;
              }
            }
          }

          .icon {
            background-color: var(--green-1);
            border: 1px solid var(--green-2);
            display: flex;
            justify-content: center;
            align-items: center;
            flex-shrink: 0;
            @include widescreen {
              width: 50px;
              border-radius: 0 5px 5px 0;
            }
            @include desktop {
              width: vw(50px);
              border-radius: 0 vw(5px) vw(5px) 0;
            }
            @include tablet {
              width: 6vw;
              border-radius: 0 0.5vw 0.5vw 0;
            }
            @include mobile {
              width: 10vw;
              border-radius: 0 1vw 1vw 0;
            }
          }
        }
      }
      .expand {
        display: flex;
        justify-content: center;
      }
    }
  }

  #request {
    @include widescreen {
      padding: 80px 0 100px;
    }
    @include desktop {
      padding: vw(80px) 0 vw(100px);
    }
    @include tablet {
      padding: 10vw 5vw;
    }
    @include mobile {
      padding: 30vw 5vw;
    }
    h2 {
      line-height: 100%;
    }
    .liner {
      display: flex;
      flex-direction: column;
      gap: 20px;
      align-items: flex-start;
    }
    p {
      max-width: 400px;
    }
  }
</style>
