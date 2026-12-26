<script lang="ts">
  import { whatsappNumber, whatsappLink, messages } from '#lib/content/site';
</script>
<footer class="bg-ink px-5 py-[60px] pb-28 text-[#C7D2FE] md:px-16 min-[901px]:pb-[60px]">
  <div class="mx-auto max-w-[1312px]">
    <div class="grid gap-12 md:grid-cols-2 md:gap-12 xl:grid-cols-[420fr_220fr_300fr_300fr] xl:gap-16">
      <div>
        <div class="flex items-center gap-3.5">
          <span class="flex h-[54px] w-[54px] items-center justify-center rounded-[10px] border border-lavender bg-primary-dark font-heading text-xl font-bold text-lavender">IYR</span>
          <span class="font-heading text-[30px] font-semibold text-white">IYR LIMITED</span>
        </div>
        <p class="mt-5 leading-[165%] text-[#C7D2FE]">Holistic wellbeing care with compassion and tender love, specially blended body care roll ons, and fashionable clothes made to order.</p>
      </div>
      <nav class="flex flex-col gap-4" aria-label="Explore">
        <span class="font-bold text-lavender">Explore</span>
        <a href="/care">Care</a><a href="/products">Products</a><a href="/fashion">Fashion</a><a href="/about">About</a>
      </nav>
      <div class="flex flex-col gap-4">
        <span class="font-bold text-lavender">Care and products</span>
        <span>Foot care</span><span>Freshness care</span><span>Body care roll ons</span><span>Made to order clothes</span>
      </div>
      <div class="flex flex-col gap-4">
        <span class="font-bold text-lavender">Contact</span>
        <span>Manchester</span><span>Appointments and home visits</span>
        <a href={whatsappLink(messages.general)} target="_blank" rel="noreferrer">WhatsApp: {whatsappNumber}</a>
      </div>
    </div>
    <div class="mt-11 h-px bg-white/20"></div>
    <div class="mt-6 flex flex-col justify-between gap-2 text-sm text-[#A5B4FC] md:flex-row">
      <span>© 2026 IYR Limited. All rights reserved.</span>
      <span>Prices vary and are confirmed on WhatsApp.</span>
    </div>
  </div>
</footer>
<style>a{color:#C7D2FE;text-decoration:none;display:inline-block;padding:7px 0;margin:-7px 0}a:hover{color:#fff}</style>
