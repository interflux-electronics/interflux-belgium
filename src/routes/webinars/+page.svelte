<script lang="ts">
  import HeaderHero from '$lib/components/HeaderHero.svelte';
  import WebinarEvent from '$lib/components/WebinarEvent.svelte';
  import Image from '$lib/components/Image.svelte';
  import chain from '$lib/helpers/chain';
  import { m } from '$lib/paraglide/messages';
  import { PUBLIC_CDN_HOST } from '$env/static/public';
  import type { Webinar } from '$lib/types';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  let webinars: Webinar[] = $derived(data.webinars);

  let pastWebinars: Webinar[] = $derived(chain(webinars).rejectBy('isUpcoming').toArray());

  let stevenYears = $derived(new Date().getFullYear() - 1999);

  const title = m.webinars();
  const description = m.seo_webinars_desc();
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content="https://cdn.interflux.com/images/public/og/og-webinars.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={m.interflux_logo()} />
</svelte:head>

<HeaderHero h1={m.webinars()} theme="three" />

<section id="videos">
  <ul>
    <li id="lead">
      <div id="host">
        <h2 class="h3">{m.speaker()}</h2>
        <Image src="{PUBLIC_CDN_HOST}/images/people/steven-teliszewski@160x160.jpg" />
        <p>
          <span>Steven Teliszewski</span>
          <span>{m.coo_at_interflux()}</span>
          <span>{m.many_years_experience({ years: stevenYears })}</span>
        </p>
      </div>

      <div id="audience">
        <h2 class="h3">{m.audience()}</h2>
        <ul>
          <li>✅ <span>{m.production_managers()}</span></li>
          <li>✅ <span>{m.process_engineers()}</span></li>
          <li>✅ <span>{m.production_engineers()}</span></li>
          <li>✅ <span>{m.machine_operators()}</span></li>
          <li>✅ <span>{m.quality_control()}</span></li>
        </ul>
      </div>
    </li>

    {#each pastWebinars as webinar (webinar.id)}
      <WebinarEvent {webinar} />
    {/each}
  </ul>
</section>

<style lang="scss">
  @use '$lib/styles/components' as *;

  #lead {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    @include widescreen {
      gap: 40px; // larger than .webinar
      width: 500px; // same
      padding: 40px; // same
      margin: 10px; // same
    }
    @include desktop {
      gap: vw(40px);
      width: vw(500px);
      padding: vw(30px);
      margin: vw(10px);
    }
    @include tablet {
      gap: 6vw;
      width: 80vw;
      padding: 6vw;
    }
    @include mobile {
      gap: 6vw;
      width: 100vw;
      padding: 12vw 6vw;
    }

    #host,
    #audience {
      display: flex;
      flex-direction: column;
      align-items: center;
      @include widescreen {
        gap: 20px;
      }
      @include desktop {
        gap: vw(20px);
      }
      @include tablet {
        gap: 2vw;
      }
      @include mobile {
        gap: 4vw;
      }
    }

    #host {
      p {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      :global {
        picture {
          overflow: hidden;
          border-radius: 50%;
          @include widescreen {
            width: 100px;
          }
          @include desktop {
            width: vw(100px);
          }
          @include tablet {
            width: 16vw;
          }
          @include mobile {
            width: 28vw;
          }
        }
      }
    }

    #audience {
      ul {
        display: flex;
        flex-direction: column;
        align-items: center;
        @include widescreen {
          gap: 10px;
        }
        @include desktop {
          gap: vw(10px);
        }
        @include tablet {
          gap: 1vw;
        }
        @include mobile {
          gap: 3vw;
        }
        li {
          display: flex;
          @include widescreen {
            gap: 10px;
          }
          @include desktop {
            gap: vw(10px);
          }
          @include tablet {
            gap: 1vw;
          }
          @include mobile {
            gap: 2vw;
          }
        }
      }
    }
  }

  #videos {
    display: flex;
    justify-content: center;
    background-color: var(--grey-0);
    @include widescreen {
      padding: 80px 0;
    }
    @include desktop {
      padding: vw(80px) 0;
    }
    @include tablet {
      padding: 1vw 0 8vw;
    }
    @include mobile {
      padding: 0;
    }
    > ul {
      position: relative;
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      @include widescreen {
        width: 1560px;
      }
      @include desktop {
        width: vw(1560px);
      }
      @include tablet {
        width: 100vw;
      }
      @include mobile {
        width: 100vw;
      }
    }
  }
</style>
