<script lang="ts">
  import { Camera } from 'lucide-svelte';
  import Button from '#lib/components/Button.svelte';
  import Divider from '#lib/components/Divider.svelte';
  import ReadyBand from '#lib/components/ReadyBand.svelte';
  import { whatsappLink, messages } from '#lib/content/site';
  import { reveal } from '#lib/actions/reveal';
  const rows = [
    { title: 'Fungal nails', bg: 'bg-lavender', desktop: 'Nails that have changed colour or thickened. We look together, talk through care, and agree a plan before treatment.', mobile: 'Nails that have changed colour or thickened. We look together first and agree a plan before any treatment is arranged.' },
    { title: "Athlete's foot", bg: 'bg-sky', desktop: 'Itchy, sore or peeling skin between the toes. Gentle care and simple guidance you can follow at home.', mobile: 'Itchy, sore or peeling skin on the feet. Gentle care, plus simple guidance for looking after your feet at home.' },
    { title: 'Mouth odour', bg: 'bg-lavender', desktop: 'A private conversation first, then care focused on freshness and confidence, with no embarrassment.', mobile: 'A private conversation first, with no embarrassment. We talk through freshness and confidence together.' },
    { title: 'Body odour', bg: 'bg-sky', desktop: 'Support with body odour, handled with dignity. We also blend body care roll ons in strawberry, vanilla and fruity touch.', mobile: 'Handled with dignity. Our specially blended body care roll ons come in strawberry, vanilla and fruity touch.' },
    { title: 'General foot care', bg: 'bg-lavender', desktop: 'Tired, dry or uncomfortable feet. A calm appointment at our place in Manchester, or in your own home.', mobile: 'Tired, dry or uncomfortable feet. Book an appointment in Manchester, or ask about a home visit.' }
  ];
  const steps = [
    { n: '1', colour: 'text-primary', title: 'Message us', desktop: 'Send a WhatsApp message and tell us what care you are looking for.', mobile: 'On WhatsApp, tell us what you need help with.' },
    { n: '2', colour: 'text-brand-blue', title: 'We confirm', desktop: 'We confirm suitability, place, time and price with you before booking.', mobile: 'Suitability, place, time and price, before booking.' },
    { n: '3', colour: 'text-primary', title: 'Your appointment', desktop: 'Come to us in Manchester, or we visit you at home. Simple as that.', mobile: 'At our place in Manchester, or your home.' }
  ];
</script>
<svelte:head><title>Holistic Care | IYR Limited</title>
<meta name="description" content="Care for the whole person in Manchester, with compassion and tender love. Come to us for an appointment, or we can visit you at home." /></svelte:head>

<section class="relative overflow-hidden">
  <div class="orb absolute left-0 top-[10px] h-[280px] w-[280px] rounded-full bg-primary/70 md:left-[100px] md:top-[30px] md:h-[400px] md:w-[400px] md:bg-primary/60"></div>
  <div class="orb-slow absolute right-0 top-[90px] h-[180px] w-[180px] rounded-full bg-brand-blue/70 md:right-[100px] md:top-[50px] md:h-[340px] md:w-[340px] md:bg-brand-blue/60"></div>
  <div class="orb absolute left-[90px] top-[330px] h-[220px] w-[220px] rounded-full bg-[#EC4899]/70 md:left-[580px] md:top-[380px] md:h-[280px] md:w-[280px] md:bg-[#EC4899]/60"></div>
  <div class="relative mx-auto flex h-[565px] max-w-[1440px] items-center justify-center px-[18px] md:h-[620px] md:px-16">
    <div use:reveal class="w-full max-w-[354px] rounded-[30px] border border-primary/40 p-2 md:max-w-[840px] md:border-0 md:p-0">
      <div class="glass flex flex-col items-center gap-4 p-[27px] text-center md:gap-6 md:p-[52px]">
        <Divider />
        <h1 class="w-[282px] text-[34px] leading-[106%] md:w-auto md:text-[clamp(38px,4.44vw,64px)]">HOLISTIC CARE</h1>
        <p class="w-[282px] text-base leading-[165%] md:hidden">Care for the whole person in Manchester, with compassion and tender love. Come to us, or we can visit you at home.</p>
        <p class="hidden max-w-[680px] text-[19px] leading-[165%] md:block">Care for the whole person in Manchester, with compassion and tender love. Come to us for an appointment, or we can visit you at home.</p>
        <Button label="Book on WhatsApp" href={whatsappLink(messages.care)} />
        <small class="text-[13px] md:hidden">Prices vary, confirmed on WhatsApp</small>
        <small class="hidden text-[15px] md:block">Prices vary and are confirmed on WhatsApp before treatment is arranged.</small>
        <Divider />
      </div>
    </div>
  </div>
