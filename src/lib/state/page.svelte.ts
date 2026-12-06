import { page as app } from '$app/state';
import { tick } from 'svelte';

export const page = $state({
  frozen: false,
  lastPath: '',
  lastScroll: 0,

  freeze() {
    if (this.frozen) return;

    // Remember URL for later
    this.lastPath = app.url.pathname;

    // Remember the vertical scroll position for later
    this.lastScroll = window.scrollY || document.documentElement.scrollTop;

    // Make <Page> position: fixed.
    // This allows <Modal> or <MobileHeader> to become scrollable with position: relative.
    this.frozen = true;
  },

  async unfreeze() {
    if (this.frozen === false) return;

    // If route changed, scroll to top of viewport.
    // If same route, scroll <Page> below <Modal> back to original Y position.
    const scrollToY = app.url.pathname === this.lastPath ? this.lastScroll : 0;

    // Make <Page> position: relative again.
    this.frozen = false;

    // Wait until Svelte has applied position: relative (and dropped style:top).
    // scrollTo while still position: fixed cannot reach lastScroll — the page
    // is out of document flow and the document is only viewport-tall.
    await tick();
    window.scrollTo(0, scrollToY);

    this.lastScroll = 0;
  }
});
