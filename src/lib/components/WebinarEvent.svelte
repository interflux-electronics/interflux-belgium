<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import ResponsiveVideo from '$lib/components/ResponsiveVideo.svelte';
  import { m } from '$lib/paraglide/messages';
  import { PUBLIC_CDN_HOST } from '$env/static/public';
  import type { Webinar } from '$lib/types';

  interface Props {
    webinar: Webinar;
  }

  let { webinar }: Props = $props();

  let video: { play: () => void } | undefined = $state();
  let playing = $state(false);
  let humanStartDate = $derived.by(() => {
    return webinar.startTime
      ? new Date(webinar.startTime).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        })
      : null;
  });
</script>

<li class="webinar">
  <div class="content">
    <h2 class="h3">{webinar.title}</h2>
    <p class="date"><small>{humanStartDate}</small></p>
    <p>{webinar.topic}</p>
  </div>

  <ResponsiveVideo
    bind:this={video}
    bind:playing
    path={webinar.video.path}
    variations={webinar.video.variations}
  />

  <div class="actions">
    {#if !playing}
      <Button
        label={m.play_video()}
        theme="primary orange"
        size="medium"
        icon="play"
        iconPosition="left"
        onClick={() => video?.play()}
      />
    {/if}

    <Button
      label={m.download_slides()}
      theme="primary green"
      size="medium"
      icon="cloud-download"
      iconPosition="left"
      url="{PUBLIC_CDN_HOST}/{webinar.document.path}-EN.pdf"
    />
  </div>
</li>

<style lang="scss">
  @use '$lib/styles/components' as *;

  li.webinar {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    background-color: white;
    border: 1px solid var(--grey-1);

    @include widescreen {
      gap: 20px;
      width: 500px;
      padding: 40px;
      margin: 10px;
      border-radius: 10px;
      box-shadow: 0 3px 6px 0 rgba(0, 0, 0, 0.1);
    }
    @include desktop {
      gap: vw(20px);
      width: vw(500px);
      padding: vw(30px);
      margin: vw(10px);
      border-radius: vw(10px);
      box-shadow: 0 vw(3px) vw(6px) 0 rgba(0, 0, 0, 0.1);
    }
    @include tablet {
      gap: 2vw;
      width: 80vw;
      padding: 8vw;
      margin: 2vw;
      border-radius: 1vw;
      box-shadow: 0 vw(3px) vw(6px) 0 rgba(0, 0, 0, 0.1);
    }
    @include mobile {
      gap: 6vw;
      width: 100vw;
      padding: 12vw 6vw;
      margin-bottom: -1px;
    }

    .content {
      display: flex;
      flex-direction: column;
      height: 100%;

      h2 {
        @include mobile {
          text-align: center;
          padding: 0 10vw;
        }
      }
      p.date {
        @include mobile {
          text-align: center;
        }
      }
    }

    .actions {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      position: relative;
      :global {
        .button.orange {
          position: absolute;
          z-index: 1;
          left: 50%;
          @include widescreen {
            top: -160px;
            width: 150px;
            transform: translateX(-75px);
          }
          @include desktop {
            top: vw(-160px);
            width: vw(150px);
            transform: translateX(vw(-75px));
          }
          @include tablet {
            top: -22vw;
            width: 20vw;
            transform: translateX(-10vw);
          }
          @include mobile {
            top: -36vw;
            width: 40vw;
            transform: translateX(-20vw);
          }
        }
        .button.green {
          width: 100%;
        }
      }
    }
  }
</style>