</section>

<section class="bg-white px-6 py-[52px] md:px-16 md:py-[72px]">
  <div class="mx-auto flex max-w-[1312px] flex-col items-center gap-4 md:gap-7">
    <h2 class="w-full max-w-[342px] text-[23px] md:w-auto md:max-w-none md:text-[clamp(32px,3.47vw,50px)]">WHAT WE HELP WITH</h2><Divider />
    {#each rows as row}
      <article use:reveal class="card-hover flex w-full max-w-[342px] flex-col gap-2 rounded-[26px] p-[26px] md:max-w-none min-[900px]:flex-row min-[900px]:items-center min-[900px]:gap-9 md:p-9 {row.bg}">
        <span class="hidden h-[18px] w-[18px] shrink-0 rounded-full bg-primary min-[900px]:block"></span>
        <h3 class="text-xl min-[900px]:w-[340px] min-[900px]:shrink-0 md:text-[30px]">{row.title}</h3>
        <p class="text-base leading-[160%] md:hidden">{row.mobile}</p>
        <p class="hidden max-w-[760px] text-[17px] leading-[160%] md:block">{row.desktop}</p>
      </article>
    {/each}
  </div>
</section>

<section class="hidden bg-white px-16 py-[72px] md:block">
  <div class="mx-auto grid max-w-[1312px] items-center gap-16 md:grid-cols-[42.7%_1fr] md:gap-[4.9%]">
    <div use:reveal class="flex aspect-[560/420] flex-col items-center justify-center gap-4 rounded-[26px] bg-sky">
      <Camera size={64} class="text-brand-blue" />
      <p class="font-heading text-[28px] font-semibold text-ink">Care photo here</p>
      <p class="text-[15px]">A real photo, added later</p>
    </div>
    <div class="flex min-w-0 flex-col items-start gap-[22px]">
      <h2 class="whitespace-nowrap text-[clamp(28px,3.33vw,48px)]">AT OUR PLACE OR YOURS</h2><Divider />
      <p class="max-w-[640px] text-[19px] leading-[170%]">You can come to us in Manchester, or we can visit you at home if that is easier. Tell us what suits you when you message.</p>
      <p class="max-w-[640px] text-[19px] leading-[170%]">Everything is arranged by WhatsApp first. We confirm what you need, where, and the price, before anything is booked.</p>
      <Button label="Message on WhatsApp" href={whatsappLink(messages.care)} />
    </div>
  </div>
</section>

<section class="bg-sky px-6 py-[52px] md:px-16 md:py-[72px]">
  <div class="mx-auto flex max-w-[1312px] flex-col items-center gap-4 md:gap-9">
    <h2 class="w-full max-w-[342px] text-[23px] md:w-auto md:max-w-none md:text-[clamp(32px,3.47vw,50px)]">HOW BOOKING WORKS</h2><Divider />
    <div class="grid w-full max-w-[342px] gap-4 md:max-w-none md:grid-cols-3 md:gap-7">
      {#each steps as step}
        <article use:reveal class="glass card-hover flex items-center gap-[18px] p-[26px] md:h-[260px] md:flex-col md:items-start md:gap-3.5 md:p-9">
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

<ReadyBand mobileBody="Message us on WhatsApp and we will arrange your care together." />
