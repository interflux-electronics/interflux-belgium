<script lang="ts">
  export interface Option {
    id: string;
    label: string;
    url?: string;
  }

  interface Props {
    layout?: 'horizontal' | 'vertical';
    options: Option[];
    selected?: Option;
    onSelect: (option: Option | undefined) => void;
  }

  let { layout = 'horizontal', options, selected, onSelect }: Props = $props();

  function select(option: Option | undefined) {
    onSelect(option);
  }

  function reset() {
    select(undefined);
  }
</script>

<div class="pills {layout}">
  {#if selected}
    {#if selected.url}
      <a href={selected.url} class="pill selected" onclick={() => reset()}>
        {@html selected.label}
      </a>
    {:else}
      <button class="pill selected" onclick={() => reset()}>
        {@html selected.label}
      </button>
    {/if}
  {:else}
    {#each options as option (option.id)}
      {#if option.url}
        <a href={option.url} class="pill idle" onclick={() => select(option)}>
          {@html option.label}
        </a>
      {:else}
        <button class="pill idle" onclick={() => select(option)}>
          {@html option.label}
        </button>
      {/if}
    {/each}
  {/if}
</div>

<style lang="scss">
  @use '$lib/styles/components' as *;

  .pills {
    display: flex;
    @include widescreen {
      gap: 5px;
    }
    @include desktop {
      gap: vw(5px);
    }
    @include tablet {
      gap: 0.75vw;
    }
    @include mobile {
      gap: 1vw;
    }
    &.horizontal {
      flex-direction: row;
      justify-content: flex-start;
      flex-wrap: wrap;
      align-items: center;
    }
    &.vertical {
      flex-direction: column;
      align-items: flex-start;
    }
  }

  .pill {
    background: none;
    white-space: nowrap;
    user-select: none;
    cursor: pointer;
    font-family: var(--regular);
    line-height: 100%;
    border: 1px solid var(--grey-2);
    box-sizing: border-box;
    color: var(--grey-7);
    transition: background-color 400ms var(--ease-out-expo);
    display: flex;
    @include widescreen {
      gap: 5px;
      font-size: 16px;
      border-radius: 18px;
      padding: 8px 12px;
    }
    @include desktop {
      gap: vw(5px);
      font-size: vw(16px);
      border-radius: vw(18px);
      padding: vw(8px) vw(12px);
    }
    @include tablet {
      gap: 10vw; // TODO
      font-size: vw-tablet(16px);
      border-radius: vw-tablet(18px);
      padding: vw-tablet(8px) vw-tablet(12px);
    }
    @include mobile {
      gap: 10vw; // TODO
      font-size: vw-mobile(16px);
      border-radius: vw-mobile(18px);
      padding: vw-mobile(8px) vw-mobile(12px);
    }
    &:hover,
    &:focus {
      border-color: var(--green-1);
      box-shadow:
        0 0 0 1px var(--green-1),
        0 3px 6px rgba(black, 0.2);
    }
    &.selected {
      font-family: var(--semi-bold);
      background-color: var(--green-1);
      border: 2px solid var(--green-2);
      color: white;
      &:hover,
      &:focus {
        background-color: var(--green-2);
        border-color: var(--green-3);
        box-shadow: 0 3px 6px rgba(black, 0.2);
      }
      :global {
        i {
          background-color: var(--green-3);
          color: white;
        }
      }
    }
    :global {
      i {
        background-color: var(--grey-1);
        flex-shrink: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        font-style: normal;
        @include widescreen {
          font-size: 12px;
          min-width: 16px;
          padding: 0 3px;
          height: 16px;
          border-radius: 10px;
        }
        @include desktop {
          font-size: vw(12px);
          min-width: vw(16px);
          padding: 0 vw(3px);
          height: vw(16px);
          border-radius: vw(10px);
        }
        @include tablet {
          font-size: vw-tablet(12px);
          min-width: vw-tablet(16px);
          padding: 0 vw-tablet(3px);
          height: vw-tablet(16px);
          border-radius: vw-tablet(10px);
        }
        @include mobile {
          font-size: vw-mobile(12px);
          min-width: vw-mobile(16px);
          padding: 0 vw-mobile(3px);
          height: vw-mobile(16px);
          border-radius: vw-mobile(10px);
        }
      }
    }
  }
</style>
