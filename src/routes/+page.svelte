<script lang="ts">
  import { Footprints, Droplets, HeartHandshake, MapPin, Home, Scissors } from 'lucide-svelte';
  import Button from '#lib/components/Button.svelte';
  import Divider from '#lib/components/Divider.svelte';
  import ReadyBand from '#lib/components/ReadyBand.svelte';
  import { whatsappLink, messages } from '#lib/content/site';
  import { reveal } from '#lib/actions/reveal';
  const care = [
    { icon: Footprints, colour: 'text-primary', title: 'Foot care', body: 'Gentle foot care, including support relating to fungal nails and athlete foot concerns.' },
    { icon: Droplets, colour: 'text-brand-blue', title: 'Freshness care', body: 'Compassionate support relating to mouth odour and body odour, arranged after a WhatsApp conversation.' },
    { icon: HeartHandshake, colour: 'text-primary', title: 'Wellbeing', body: 'Compassionate care and tender love, for the wellbeing of the whole individual.' }
  ];
  const scents = [
    { name: 'Strawberry', body: 'Sweet and cheerful.', dot: 'bg-[#EC4899]' },
    { name: 'Vanilla', body: 'Warm and gentle.', dot: 'bg-[#F59E0B]' },
    { name: 'Fruity Touch', body: 'Fresh and joyful.', dot: 'bg-[#8B5CF6]' }
  ];
  const steps = [
    { n: '1', title: 'Look online', body: 'See the care, products and clothes available.' },
    { n: '2', title: 'Message WhatsApp', body: 'Book an appointment or place your order on 07535 406632.' },
    { n: '3', title: 'We arrange it', body: 'We confirm what you need and the price with you, then arrange it.' }
  ];
  const faq = [
    { title: 'How much does it cost?', body: 'Prices vary depending on the service or item you want. We confirm your price on WhatsApp before anything is arranged, so there are no surprises.' },
    { title: 'Do you visit at home?', body: 'Yes. You can come to us in Manchester, or we can visit you at home. Message us on WhatsApp and we will arrange what suits you.' },
    { title: 'How do clothes orders work?', body: 'See what is available online, or tell us what you like. We make fashionable seasonal clothes ourselves, to your order.' }
  ];
</script>
<svelte:head><title>IYR Limited | Holistic care and fashion, Manchester</title>
<meta name="description" content="Foot care, body care roll ons and fashionable clothes made to order in Manchester, with compassion and tender love." /></svelte:head>

<section class="relative overflow-hidden">
  <div class="orb absolute left-[8%] top-10 h-[420px] w-[420px] rounded-full bg-primary"></div>
  <div class="orb-slow absolute right-[5%] top-[60px] h-[360px] w-[360px] rounded-full bg-brand-blue/60"></div>
  <div class="orb absolute left-[39%] top-[420px] h-[300px] w-[300px] rounded-full bg-[#EC4899]/60"></div>
  <div class="relative mx-auto flex h-[565px] max-w-[1440px] items-center justify-center px-[18px] md:h-[700px] md:px-16">
    <div use:reveal class="w-full max-w-[354px] rounded-[30px] border border-primary/40 p-2 md:max-w-[840px] md:border-0 md:p-0">
      <div class="glass flex flex-col items-center gap-4 p-[27px] text-center md:gap-[26px] md:p-14">
        <Divider />
        <h1 class="w-[282px] max-w-full text-[34px] max-[389px]:text-[30px] leading-[106%] md:w-auto md:text-[clamp(40px,4.72vw,68px)]">CARE FOR THE<br class="md:hidden" /> WHOLE PERSON</h1>
        <p class="w-[282px] max-w-full text-base leading-[165%] md:hidden">Foot care, body care roll ons and fashionable clothes made to order in Manchester, with compassion and tender love.</p>
        <p class="hidden max-w-[680px] text-[19px] leading-[165%] md:block">Foot care, body care roll ons and fashionable clothes made to order in Manchester, with compassion and tender love. Come to us, or we can visit you at home.</p>
        <div class="flex flex-col items-center justify-center gap-4 md:flex-row md:flex-wrap md:gap-[18px]">
          <Button label="Book on WhatsApp" href={whatsappLink(messages.care)} />
          <Button label="See what is available" href="#care" variant="secondary" icon={false} />
        </div>
        <small class="text-[13px] md:hidden">Prices vary, confirmed on WhatsApp</small>
        <small class="hidden text-[15px] md:block">Prices vary and are confirmed on WhatsApp before anything is arranged.</small>
        <Divider />
      </div>
    </div>
  </div>
