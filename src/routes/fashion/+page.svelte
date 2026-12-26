<script lang="ts">
  import { Shirt, Scissors } from 'lucide-svelte';
  import Button from '#lib/components/Button.svelte';
  import Divider from '#lib/components/Divider.svelte';
  import ReadyBand from '#lib/components/ReadyBand.svelte';
  import { whatsappLink, messages } from '#lib/content/site';
  import { reveal } from '#lib/actions/reveal';
  const tiles = [
    { title: 'Seasonal styles', img: 'https://images.pexels.com/photos/8030175/pexels-photo-8030175.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', bg: 'bg-lavender', mobile: 'Clothes that suit the season and the weather. Message us for what is available now.' },
    { title: 'Made for you', img: 'https://images.pexels.com/photos/5830689/pexels-photo-5830689.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', bg: 'bg-sky', mobile: 'Tell us the style you like and we make it to order, in your size.' },
    { title: 'New pieces', img: 'https://images.pexels.com/photos/5706273/pexels-photo-5706273.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', bg: 'bg-lavender', mobile: 'Fresh pieces are added as we make them. Ask on WhatsApp what is new.' }
  ];
  const steps = [
    { n: '1', colour: 'text-primary', title: 'See or describe', desktop: 'Pick from what is available online, or describe what you like.', mobile: 'Pick a style here, or describe what you like.' },
    { n: '2', colour: 'text-brand-blue', title: 'Message us', desktop: 'We confirm size, style and price with you on WhatsApp.', mobile: 'On WhatsApp, we talk style, size and price.' },
    { n: '3', colour: 'text-primary', title: 'We make it', desktop: 'Your clothes are made to order, then we arrange collection or delivery.', mobile: 'Made to order by our own hands.' }
  ];
</script>
<svelte:head><title>Fashion, Made to Order | IYR Limited</title>
<meta name="description" content="Fashionable clothes for the season and the weather, made by IYR Limited ourselves. See what is available, or tell us what you like." /></svelte:head>

<section class="relative overflow-hidden">
  <div class="orb absolute left-0 top-[10px] h-[280px] w-[280px] rounded-full bg-primary/70 md:left-[110px] md:top-[30px] md:h-[380px] md:w-[380px] md:bg-primary/60"></div>
  <div class="orb-slow absolute right-0 top-[90px] h-[180px] w-[180px] rounded-full bg-brand-blue/70 md:right-[110px] md:top-[50px] md:h-[330px] md:w-[330px] md:bg-brand-blue/60"></div>
  <div class="orb absolute left-[90px] top-[330px] h-[220px] w-[220px] rounded-full bg-[#EC4899]/70 md:left-[580px] md:top-[360px] md:h-[260px] md:w-[260px] md:bg-[#EC4899]/60"></div>
  <div class="relative mx-auto flex h-[565px] max-w-[1440px] items-center justify-center px-[18px] md:h-[600px] md:px-16">
    <div use:reveal class="w-full max-w-[354px] rounded-[30px] border border-primary/40 p-2 md:max-w-[840px] md:border-0 md:p-0">
      <div class="glass flex flex-col items-center gap-4 p-[27px] text-center md:gap-6 md:p-[52px]">
        <Divider />
        <h1 class="w-[282px] text-[34px] leading-[106%] md:w-auto md:whitespace-nowrap md:text-[clamp(40px,4.17vw,60px)]">FASHION,<br class="md:hidden" /> MADE TO ORDER</h1>
        <p class="w-[282px] text-base leading-[165%] md:hidden">Fashionable clothes for the season, made by our own hands to order. Message us on WhatsApp to see what is available.</p>
        <p class="hidden max-w-[680px] text-[19px] leading-[165%] md:block">Fashionable clothes for the season and the weather, made by IYR Limited ourselves. See what is available, or tell us what you like.</p>
        <Button label="Order on WhatsApp" href={whatsappLink(messages.fashion)} />
        <small class="text-[13px] md:hidden">Prices vary, confirmed on WhatsApp</small>
        <small class="hidden text-[15px] md:block">Prices vary depending on what you want, confirmed on WhatsApp.</small>
        <Divider />
      </div>
    </div>
  </div>
</section>

<section class="bg-white px-6 py-[52px] md:bg-lavender md:px-16 md:py-[72px]">
  <div class="mx-auto flex max-w-[1312px] flex-col items-center gap-4 md:gap-8">
    <h2 class="w-full max-w-[342px] text-[23px] md:w-auto md:max-w-none md:text-[clamp(32px,3.47vw,50px)]">SEE WHAT IS AVAILABLE</h2><Divider />
    <div class="grid w-full min-w-0 max-w-[342px] gap-4 md:max-w-none md:grid-cols-3 md:gap-7">
      {#each tiles as tile}
        <article use:reveal class="card-hover flex min-w-0 flex-col items-center gap-3 rounded-[26px] p-7 text-center md:h-[460px] md:justify-center md:gap-3.5 md:bg-white/40 md:backdrop-blur-[14px] {tile.bg} md:border md:border-white/90">
          <img src={tile.img} alt="Stock photo of {tile.title.toLowerCase()} clothes" class="h-[300px] w-[min(286px,100%)] rounded-[143px] object-cover md:h-[300px] md:w-full md:rounded-[26px]" />
          <h3 class="text-xl md:text-[26px]">{tile.title}</h3>
          <p class="text-base leading-[160%] md:hidden">{tile.mobile}</p>
        </article>
      {/each}
    </div>
    <p class="hidden max-w-[900px] text-center text-[17px] leading-[165%] md:block">Stock photos for now. Message us on WhatsApp and we will show you what is available.</p>
    <p class="w-full max-w-[342px] text-base leading-[165%] md:hidden">We make the clothes ourselves. Style, size, fabric and price are talked through on WhatsApp before we start.</p>
  </div>
</section>

<section class="hidden bg-white px-16 py-[72px] md:block">
  <div class="mx-auto grid max-w-[1312px] items-center gap-16 md:grid-cols-[1fr_42.7%] md:gap-[4.9%]">
    <div class="flex min-w-0 flex-col items-start gap-[22px]">
      <h2 class="whitespace-nowrap text-[clamp(28px,3.33vw,48px)]">MADE BY OUR OWN HANDS</h2><Divider />
      <p class="max-w-[640px] text-[19px] leading-[170%]">We make the clothes ourselves, to your order. Tell us the style you like, the season it is for, and we will talk through size, fabric and price on WhatsApp.</p>
      <Button label="Tell us what you like" href={whatsappLink(messages.fashion)} />
    </div>
    <img use:reveal src="https://images.pexels.com/photos/5830689/pexels-photo-5830689.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Stock photo of hands sewing clothes on a sewing machine" class="aspect-[560/420] w-full rounded-[26px] object-cover" />
  </div>
</section>

<section class="bg-sky px-6 py-[52px] md:px-16 md:py-[72px]">
  <div class="mx-auto flex max-w-[1312px] flex-col items-center gap-4 md:gap-8">
    <h2 class="w-full max-w-[342px] text-[23px] md:w-auto md:max-w-none md:text-[clamp(32px,3.47vw,50px)]">HOW ORDERING WORKS</h2><Divider />
    <div class="grid w-full min-w-0 max-w-[342px] gap-4 md:max-w-none md:grid-cols-3 md:gap-7">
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

<ReadyBand mobileBody="Message us on WhatsApp and tell us what you like." />
