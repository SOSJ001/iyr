<script lang="ts">
  import { CalendarCheck, ShoppingBag, Droplets, Shirt, MapPin, MessageCircle } from 'lucide-svelte';
  import Divider from '#lib/components/Divider.svelte';
  import ReadyBand from '#lib/components/ReadyBand.svelte';
  import { whatsappLink, messages, whatsappNumber } from '#lib/content/site';
  import { reveal } from '#lib/actions/reveal';
  const cards = [
    { icon: CalendarCheck, mobIcon: CalendarCheck, bg: 'bg-lavender', colour: 'text-primary', title: 'Book care', desktop: 'Tell us what care you need. We confirm suitability, place, time and price before booking.', mobile: 'Tell us what you need help with. Suitability, place, time and price are confirmed before booking.' },
    { icon: ShoppingBag, mobIcon: Droplets, bg: 'bg-sky', colour: 'text-brand-blue', title: 'Order roll ons', desktop: 'Strawberry, vanilla or fruity touch. Tell us how many, we confirm price.', mobile: 'Strawberry, vanilla or fruity touch. Tell us your scent and how many, price confirmed on WhatsApp.' },
    { icon: Shirt, mobIcon: Shirt, bg: 'bg-lavender', colour: 'text-primary', title: 'Order clothes', desktop: 'Describe what you like. We talk through style, size and price, then make it to order.', mobile: 'Describe the style you like. Size, fabric and price talked through, then made to order.' }
  ];
  const steps = [
    { n: '1', colour: 'text-primary', title: 'Manchester', body: 'Come to us for your appointment.' },
    { n: '2', colour: 'text-brand-blue', title: 'Home visits', body: 'Or we can visit you at home.' },
    { n: '3', colour: 'text-primary', title: 'Prices', body: 'Vary, confirmed on WhatsApp first.' }
  ];
</script>
<svelte:head><title>Talk to Us | IYR Limited</title>
<meta name="description" content="Everything at IYR Limited starts with a WhatsApp message. Book care, order a roll on, or place a clothes order." /></svelte:head>

<section class="relative overflow-hidden">
  <div class="orb absolute left-0 top-[10px] h-[280px] w-[280px] rounded-full bg-primary/70 md:left-[110px] md:top-[30px] md:h-[380px] md:w-[380px] md:bg-primary/60"></div>
  <div class="orb-slow absolute right-0 top-[90px] h-[180px] w-[180px] rounded-full bg-brand-blue/70 md:right-[110px] md:top-[50px] md:h-[330px] md:w-[330px] md:bg-brand-blue/60"></div>
  <div class="orb absolute left-[90px] top-[330px] h-[220px] w-[220px] rounded-full bg-[#EC4899]/70 md:left-[580px] md:top-[360px] md:h-[260px] md:w-[260px] md:bg-[#EC4899]/60"></div>
  <div class="relative mx-auto flex h-[565px] max-w-[1440px] items-center justify-center px-[18px] md:h-[600px] md:px-16">
    <div use:reveal class="w-full max-w-[354px] rounded-[30px] border border-primary/40 p-2 md:max-w-[840px] md:border-0 md:p-0">
      <div class="glass flex flex-col items-center gap-4 p-[27px] text-center md:gap-6 md:p-[52px]">
        <Divider />
        <h1 class="w-[282px] text-[34px] leading-[106%] md:w-auto md:whitespace-nowrap md:text-[clamp(40px,4.17vw,60px)]">TALK TO US</h1>
        <p class="w-[282px] text-base leading-[165%] md:hidden">Everything starts with a WhatsApp message. Tell us what you need and we arrange it together.</p>
        <p class="hidden max-w-[680px] text-[19px] leading-[165%] md:block">Everything at IYR Limited starts with a WhatsApp message. Book care, order a roll on, or place a clothes order.</p>
        <a class="inline-flex items-center gap-2.5 rounded-full bg-primary px-9 py-[18px] text-[19px] font-bold !text-white no-underline transition hover:-translate-y-0.5 hover:bg-primary-dark focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-brand-blue" href={whatsappLink(messages.general)} target="_blank" rel="noreferrer"><MessageCircle size={20} color="#FFFFFF" />{whatsappNumber}</a>
        <small class="text-[13px] md:hidden">Prices vary, confirmed on WhatsApp</small>
        <small class="hidden text-[15px] md:block">Manchester. Appointments and home visits.</small>
        <Divider />
      </div>
    </div>
  </div>
