<script lang="ts">
  import { whatsappLink, messages, whatsappNumber } from '#lib/content/site';
  let { body = 'Message us on WhatsApp to book care in Manchester, order a roll on, or place a clothes order.', mobileBody = '' }: { body?: string; mobileBody?: string } = $props();
</script>
<section class="relative overflow-hidden bg-primary-dark px-5 py-14 md:px-16 md:py-[60px]">
  <div class="absolute left-20 top-10 h-80 w-80 rounded-full bg-primary"></div>
  <div class="absolute right-20 top-8 h-[300px] w-[300px] rounded-full bg-brand-blue"></div>
  <div class="relative mx-auto flex max-w-[1080px] flex-col items-start justify-between gap-8 rounded-[26px] border border-white/40 bg-white/20 p-8 md:flex-row md:items-center md:p-[52px]">
    <div>
      <h2 class="text-[clamp(20px,5.9vw,23px)] text-lavender md:text-[clamp(30px,3.06vw,44px)]">READY WHEN YOU ARE</h2>
      <p class="mt-3 max-w-[700px] text-lg text-[#DDD6FE]">{#if mobileBody}<span class="md:hidden">{mobileBody}</span><span class="hidden md:inline">{body}</span>{:else}{body}{/if}</p>
    </div>
    <a class="shrink-0 rounded-full bg-white px-9 py-5 text-[19px] font-bold text-primary-dark no-underline" href={whatsappLink(messages.general)} target="_blank" rel="noreferrer">{whatsappNumber}</a>
  </div>
</section>
