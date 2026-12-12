<script lang="ts">
  import AccordionSection, { type Section } from '$lib/components/AccordionSection.svelte';

  interface Props {
    sections: Section[];
  }

  let { sections }: Props = $props();
</script>

<ul class="accordion">
  {#each sections as section (section.id)}
    <AccordionSection {section} />
  {/each}
</ul>

<style lang="scss">
  @use '$lib/styles/components' as *;

  ul.accordion {
    display: flex;
    flex-direction: column;

    @include widescreen {
      margin-bottom: 50px;
    }
    @include desktop {
      margin-bottom: vw(50px);
    }
    @include tablet {
      margin-bottom: 6vw;
    }
    @include mobile {
      margin-bottom: 6vw;
    }
  }
</style>
