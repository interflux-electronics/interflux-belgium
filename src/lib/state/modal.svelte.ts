import { page } from '$lib/state/page.svelte';
import type { Component } from 'svelte';

// Svelte Component props are constrained to Record<string, any>; this store holds a heterogeneous component.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ModalProps = Record<string, any>;
type ModalComponent = Component<ModalProps>;

export const modal = $state({
  visible: false,
  props: {} as ModalProps,
  component: null as ModalComponent | null,

  open<P extends ModalProps>(component: Component<P>, props: P = {} as P) {
    // Freezes <Page> below <Modal> with position: fixed
    page.freeze();

    // Set the component that needs to be rendered within the modal
    this.component = component as ModalComponent;

    // Pass props to that component
    this.props = props;

    // Shows <Modal> with position: relative
    this.visible = true;
  },

  close() {
    // Make <Page> position: relative again
    page.unfreeze();

    // Hides <Modal>
    this.visible = false;

    // Reset
    this.component = null;
    this.props = {};
  }
});
