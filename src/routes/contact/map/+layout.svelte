<script lang="ts">
  import 'mapbox-gl/dist/mapbox-gl.css';

  import Button from '$lib/components/Button.svelte';
  import Flag from '$lib/components/Flag.svelte';
  import Svg from '$lib/components/Svg.svelte';
  import ResponsiveImage from '$lib/components/ResponsiveImage.svelte';
  import MapMarker from '$lib/components/MapMarker.svelte';
  import mapboxgl, { type Map } from 'mapbox-gl';
  import { m } from '$lib/paraglide/messages';
  import { PUBLIC_MAPBOX_ACCESS_TOKEN } from '$env/static/public';
  import { PUBLIC_CDN_HOST as cdnHost } from '$env/static/public';
  import { page } from '$app/state';
  import { markdown } from '$lib/helpers';
  import { goto } from '$app/navigation';
  import { desktop, mobile, tablet, widescreen } from '$lib/state/media.svelte';
  import { mount, unmount, onDestroy } from 'svelte';
  import type { LayoutProps } from './$types';
  import type { Company } from '$lib/types';

  type MarkerProps = { company: Company; active: boolean };

  let { children, data }: LayoutProps = $props();

  // All companies shown on the map
  let companies = $derived(data.companies);

  // The one company zoomed in on and showing details
  let company: Company = $derived(page.data.company);

  // The <div> where Mapbox will be rendered
  // svelte-ignore non_reactive_update
  let mapContainer: HTMLDivElement;

  // The Mapbox class instance we can interact with
  let map: Map | undefined;

  // Boolean to prevent the map from being initated more than once
  let mapboxReady = $state(false);

  // Whilst companies are beng loaded, show blurry map
  let loading = $derived(!companies);

  // When zooming in towards country is complete
  let showAside = $state(false);

  // Here we store mounted Svelte components so we can tear them down upon leaving this page.
  let markerComponents: ReturnType<typeof mount>[] = [];

  // The mounted components are not reactive unless they are a $state object we keep and update.
  let markerProps: MarkerProps[] = [];

  // How much the marker should be off center when zooming in
  let markerOffset: [number, number] = $derived.by(() => {
    let x = 0;
    let y = 0;

    if (widescreen.current) {
      x = 150;
    }

    if (desktop.current) {
      x = (150 / 1200) * window.innerWidth;
    }

    if (tablet.current) {
      x = (330 / 1200) * window.innerWidth;
    }

    if (mobile.current) {
      y = -(window.innerHeight / 4);
    }

    return [x, y];
  });

  // Initiate Mapbox when ready and no more than ocne
  $effect(() => {
    if (companies && mapContainer && !mapboxReady) {
      renderMap();
    }
  });

  // Center and zoom in onto the company once selected by user
  $effect(() => {
    if (mapboxReady && company) {
      centerOnCompanyAndZoomIn();
    }
  });

  // Update state for mounted components
  $effect(() => {
    for (const props of markerProps) {
      props.active = props.company.id === company?.id;
    }
  });

  function renderMap() {
    mapboxgl.accessToken = PUBLIC_MAPBOX_ACCESS_TOKEN;

    // Create a local insance of Mapbox
    const instance = new mapboxgl.Map({
      container: mapContainer,
      style: 'mapbox://styles/jw-floatplane-dev/ck8mcsfr50uwe1iohs6xv6n0d',
      center: [120, 30],
      zoom: 2,
      maxZoom: 16,
      minZoom: 2,
      pitchWithRotate: false,
      touchPitch: false,
      touchZoomRotate: true,
      dragRotate: false,
      language: 'en' // TODO: allow translations
    });

    // touchZoomRotate enables both pinch-zoom and pinch-rotate
    // here we disable pinch-rotate, but keep pinch-zoom (for mobile)
    instance.touchZoomRotate.disableRotation();

    // Add zoom buttons at right bottom
    instance.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: false,
        showCompass: false,
        showZoom: true
      }),
      'bottom-right'
    );

    // Once configured, make Mapbox controls available to all of the layout
    map = instance;

    companies.forEach((c: Company) => {
      if (!c.coordinates) {
        return;
      }

      const host = document.createElement('div');
      const props = $state<MarkerProps>({
        company: c,
        active: c.id === company?.id
      });
      const component = mount(MapMarker, {
        target: host,
        props
      });

      markerComponents.push(component);
      markerProps.push(props);

      const icon = host.querySelector<HTMLElement>('.icon');
      const shadow = host.querySelector<HTMLElement>('.shadow');

      if (shadow) {
        new mapboxgl.Marker({ element: shadow, anchor: 'bottom' })
          .setLngLat(c.coordinates)
          .addTo(instance);
      }

      if (icon) {
        new mapboxgl.Marker({ element: icon, anchor: 'bottom' })
          .setLngLat(c.coordinates)
          .addTo(instance);
      }
    });

    if (company) {
      showAside = true;
      centerOnCompanyAndZoomIn(0);
    }

    mapboxReady = true;
  }

  function centerOnCompanyAndZoomIn(ms = 2005) {
    if (!company || !map) {
      return;
    }

    map.once('moveend', () => {
      showAside = true;
    });

    map.easeTo({
      center: company.coordinates,
      zoom: 11,
      duration: ms,
      offset: markerOffset
    });
  }

  function zoomOutFromCompany() {
    if (!map) {
      return;
    }

    map.once('moveend', () => {});

    map.easeTo({
      center: company.coordinates,
      zoom: 5,
      duration: 2005
    });
  }

  function hideCompany() {
    zoomOutFromCompany();
    goto('/contact/map');
    showAside = false;
  }

  // Teardown upon leaving /contact/map
  onDestroy(() => {
    // These components were dynamically mounted and have a Svelte roote seperate from this layout.
    // That means, leaving /contact/map does not automatically tear them down as well.
    // Therefor we do this manually upon destroy.
    markerComponents.forEach((instance) => unmount(instance));

    // The same applies to the WebGL context and window listeners of Mapbox.
    map?.remove();
  });

  // @action
  // onMarkerClick(company, event) {
  //   this.centerOnCompanyAndZoomIn(company);
  //   this.router.transitionTo('partners.map', {
  //     queryParams: { show: company.slug }
  //   });

  //   // Prevents map clicks from hiding the company before it showed.
  //   event.stopPropagation();
  // }
