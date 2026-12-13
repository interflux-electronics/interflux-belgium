<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import { m } from '$lib/paraglide/messages';
  import { modal } from '$lib/state/modal.svelte';
  import type { DocumentVariation } from '$lib/types';

  interface Props {
    variation?: DocumentVariation;
  }

  let { variation }: Props = $props();

  let category = $derived(variation?.category.id);

  let mailto = $derived.by(() => {
    const to = 'reach@interflux.com';
    const params = new URLSearchParams({
      subject: `Request for ${variation?.label || 'document'}`
    });

    return `mailto:${to}?${params.toString()}`;
  });
</script>

{#if category === 'SDS' || category === 'REACH'}
  <h2>{m.request_sds_h2()}</h2>
  <p>{m.request_sds_p()}</p>
{:else}
  <h2>{m.request_doc_h2()}</h2>
  <p>{m.request_doc_p()}</p>
{/if}

<div class="buttons">
  <Button label={m.back()} size="medium" theme="secondary" onClick={() => modal.close()} />
  <Button
    label="reach@interflux.com"
    url={mailto}
    size="medium"
    theme="primary orange"
    icon="email"
  />
</div>

<style lang="scss">
  @use '$lib/styles/components' as *;

  h2 {
    font-size: 22px;
    font-family: var(--extra-bold);
    color: var(--grey-7);
  }

  .buttons {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
</style>
