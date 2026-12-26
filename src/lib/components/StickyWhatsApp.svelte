<script lang="ts">
  import { MessageCircle } from 'lucide-svelte';
  import { whatsappLink, messages } from '#lib/content/site';
</script>
<div class="sticky"><a href={whatsappLink(messages.general)} target="_blank" rel="noreferrer"><MessageCircle size={20} />Message on WhatsApp</a></div>
<style>
  .sticky{display:none}
  @media(max-width:900px){
    .sticky{display:block;position:fixed;left:0;right:0;bottom:0;z-index:30;padding:12px 16px;background:rgba(248,246,255,.45);backdrop-filter:blur(18px) saturate(160%);-webkit-backdrop-filter:blur(18px) saturate(160%);border-top:1px solid var(--lavender)}
    a{display:flex;justify-content:center;align-items:center;gap:9px;padding:15px;border-radius:var(--radius-pill);background:var(--primary-dark);color:#fff;font-weight:600;text-decoration:none}
  }
</style>