</script>

<section id="contact-map">
  <Button
    url="/contact"
    label={m.back()}
    icon="arrow-left"
    size="medium"
    iconPosition="left"
    theme="tertiary ghost"
    id="back"
  />

  <h1>{m.interflux_worldwide()}</h1>

  {#if loading}
    <div class="loading">
      <p>{m.loading()}</p>
      <div class="preload"></div>
    </div>
  {:else}
    <div id="mapbox" class="map" bind:this={mapContainer}></div>

    {#if company}
      {@const c = company}
      <aside class={showAside ? 'show' : 'hide'}>
        <h2>{c.businessName}</h2>

        {#if c.description}
          <div class="description">
            <!-- TODO DB translation on c.description -->
            {@html markdown(c.description)}
          </div>
        {/if}

        <p class="address">
          {#if c.legalName}
            <span>{c.legalName}</span>
          {/if}
          {#if c.address}
            <span>{c.address}</span>
          {/if}
          {#if c.country}
            <span>
              {c.country.nameEnglish}
              <Flag country={c.country} />
            </span>
          {/if}
        </p>

        {#if c.website}
          <p class="website">
            <a href="mailto:{c.websiteForRobots}">{c.websiteForHumans}</a>
          </p>
        {/if}

        {#if c.emailGeneral || c.emailSupport || c.emailOrders || c.emailAccounting}
          <p class="email">
            {#if c.emailGeneral}
              <span>
                <a href="mailto:{c.emailGeneral}">{c.emailGeneral}</a>
              </span>
            {/if}

            {#if c.emailSupport}
              <span>
                <a href="mailto:{c.emailSupport}">{c.emailSupport}</a>
              </span>
            {/if}

            {#if c.emailOrders}
              <span>
                <a href="mailto:{c.emailOrders}">{c.emailOrders}</a>
              </span>
            {/if}

            {#if c.emailAccounting}
              <span>
                <a href="mailto:{c.emailAccounting}">{c.emailAccounting}</a>
              </span>
            {/if}
          </p>
        {/if}

        {#if c.phone}
          <p class="phone">
            <a href="tel:{c.phoneForRobots}">{c.phoneForHumans}</a>
          </p>
        {/if}

        {#if c.fax}
          <p class="fax">
            <a href="tel:{c.faxForRobots}">{c.faxForHumans}</a>
          </p>
        {/if}

        <ul class="members">
          {#each c.publicMembers as member (member.id)}
            {@const person = member.person}
            <li>
              <div class="avatar">
                {#if person.avatarPath}
                  <ResponsiveImage
                    path={person.avatarPath}
                    variations={person.avatarVariations}
                    alt={person.fullName}
                  />
                {:else}
                  <img
                    src="{cdnHost}/images/public/no-avatar.svg"
                    aria-hidden="true"
                    width="27"
                    height="27"
                  />
                {/if}
              </div>

              <div class="details">
                <h3>{person.fullName}</h3>
                {#if member.title}
                  <p>{member.title}</p>
                {/if}
                {#if member.email}
                  <p class="p">
                    <a href="mailto:{member.email}">{member.email}</a>
                  </p>
                {/if}
                {#if member.phone}
                  <p class="p">
                    <a href="tel:{member.phoneForRobots}">{member.phone}</a>
                  </p>
                {/if}
                {#if member.landline}
                  <p class="p">
                    <a href="tel:{member.landlineForRobots}">{member.landline}</a>
                  </p>
                {/if}
              </div>
            </li>
          {/each}
        </ul>
      </aside>

      <div id="arrow" class={showAside ? 'show' : 'hide'}>
        <Svg name="arrow-right" />
      </div>

      <Button onClick={hideCompany} id="map-overlay" />
    {/if}

    {@render children()}
  {/if}

  <Button
    url="/contact"
    label={m.close()}
    icon="close"
    size="medium"
    iconPosition="left"
    theme="tertiary ghost"
    id="close"
  />
</section>

<style lang="scss">
  @use '$lib/styles/components' as *;

  section#contact-map {
    position: relative;
    min-height: 100vh;
    background: var(--blue-4);
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    @include mobile {
      justify-content: flex-start;
    }

    h1 {
      position: fixed;
      z-index: 2;
      top: 20px;
      left: 0;
      width: 100vw;
      text-align: center;
      font-family: var(--extra-bold);
      line-height: 100%;
      color: white;
      @include widescreen {
        font-size: 26px;
      }
      @include desktop {
        font-size: vw(26px);
      }
      @include tablet {
        font-size: vw-tablet(26px);
      }
      @include mobile {
        font-size: vw-mobile(22px);
        top: vw-mobile(10px);
        left: vw-mobile(20px);
        line-height: vw-mobile(42px);
        width: auto;
      }
    }

    #mapbox {
      position: fixed;
      z-index: 1;
      top: 0;
      right: 0;
      bottom: 0;
      width: 100vw;
      transition: transform 5000ms var(--ease-out-expo);
    }

    :global {
      .button#back {
        position: fixed;
        z-index: 3;

        @include widescreen {
          left: 20px;
          top: 12px;
        }
        @include desktop {
          left: vw(20px);
          top: vw(12px);
        }
        @include tablet {
          left: vw-tablet(20px);
          top: vw-tablet(12px);
        }
        @include mobile {
          display: none;
        }
      }

      .button#close {
        position: fixed;
        z-index: 3;
        @include widescreen {
          right: 20px;
          top: 12px;
        }
        @include desktop {
          right: vw(20px);
          top: vw(12px);
        }
        @include tablet {
          right: vw-tablet(20px);
          top: vw-tablet(12px);
        }
        @include mobile {
          right: vw-mobile(20px);
          top: vw-mobile(12px);
        }
      }

      .mapboxgl-marker {
        width: 0;
        height: 0;
        &:hover {
          z-index: 4;
        }
        &.shadow {
          z-index: 1;
          svg {
            @include widescreen {
              width: 28px;
              height: 10px;
              transform: translate(-14px, 3px) scale(0.9);
            }
            @include desktop {
              width: vw(28px);
              height: vw(10px);
              transform: translate(-1.166vw, 0.25vw) scale(0.9);
            }
            @include tablet {
              width: vw-tablet(28px);
              height: vw-tablet(10px);
              transform: translate(-1.75vw, 0.375vw) scale(0.9);
            }
            @include mobile {
              width: vw-mobile(28px);
              height: vw-mobile(10px);
              transform: translate(-3.5vw, 0.75vw) scale(0.9);
            }
          }
        }
        &.icon {
          height: 0;
          z-index: 3;
          &:hover {
            z-index: 4;
          }
          a {
            position: relative;
            width: 70px;
            height: 70px;
            padding-bottom: 10px;
            box-sizing: border-box;
            transform: translate(-50%, -80%);
            display: flex;
            justify-content: center;
            align-items: flex-end;
            transition: all var(--ease-out-expo) 2000ms;
            transition-property: top, left;
            left: 0;
            top: 0;
            @include widescreen {
              width: 70px;
              height: 70px;
            }
            @include desktop {
              width: vw(70px);
              height: vw(70px);
            }
            @include tablet {
              width: vw-tablet(70px);
              height: vw-tablet(70px);
            }
            @include mobile {
              width: vw-mobile(70px);
              height: vw-mobile(70px);
            }
            &.active {
              height: 100px;
              width: 100px;
              @include widescreen {
                height: 100px;
                width: 100px;
              }
              @include desktop {
                height: vw(100px);
                width: vw(100px);
              }
              @include tablet {
                height: vw-tablet(100px);
                width: vw-tablet(100px);
              }
              @include mobile {
                height: vw-mobile(100px);
                width: vw-mobile(100px);
              }
              svg.map-marker-1,
              svg.map-marker-2 {
                height: 80%;
                .border {
                  opacity: 1;
                }
              }
            }
            &:hover:not(.active) {
              svg.map-marker-1,
              svg.map-marker-2 {
                height: 80%;
                .border {
                  opacity: 1;
                }
              }
              p {
                opacity: 1;
                transform: translateY(0);
              }
            }
            svg.map-marker-1,
            svg.map-marker-2 {
              transition: all 300ms var(--ease-out-expo);
              height: 60%;
              width: auto;
              .border {
                transition: opacity 300ms var(--ease-out-expo);
                opacity: 0;
              }
            }
            p {
              position: absolute;
              bottom: 100%;
              font-family: var(--regular);
              line-height: 175%;
              background: white;
              white-space: nowrap;
              color: var(--grey-7);
              opacity: 0;
              transition: all 300ms var(--ease-out-expo);
              transition-property: opacity, transform;
              @include widescreen {
                font-size: 16px;
                height: 28px;
                left: 11px;
                padding: 0 8px;
                border-radius: 2px;
                transform: translateY(20px);
              }
              @include desktop {
                font-size: vw(16px);
                height: vw(28px);
                left: vw(11px);
                padding: 0 vw(8px);
                border-radius: vw(2px);
                transform: translateY(1.666vw);
              }
              @include tablet {
                font-size: vw-tablet(16px);
                height: vw-tablet(28px);
                left: vw-tablet(11px);
                padding: 0 vw-tablet(8px);
                border-radius: vw-tablet(2px);
                transform: translateY(2.5vw);
              }
              @include mobile {
                font-size: vw-mobile(16px);
                height: vw-mobile(28px);
                left: vw-mobile(11px);
                padding: 0 vw-mobile(8px);
                border-radius: vw-mobile(2px);
                transform: translateY(5vw);
              }
              svg.arrow-down {
                position: absolute;
                height: auto;
                @include widescreen {
                  bottom: -8px;
                  left: 12.5px;
                  width: 22px;
                }
                @include desktop {
                  bottom: vw(-8px);
                  left: vw(12.5px);
                  width: vw(22px);
                }
                @include tablet {
                  bottom: vw-tablet(-8px);
                  left: vw-tablet(12.5px);
                  width: vw-tablet(22px);
                }
                @include mobile {
                  bottom: vw-mobile(-8px);
                  left: vw-mobile(12.5px);
                  width: vw-mobile(22px);
                }
                [fill] {
                  fill: white;
                }
              }
            }
          }
        }
      }
      .mapboxgl-ctrl-bottom-left,
      .mapboxgl-ctrl-bottom-right {
        z-index: 3; // to appear above the markers
      }
    }

    .loading {
      display: flex;
      justify-content: center;
      align-items: center;
      @include mobile {
        margin-top: 50vw;
      }
      p {
        color: white;
        position: relative;
        z-index: 1;
      }
      .preload {
        position: fixed;
        left: 0;
        top: 0;
        right: 0;
        bottom: 0;
        background-image: url('data:image/webp;base64,#{$interflux-network-map}');
        background-size: cover;
        filter: blur(15px);
      }
    }
  }

  aside {
    background: white;
    position: relative;
    z-index: 3;
    box-sizing: border-box;
    transition: transform 5000ms var(--ease-out-expo);
    display: flex;
    flex-direction: column;
    transition: all 1000ms var(--ease-out-expo);
    transition-property: opacity, transform;
    @include widescreen {
      width: 400px;
      padding: 30px 30px 0;
      border-radius: 5px;
      margin: 80px 0;
    }
    @include desktop {
      width: vw(400px);
      padding: vw(30px) vw(30px) 0;
      border-radius: vw(5px);
      margin: vw(80px) 0;
    }
    @include tablet {
      width: vw-tablet(400px);
      padding: vw-tablet(30px) vw-tablet(30px) 0;
      border-radius: vw-tablet(5px);
      margin: vw-tablet(80px) 0;
    }
    @include mobile {
      width: 90vw;
      padding: vw-mobile(30px) vw-mobile(30px) 0;
      border-radius: vw-mobile(5px);
      margin: 50vh 5vw 10vh;
    }
    &.show {
      opacity: 1;
      @include widescreen {
        transform: translateX(-50%);
      }
      @include desktop {
        transform: translateX(-50%);
      }
      @include tablet {
        transform: translateX(-20vw);
      }
      @include mobile {
        transform: translateY(0);
      }
    }
    &.hide {
      opacity: 0;
      @include widescreen {
        transform: translateX(-60%);
      }
      @include desktop {
        transform: translateX(-60%);
      }
      @include tablet {
        transform: translateX(-30vw);
      }
      @include mobile {
        transform: translateY(10vh);
      }
    }
    h2 {
      font-family: var(--extra-bold);
      line-height: 150%;
      @include widescreen {
        font-size: 26px;
      }
      @include desktop {
        font-size: vw(26px);
      }
      @include tablet {
        font-size: vw-tablet(26px);
      }
      @include mobile {
        font-size: vw-mobile(26px);
      }
    }
    .description {
      @include widescreen {
        margin: 24px 0 30px;
      }
      @include desktop {
        margin: vw(24px) 0 vw(30px);
      }
      @include tablet {
        margin: vw-tablet(24px) 0 vw-tablet(30px);
      }
      @include mobile {
        margin: vw-mobile(24px) 0 vw-mobile(30px);
      }
    }
    h2 + p,
    h2 + .description {
      @include widescreen {
        margin-top: 30px;
      }
      @include desktop {
        margin-top: vw(30px);
      }
      @include tablet {
        margin-top: vw-tablet(30px);
      }
      @include mobile {
        margin-top: vw-mobile(30px);
      }
    }
    p.address,
    p.website,
    p.email,
    p.phone,
    p.fax {
      position: relative;
      @include widescreen {
        padding-left: 40px;
      }
      @include desktop {
        padding-left: vw(40px);
      }
      @include tablet {
        padding-left: vw-tablet(40px);
      }
      @include mobile {
        padding-left: vw-mobile(40px);
      }
      &:before {
        content: '';
        position: absolute;
        left: 0;
        background-repeat: no-repeat;
        background-position: center;
        background-size: contain;
        @include widescreen {
          top: 6px;
          width: 20px;
          height: 20px;
        }
        @include desktop {
          top: vw(6px);
          width: vw(20px);
          height: vw(20px);
        }
        @include tablet {
          top: vw-tablet(6px);
          width: vw-tablet(20px);
          height: vw-tablet(20px);
        }
        @include mobile {
          top: vw-mobile(6px);
          width: vw-mobile(20px);
          height: vw-mobile(20px);
        }
      }
    }
    p {
      line-height: 150%;
      span {
        display: flex;
        align-items: center;
      }
      :global {
        img.flag {
          width: auto;
          @include widescreen {
            margin-left: 8px;
            height: 20px;
          }
          @include desktop {
            margin-left: vw(8px);
            height: vw(20px);
          }
          @include tablet {
            margin-left: vw-tablet(8px);
            height: vw-tablet(20px);
          }
          @include mobile {
            margin-left: vw-mobile(8px);
            height: vw-mobile(20px);
          }
        }
      }
      & + p {
        @include widescreen {
          margin-top: 8px;
        }
        @include desktop {
          margin-top: vw(8px);
        }
        @include tablet {
          margin-top: vw-tablet(8px);
        }
        @include mobile {
          margin-top: vw-mobile(8px);
        }
      }
    }
    p.address:before {
      background-image: url('#{$cdn}/images/public/icons/marker.svg');
    }
    p.website:before {
      background-image: url('#{$cdn}/images/public/icons/globe.svg');
    }
    p.email:before {
      background-image: url('#{$cdn}/images/public/icons/envelope.svg');
    }
    p.phone:before {
      background-image: url('#{$cdn}/images/public/icons/phone.svg');
    }
    p.fax:before {
      background-image: url('#{$cdn}/images/public/icons/fax.svg');
    }
    ul.members {
      @include widescreen {
        margin: 30px -30px 0 -30px;
      }
      @include desktop {
        margin: vw(30px) vw(-30px) vw(0) vw(-30px);
      }
      @include tablet {
        margin: vw-tablet(30px) vw-tablet(-30px) vw-tablet(0) vw-tablet(-30px);
      }
      @include mobile {
        margin: vw-mobile(30px) vw-mobile(-30px) vw-mobile(0) vw-mobile(-30px);
      }
      li {
        display: flex;
        align-items: center;
        border-top: 1px solid var(--grey-1);
        @include widescreen {
          padding: 20px;
        }
        @include desktop {
          padding: vw(20px);
        }
        @include tablet {
          padding: vw-tablet(20px);
        }
        @include mobile {
          padding: vw-mobile(20px);
        }
        .avatar {
          display: flex;
          align-items: center;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          @include widescreen {
            width: 72px;
            height: 72px;
            margin-right: 20px;
          }
          @include desktop {
            width: vw(72px);
            height: vw(72px);
            margin-right: vw(20px);
          }
          @include tablet {
            width: vw-tablet(72px);
            height: vw-tablet(72px);
            margin-right: vw-tablet(20px);
          }
          @include mobile {
            width: vw-mobile(72px);
            height: vw-mobile(72px);
            margin-right: vw-mobile(20px);
          }
          img {
            width: 100%;
            height: 100%;
          }
        }
        .details {
          display: flex;
          flex-direction: column;
          justify-content: center;
          h3 {
            font-family: var(--bold);
            color: var(--grey-7);
            line-height: 180%;
            @include widescreen {
              font-size: 16px;
            }
            @include desktop {
              font-size: vw(16px);
            }
            @include tablet {
              font-size: vw-tablet(16px);
            }
            @include mobile {
              font-size: vw-mobile(16px);
            }
          }
          p + p {
            margin-top: 0;
          }
        }
      }
    }
  }

  #arrow {
    position: fixed;
    z-index: 3;
    left: 50%;
    top: 50%;
    width: 0;
    height: 0;
    display: flex;
    align-items: center;
    transition: all 1000ms var(--ease-out-expo);
    transition-property: opacity, transform;
    @include mobile {
      position: absolute;
      top: 50vh;
    }
    &.show {
      opacity: 1;
      @include widescreen {
        transform: translateX(0);
      }
      @include desktop {
        transform: translateX(0);
      }
      @include tablet {
        transform: translateX(5vw);
      }
      @include mobile {
        transform: translateY(0);
      }
    }
    &.hide {
      opacity: 0;
      @include widescreen {
        transform: translateX(-40px); // 10% of <aside> width
      }
      @include desktop {
        transform: translateX(-3.333vw); // 10% of <aside> width
      }
      @include tablet {
        transform: translateX(-5vw); // minus 10vw
      }
      @include mobile {
        transform: translateY(10vh); // plus 10vh
      }
    }
    :global {
      svg {
        position: absolute;
        height: auto;
        @include widescreen {
          width: 32px;
          transform: translateX(-8px);
        }
        @include desktop {
          width: 2.666vw;
          transform: translateX(-0.666vw);
        }
        @include tablet {
          width: 3vw;
          transform: translateX(-0.8vw);
        }
        @include mobile {
          width: 8vw;
          transform: translateY(2vw) rotate(-90deg);
          transform-origin: left;
        }
        [fill] {
          fill: white;
        }
      }
    }
  }

  :global {
    .button#map-overlay {
      position: fixed;
      z-index: 2;
      left: 0;
      top: 0;
      width: 100vw;
      height: 100vh;
    }
  }
</style>
