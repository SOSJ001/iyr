<script lang="ts">
  import '#lib/styles/tokens.css';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';
  import StickyWhatsApp from '#lib/components/StickyWhatsApp.svelte';
  let { children } = $props();
</script>
<Header />
<main>{@render children()}</main>
<Footer />
<StickyWhatsApp />
