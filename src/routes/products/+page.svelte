<script lang="ts">
  import Button from '#lib/components/Button.svelte';
  import Divider from '#lib/components/Divider.svelte';
  import ReadyBand from '#lib/components/ReadyBand.svelte';
  import { whatsappLink, messages } from '#lib/content/site';
  import { reveal } from '#lib/actions/reveal';
  const scents = [
    { name: 'Strawberry', img: 'https://images.pexels.com/photos/7033799/pexels-photo-7033799.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Stock photo of strawberries on a pink background', bg: 'bg-lavender', dot: '#EC4899', desktop: 'Sweet and cheerful. A specially blended body care roll on for everyday freshness, made by IYR Limited.', mobile: 'Sweet and cheerful. A specially blended body care roll on for everyday freshness. Price confirmed on WhatsApp.' },
    { name: 'Vanilla', img: 'https://images.pexels.com/photos/6915068/pexels-photo-6915068.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200', alt: 'Stock photo of a body care oil bottle with dried flowers', bg: 'bg-sky', dot: '#F59E0B', desktop: 'Warm and soft. A specially blended body care roll on with a gentle vanilla scent, made by IYR Limited.', mobile: 'Warm and soft. A specially blended body care roll on for everyday freshness. Price confirmed on WhatsApp.' },
    { name: 'Fruity Touch', img: 'https://images.pexels.com/photos/5945867/pexels-photo-5945867.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', alt: 'Stock photo of tropical fruit on a pink surface', bg: 'bg-lavender', dot: '#2563EB', mobileDot: '#7C3AED', desktop: 'Bright and fresh. A specially blended body care roll on with a fruity touch, made by IYR Limited.', mobile: 'Bright and fresh. A specially blended body care roll on for everyday freshness. Price confirmed on WhatsApp.' }
  ];
  const steps = [
    { n: '1', colour: 'text-primary', title: 'Pick a scent', desktop: 'Strawberry, vanilla or fruity touch. Not sure? Ask us on WhatsApp.', mobile: 'Strawberry, vanilla or fruity touch.' },
    { n: '2', colour: 'text-brand-blue', title: 'Message us', desktop: 'Tell us what you want and how many. We confirm availability and price.', mobile: 'On WhatsApp, tell us your scent and how many.' },
    { n: '3', colour: 'text-primary', title: 'We arrange it', desktop: 'We arrange collection or delivery with you on WhatsApp.', mobile: 'Price and collection or delivery confirmed on WhatsApp.' }
  ];
</script>
<svelte:head><title>Body Care Roll Ons | IYR Limited</title>
<meta name="description" content="Specially blended by IYR Limited in three scents. See what is available, then message us on WhatsApp to order." /></svelte:head>

<section class="relative overflow-hidden">
  <div class="orb absolute left-0 top-[10px] h-[280px] w-[280px] rounded-full bg-primary/70 md:left-[110px] md:top-[30px] md:h-[380px] md:w-[380px] md:bg-primary/60"></div>
  <div class="orb-slow absolute right-0 top-[90px] h-[180px] w-[180px] rounded-full bg-brand-blue/70 md:right-[120px] md:top-[50px] md:h-[330px] md:w-[330px] md:bg-brand-blue/60"></div>
  <div class="orb absolute left-[90px] top-[330px] h-[220px] w-[220px] rounded-full bg-[#EC4899]/70 md:left-[580px] md:top-[360px] md:h-[260px] md:w-[260px] md:bg-[#EC4899]/60"></div>
  <div class="relative mx-auto flex h-[565px] max-w-[1440px] items-center justify-center px-[18px] md:h-[600px] md:px-16">
    <div use:reveal class="w-full max-w-[354px] rounded-[30px] border border-primary/40 p-2 md:max-w-[840px] md:border-0 md:p-0">
      <div class="glass flex flex-col items-center gap-4 p-[27px] text-center md:gap-6 md:p-[52px]">
        <Divider />
        <h1 class="w-[282px] text-[34px] leading-[106%] md:w-auto md:whitespace-nowrap md:text-[clamp(38px,4.17vw,60px)]">BODY CARE<br class="md:hidden" /> ROLL ONS</h1>
        <p class="w-[282px] text-base leading-[165%] md:hidden">Specially blended body care roll ons in three scents. Order on WhatsApp and we confirm your price there.</p>
        <p class="hidden max-w-[680px] text-[19px] leading-[165%] md:block">Specially blended by IYR Limited in three scents. See what is available, then message us on WhatsApp to order.</p>
        <Button label="Order on WhatsApp" href={whatsappLink(messages.products)} />
        <small class="text-[13px] md:hidden">Prices vary, confirmed on WhatsApp</small>
        <small class="hidden text-[15px] md:block">Prices vary and are confirmed on WhatsApp.</small>
        <Divider />
      </div>
    </div>
  </div>
</section>

<section class="bg-white px-6 py-[52px] md:px-16 md:py-[72px]">
  <div class="mx-auto flex max-w-[1240px] flex-col items-center gap-4 md:gap-8">
    <h2 class="w-full max-w-[342px] text-[23px] md:w-auto md:max-w-none md:text-[clamp(32px,3.47vw,50px)]">CHOOSE YOUR SCENT</h2><Divider />
    {#each scents as scent}
      <article use:reveal class="card-hover flex w-full max-w-[342px] flex-col items-center gap-3.5 rounded-[26px] p-7 text-center md:max-w-none min-[900px]:flex-row min-[900px]:gap-12 md:p-11 min-[900px]:text-left {scent.bg}">
        <img src={scent.img} alt={scent.alt} class="h-[120px] w-[120px] rounded-full object-cover min-[900px]:h-[300px] min-[900px]:w-[300px] min-[900px]:shrink-0 min-[900px]:rounded-[26px]" />
        <div class="flex flex-col items-center gap-4 min-[900px]:items-start">
          <h3 class="text-xl md:text-[42px]">{scent.name}</h3>
          <p class="text-base leading-[160%] md:hidden">{scent.mobile}</p>
          <p class="hidden max-w-[720px] text-lg leading-[165%] md:block">{scent.desktop}</p>
          <Button label="Order on WhatsApp" href={whatsappLink(messages.products)} />
        </div>
      </article>
    {/each}
  </div>
</section>

<section class="bg-sky px-6 py-[52px] md:px-16 md:py-[72px]">
  <div class="mx-auto flex max-w-[1312px] flex-col items-center gap-4 md:gap-8">
    <h2 class="w-full max-w-[342px] text-[23px] md:w-auto md:max-w-none md:text-[clamp(32px,3.47vw,50px)]">HOW TO ORDER</h2><Divider />
    <div class="grid w-full max-w-[342px] gap-4 md:max-w-none md:grid-cols-3 md:gap-7">
      {#each steps as step}
        <article use:reveal class="glass card-hover flex items-center gap-[18px] p-[26px] md:h-[250px] md:flex-col md:items-start md:gap-3.5 md:p-9">
          <p class="font-heading text-[40px] font-semibold md:text-[34px] {step.colour}">{step.n}</p>
          <div class="flex flex-col gap-[5px] md:gap-3.5">
            <h3 class="text-xl md:text-[28px]">{step.title}</h3>
            <p class="text-[15px] leading-[155%] md:hidden">{step.mobile}</p>
            <p class="hidden text-base leading-[160%] md:block">{step.desktop}</p>
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<ReadyBand mobileBody="Message us on WhatsApp and we will arrange your order together." />