</section>

<section class="bg-white px-6 py-[52px] md:bg-lavender md:px-16 md:py-[72px]">
  <div class="mx-auto flex max-w-[1312px] flex-col items-center gap-4 md:gap-8">
    <h2 class="w-full max-w-[342px] text-[23px] md:w-auto md:max-w-none md:text-[clamp(32px,3.47vw,50px)]">WHAT TO MESSAGE ABOUT</h2><Divider />
    <div class="grid w-full max-w-[342px] gap-4 md:max-w-none md:grid-cols-3 md:gap-7">
      {#each cards as card}
        <article use:reveal class="card-hover flex flex-col gap-3 rounded-[26px] p-7 md:h-[300px] md:gap-3.5 md:bg-white/40 md:p-9 md:backdrop-blur-[14px] {card.bg} md:border md:border-white/90">
          <card.mobIcon size={40} class="text-primary md:hidden" />
          <card.icon size={44} class="hidden md:block {card.colour}" />
          <h3 class="text-xl md:text-[30px]">{card.title}</h3>
          <p class="text-base leading-[160%] md:hidden">{card.mobile}</p>
          <p class="hidden text-base leading-[160%] md:block">{card.desktop}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<section class="hidden bg-white px-16 py-[72px] md:block">
  <div class="mx-auto grid max-w-[1312px] items-center gap-16 md:grid-cols-[1fr_42.7%] md:gap-[4.9%]">
    <div class="flex min-w-0 flex-col items-start gap-[22px]">
      <h2 class="whitespace-nowrap text-[clamp(28px,3.33vw,48px)]">AT OUR PLACE OR YOURS</h2><Divider />
      <p class="max-w-[640px] text-[19px] leading-[170%]">We are in Manchester. Come to us for an appointment, or we can visit you at home if that is easier.</p>
      <p class="max-w-[640px] text-[19px] leading-[170%]">Prices vary depending on what you want and the service needed, and are confirmed on WhatsApp before anything is arranged.</p>
    </div>
    <div use:reveal class="flex aspect-[560/420] flex-col items-center justify-center gap-4 rounded-[26px] bg-sky text-center">
      <MapPin size={64} class="text-brand-blue" />
      <p class="font-heading text-[32px] font-semibold text-ink">Manchester</p>
      <p class="text-base">Appointments and home visits</p>
      <a class="inline-block py-2 -my-2 text-lg font-bold text-primary-dark no-underline" href={whatsappLink(messages.general)} target="_blank" rel="noreferrer">WhatsApp {whatsappNumber}</a>
    </div>
  </div>
</section>

<section class="bg-sky px-6 py-[52px] md:hidden">
  <div class="mx-auto flex max-w-[342px] flex-col items-center gap-4">
    <h2 class="w-full text-[23px]">AT OUR PLACE OR YOURS</h2><Divider />
    {#each steps as step}
      <article use:reveal class="glass card-hover flex w-full items-center gap-[18px] p-[26px]">
        <p class="font-heading text-[40px] font-semibold {step.colour}">{step.n}</p>
        <div class="flex flex-col gap-[5px]">
          <h3 class="text-xl">{step.title}</h3>
          <p class="text-[15px] leading-[155%]">{step.body}</p>
        </div>
      </article>
    {/each}
  </div>
</section>

<ReadyBand mobileBody="Message us on WhatsApp, we reply with care." />
