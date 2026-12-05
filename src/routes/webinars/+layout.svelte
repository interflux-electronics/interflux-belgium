<script lang="ts">
  import WebinarEvent from '$lib/components/WebinarEvent.svelte';
  import Image from '$lib/components/Image.svelte';
  import chain from '$lib/helpers/chain';
  import { m } from '$lib/paraglide/messages';
  import { markdown } from '$lib/helpers/markdown';
  import { PUBLIC_CDN_HOST } from '$env/static/public';
  import type { Webinar } from '$lib/types';
  import type { LayoutProps } from './$types';

  let { data, children }: LayoutProps = $props();

  let webinars: Webinar[] = $derived(data.webinars);

  let _webinars = $derived.by(() => {
    return webinars.map((webinar: Webinar) => {
      const { startTime } = webinar;

      const startTimeUTC = format(startTime, 'UTC');
      const startTimeBelgium = format(startTime, 'Europe/Brussels');
      const startTimeSingapore = format(startTime, 'Asia/Singapore');
      const startTimeMelbourne = format(startTime, 'Australia/Melbourne');
      const humanStartDate = '16 Oct 2021'; // TODO
      const kebabStartDate = '2021-10-16'; // TODO
      const isoStartDate = new Date(webinar.startTime).toISOString();

      return {
        ...webinar,
        startTimeUTC,
        startTimeBelgium,
        startTimeSingapore,
        startTimeMelbourne,
        humanStartDate,
        kebabStartDate,
        isoStartDate
      };
    });
  });

  let pastWebinars: Webinar[] = $derived(chain(_webinars).rejectBy('isUpcoming').toArray());

  function format(time: number, timezone: string) {
    return time
      ? new Date(time)
          .toLocaleString('sv', {
            timeZone: timezone,
            dateStyle: 'short',
            timeStyle: 'short'
          })
          .replace(/-/g, '/')
          .replace(' ', ', ')
      : null;
  }
</script>

<section id="hero">
  <div class="liner">
    <h1>{m.webinars()}</h1>
  </div>
</section>

<section id="videos">
  <ul>
    <li id="lead">
      <div id="host">
        <h2 class="h3">{m.speaker()}</h2>
        <Image src="{PUBLIC_CDN_HOST}/images/people/steven-teliszewski@160x160.jpg" />
        <p>
          <span>Steven Teliszewski</span>
          <span>{m.coo_at_interflux()}</span>
          <span>{m.many_years_experience()}</span>
        </p>
      </div>

      <div id="audience">
        <h2 class="h3">{m.audience()}</h2>
        <ul>
          <li>✅ {m.production_managers()}</li>
          <li>✅ {m.process_engineers()}</li>
          <li>✅ {m.production_engineers()}</li>
          <li>✅ {m.machine_operators()}</li>
          <li>✅ {m.quality_control()}</li>
        </ul>
      </div>
    </li>

    {#each pastWebinars as webinar (webinar.id)}
      <WebinarEvent {webinar} />
    {/each}
  </ul>
</section>

{@render children()}

<style lang="scss">
  @use '$lib/styles/components' as *;

  h1 {
    font-family: var(--extra-bold);
    color: white;
    line-height: 100%;
    text-align: center;
    @include widescreen {
      font-size: 40px;
    }
    @include desktop {
      font-size: vw(40px);
    }
    @include tablet {
      font-size: vw-tablet(40px);
    }
    @include mobile {
      font-size: vw-mobile(40px);
    }
  }

  #hero {
    position: relative;
    overflow: hidden;
    .liner {
      position: relative;
      z-index: 1;
      max-width: 100vw;
      background-image: url('#{$cdn}/images/public/hero-circuit-boards-green-2@1200x320.jpg');
      background-size: cover;
      background-position: 50% 100%;
      background-color: var(--green-3);
      @include widescreen {
        padding: 185px 0 95px;
      }
      @include desktop {
        padding: vw(185px) 0 vw(95px);
      }
      @include tablet {
        padding: 32vw 0 20vw;
      }
      @include mobile {
        padding: 50vw 0 36vw;
      }
    }
  }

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
      gap: vw(40px); // larger than .webinar
      width: vw(500px); // same
      padding: vw(30px); // same
      margin: vw(10px); // same
    }
    @include tablet {
      // TODO
    }
    @include mobile {
      // TODO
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
        // TODO
      }
      @include mobile {
        // TODO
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
            width: vw-tablet(100px);
          }
          @include mobile {
            width: vw-mobile(100px);
          }
        }
      }
    }

    #audience {
      ul {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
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
      padding: 10vw 0;
    }
    @include mobile {
      padding: 80px 0; // TODO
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
        // TODO
      }
      @include mobile {
        // TODO
      }
    }
  }
</style>
