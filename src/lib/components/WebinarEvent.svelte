<script lang="ts">
  import { PUBLIC_CDN_HOST } from '$env/static/public';
  import Button from '$lib/components/Button.svelte';
  import Image from '$lib/components/Image.svelte';
  import ResponsiveImage from '$lib/components/ResponsiveImage.svelte';
  import ResponsiveVideo from '$lib/components/ResponsiveVideo.svelte';
  import { spanEachWord } from '$lib/helpers/spanEachWord';
  import { markdown } from '$lib/helpers/markdown';
  import { m } from '$lib/paraglide/messages';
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
    <p><small>{humanStartDate}</small></p>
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
      url="{PUBLIC_CDN_HOST}/{webinar.document.path}.pdf"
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
    align-self: flex-start;
    @include widescreen {
      gap: 20px;
      width: 500px;
      padding: 40px;
      margin: 10px;
      border-radius: 10px;
    }
    @include desktop {
      gap: vw(20px);
      width: vw(500px);
      padding: vw(30px);
      margin: vw(10px);
      border-radius: vw(10px);
    }
    @include tablet {
      // TODO
    }
    @include mobile {
      // TODO
    }

    .content {
      display: flex;
      flex-direction: column;
      :global {
        .button {
          align-self: flex-start;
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
          top: -160px;
          width: 150px;
          left: calc(50% - 75px);
        }
        .button {
          width: 100%;
        }
      }
    }
  }
</style>