</section>

<section id="care" class="scroll-mt-8 bg-lavender px-6 py-[52px] md:px-16 md:py-[72px]">
  <div class="mx-auto flex max-w-[1312px] flex-col items-center gap-9">
    <h2 class="whitespace-nowrap text-center text-[23px] md:text-[clamp(34px,3.47vw,50px)]">HOLISTIC CARE</h2><Divider />
    <div class="grid w-full gap-7 md:grid-cols-3">
      {#each care as item}
        <article use:reveal class="glass card-hover flex min-h-[280px] h-full flex-col gap-3.5 rounded-[28px] p-9">
          <item.icon size={38} class={item.colour} />
          <h3 class="text-[30px]">{item.title}</h3>
          <p class="flex-1 leading-[160%]">{item.body}</p>
          <a class="inline-block py-2 -my-2 font-bold text-primary no-underline" href={whatsappLink(messages.care)} target="_blank" rel="noreferrer">Book on WhatsApp</a>
        </article>
      {/each}
    </div>
  </div>
</section>

<section id="products" class="scroll-mt-8 bg-sky px-6 py-[52px] md:px-16 md:py-[72px]">
  <div class="mx-auto flex max-w-[1312px] flex-col items-center gap-9">
    <h2 class="whitespace-nowrap text-center text-[23px] md:text-[clamp(34px,3.47vw,50px)]">BODY CARE ROLL ONS</h2><Divider />
    <p class="max-w-[720px] text-center text-lg leading-[160%]">Specially blended in scents people prefer. See what is available, then message us on WhatsApp to order.</p>
    <div class="grid w-full gap-7 md:grid-cols-3">
      {#each scents as scent}
        <article use:reveal class="glass card-hover flex min-h-[280px] h-full flex-col gap-3.5 rounded-[28px] p-9">
          <span class="h-[26px] w-[26px] rounded-full {scent.dot}"></span>
          <h3 class="text-[32px]">{scent.name}</h3>
          <p class="flex-1">{scent.body}</p>
          <a class="inline-block py-2 -my-2 text-[15px] font-bold text-primary no-underline" href={whatsappLink(messages.products)} target="_blank" rel="noreferrer">Price confirmed on WhatsApp</a>
        </article>
      {/each}
    </div>
  </div>
</section>

<section id="fashion" class="scroll-mt-8 bg-white px-6 py-[52px] md:px-16 md:py-[72px]">
  <div class="mx-auto grid max-w-[1312px] items-center gap-10 md:grid-cols-[45.7%_1fr] md:gap-[4.9%]">
    <img use:reveal src="https://images.pexels.com/photos/5418890/pexels-photo-5418890.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Stock photo of clothes hanging on a rail" class="h-[380px] w-full rounded-b-[26px] rounded-t-[150px] object-cover md:aspect-[600/460] md:h-auto md:rounded-[28px]" />
    <div class="flex min-w-0 flex-col items-start gap-6">
      <h2 class="whitespace-nowrap text-[23px] leading-[108%] md:text-[clamp(23px,3vw,48px)]">FASHION FOR THE SEASON</h2><Divider />
      <p class="max-w-[580px] text-[19px] leading-[165%]">We make fashionable clothes ourselves, in styles that suit the season and the weather. Check what is available online, or tell us what you like on WhatsApp and we will make it for you.</p>
      <Button label="Order on WhatsApp" href={whatsappLink(messages.fashion)} />
    </div>
  </div>
</section>

<section class="bg-lavender px-6 py-[52px] md:px-16 md:py-[72px]">
  <div class="mx-auto flex max-w-[1312px] flex-col items-center gap-10">
    <h2 class="whitespace-nowrap text-center text-[23px] md:text-[clamp(34px,3.47vw,50px)]">HOW IT WORKS</h2><Divider />
    <div class="grid w-full gap-7 md:grid-cols-3">
      {#each steps as step}
        <article use:reveal class="glass card-hover flex min-h-[280px] h-full flex-col gap-3.5 rounded-[28px] p-9">
          <span class="font-heading text-[34px] font-semibold text-primary">{step.n}</span>
          <h3 class="text-[28px]">{step.title}</h3><p class="leading-[160%]">{step.body}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<section class="hidden bg-white px-6 py-[52px] md:block md:px-16 md:py-[72px]">
  <div class="mx-auto grid max-w-[1312px] items-center gap-10 md:grid-cols-[42.7%_1fr] md:gap-[4.9%]">
    <img use:reveal src="https://images.pexels.com/photos/9571272/pexels-photo-9571272.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200" alt="Stock photo placeholder, a warm smiling woman, not a photo of Mum" class="aspect-[560/420] w-full rounded-[26px] object-cover" />
    <div class="flex min-w-0 flex-col items-start gap-[22px]">
      <h2 class="whitespace-nowrap text-[23px] md:text-[clamp(34px,3.47vw,50px)]">ABOUT IYR LIMITED</h2><Divider />
      <p class="max-w-[640px] text-[19px] leading-[170%]">IYR Limited is holistic wellbeing care in Manchester, built on compassion and tender love. We look at the whole person, not just one concern.</p>
      <p class="max-w-[640px] text-[19px] leading-[170%]">You can come to us for an appointment, or we can visit you at home. Everything starts with a WhatsApp message, so we understand what you need before anything is arranged.</p>
      <div class="grid w-full grid-cols-3 gap-[18px]">
        <div class="card-hover flex h-[190px] flex-col gap-2.5 rounded-[26px] border border-white bg-lavender p-6"><MapPin size={36} class="text-primary" /><p class="font-heading text-[25px] font-semibold text-ink">Manchester</p><p class="text-[15px] leading-[155%]">Appointments near you</p></div>
        <div class="card-hover flex h-[190px] flex-col gap-2.5 rounded-[26px] border border-white bg-sky p-6"><Home size={36} class="text-brand-blue" /><p class="font-heading text-[25px] font-semibold text-ink">Home visits</p><p class="text-[15px] leading-[155%]">Care in your own home</p></div>
        <div class="card-hover flex h-[190px] flex-col gap-2.5 rounded-[26px] border border-white bg-lavender p-6"><Scissors size={36} class="text-primary" /><p class="font-heading text-[25px] font-semibold text-ink">Made by hand</p><p class="text-[15px] leading-[155%]">Clothes made to order</p></div>
      </div>
    </div>
  </div>
</section>

<section class="hidden bg-sky px-6 py-[52px] md:block md:px-16 md:py-[72px]">
  <div class="mx-auto flex max-w-[1312px] flex-col items-center gap-9">
    <h2 class="whitespace-nowrap text-center text-[23px] md:text-[clamp(34px,3.47vw,50px)]">GOOD TO KNOW</h2><Divider />
    <div class="grid w-full gap-7 md:grid-cols-3">
      {#each faq as item}
        <article use:reveal class="glass card-hover flex min-h-[280px] h-full flex-col gap-3.5 p-9">
          <h3 class="text-[28px]">{item.title}</h3><p class="leading-[160%]">{item.body}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<ReadyBand />
