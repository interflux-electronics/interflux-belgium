<script lang="ts">
  import Svg from '$lib/components/Svg.svelte';
  import Button from '$lib/components/Button.svelte';
  import Link from '$lib/components/Link.svelte';
  import Image from '$lib/components/Image.svelte';

  interface Link {
    id: string | number;
    label: string;
    url: string;
  }

  export interface Section {
    id: string | number;
    label: string;
    iconURL: string;
    content?: string;
    links?: Link[];
  }

  interface Props {
    section: Section;
  }

  let { section }: Props = $props();

  let expanded: boolean = $state(false);

  function onButtonClick() {
    expanded = !expanded;
  }
</script>

<li id={section.id} class="accordion-section" class:expanded>
  {#if section.content}
    <button type="button" onclick={() => onButtonClick()}>
      <div class="left">
        <Image src={section.iconURL} width={40} height={40} />
      </div>

      <div class="middle">
        <p>{section.label}</p>
      </div>

      <div class="right">
        <Svg name="arrow-right" />
      </div>
    </button>

    <div class="content">
      <p>
        {section.content}
      </p>
      <ul class="links">
        {#each section.links as link (link.id)}
          <li>
            {#if link.url}
              <p>
                <Link url={link.url} label={link.label} />
              </p>
            {/if}

            {#if link.route}
              <Button url={link.route} model={link.model}>{link.label}</Button>
            {/if}
          </li>
        {/each}
      </ul>
    </div>
  {:else}
    <div class="no-content">
      <div class="left">
        <Image src={section.iconURL} width={40} height={40} />
      </div>

      <div class="middle">
        <p>{section.label}</p>
      </div>
    </div>
  {/if}
</li>

<style lang="scss">
  @use '$lib/styles/components' as *;

  li.accordion-section {
    display: flex;
    flex-direction: column;
    border-bottom: 1px solid var(--grey-1);

    @include widescreen {
      padding-left: 50px;
      padding-right: 50px;
    }
    @include desktop {
      padding-left: vw(50px);
      padding-right: vw(50px);
    }
    @include tablet {
      padding: 0 6vw;
    }
    @include mobile {
      padding: 0 6vw;
    }

    &:first-child {
      border-top: 1px solid var(--grey-1);
    }

    &.expanded {
      .right {
        :global {
          svg {
            transform: rotate(90deg);
          }
        }
      }
      button,
      .no-content {
        @include widescreen {
          padding-top: px(2vw);
        }
        @include desktop {
          padding-top: 2vw;
        }
        @include tablet {
          padding-top: 6vw; // TODO
          padding-bottom: 6vw; // TODO
        }
        @include mobile {
          padding-top: 6vw;
          padding-bottom: 6vw;
        }
      }
      .content {
        height: auto;
        @include widescreen {
          padding-bottom: px(4vw);
        }
        @include desktop {
          padding-bottom: 4vw;
        }
        @include tablet {
          padding-bottom: 12vw; // TODO
        }
        @include mobile {
          padding-bottom: 12vw;
        }
      }
    }
    button {
      cursor: pointer;
    }
    button,
    .no-content {
      background: none;
      border: 0;
      outline: 0;
      padding: 0;
      display: flex;
      align-items: center;
      transition: 500ms padding var(--ease-out-expo);
      @include widescreen {
        padding: px(0.8vw) 0;
      }
      @include desktop {
        padding: 0.8vw 0;
      }
      @include tablet {
        padding: 1.2vw 0;
      }
      @include mobile {
        padding: 4vw 0;
      }
      &:hover,
      &:focus {
        span {
          color: var(--blue-0);
        }
        .arrow {
          svg {
            [fill] {
              fill: var(--blue-0);
            }
          }
        }
      }
      .left {
        flex-shrink: 0;
        :global {
          picture {
            display: block;
            height: auto;
            flex-shrink: 0;
            @include widescreen {
              width: px(4vw);
              height: px(4vw);
            }
            @include desktop {
              width: 4vw;
              height: 4vw;
            }
            @include tablet {
              width: 8vw;
              height: 8vw;
            }
            @include mobile {
              width: 13vw;
              height: 13vw;
            }
          }
        }
      }
      .middle {
        width: 100%;
        text-align: left;
        @include widescreen {
          padding-left: px(2vw);
        }
        @include desktop {
          padding-left: 2vw;
        }
        @include tablet {
          padding-left: 3vw;
        }
        @include mobile {
          padding-left: 4vw;
        }
      }
      .right {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        @include widescreen {
          width: px(4vw);
          height: px(4vw);
        }
        @include desktop {
          width: 4vw;
          height: 4vw;
        }
        @include tablet {
          width: 4vw;
          height: 8vw;
        }
        @include mobile {
          width: 6vw;
          height: 12vw;
        }
        :global {
          svg {
            width: 7px;
            height: auto;
            transform: rotate(0deg);
            transition: transform 500ms var(--ease-out-expo);
            [fill] {
              fill: var(--grey-3);
            }
          }
        }
      }
    }
    .content {
      height: 0;
      overflow: hidden;
      box-sizing: border-box;
      transition: 500ms all var(--ease-out-expo);
      transition-property: padding, height;
      @include widescreen {
        padding-left: px(6vw);
      }
      @include desktop {
        padding-left: 6vw;
      }
    }
  }
</style>
