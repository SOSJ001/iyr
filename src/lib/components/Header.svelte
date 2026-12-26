<script lang="ts">
  import { page } from '$app/state';
  import { Menu, X, MessageCircle, ArrowRight } from 'lucide-svelte';
  import Logo from './Logo.svelte';
  import { nav, whatsappLink, whatsappNumber, messages } from '#lib/content/site';
  let open = $state(false);
  $effect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  });
</script>
<header class:open>
  <div class="wrap bar">
    <Logo />
    <nav class="desktop" aria-label="Main">
      {#each nav as item}
        <a class:active={page.url.pathname === item.href} href={item.href}>{item.label}</a>
      {/each}
      <a class="wa" href={whatsappLink(messages.general)} target="_blank" rel="noreferrer">WhatsApp us</a>
    </nav>
    <button class="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onclick={() => (open = !open)}>
      {#if open}<X size={32} />{:else}<Menu size={28} />{/if}
    </button>
  </div>
    <nav class="menu" class:show={open} aria-label="Mobile" aria-hidden={!open}>
      <span class="orb orb-a" aria-hidden="true"></span>
      <span class="orb-slow orb orb-b" aria-hidden="true"></span>
      <span class="orb orb-c" aria-hidden="true"></span>
      <div class="menu-inner">
        <span class="menu-head"><span class="menu-divider" aria-hidden="true"><i></i><b></b><i></i></span><span class="menu-label">MENU</span></span>
        <a class:active={page.url.pathname === '/'} href="/" onclick={() => (open = false)}>Home<ArrowRight size={20} /></a>
        {#each nav as item}
          <a class:active={page.url.pathname === item.href} href={item.href} onclick={() => (open = false)}>{item.label}<ArrowRight size={20} /></a>
        {/each}
        <span class="menu-line" aria-hidden="true"></span>
        <a class="menu-wa" href={whatsappLink(messages.general)} target="_blank" rel="noreferrer"><MessageCircle size={19} />Message on WhatsApp</a>
        <span class="menu-place">Manchester. Appointments and home visits.</span>
      </div>
    </nav>
</header>
<style>
  header{position:fixed;top:0;left:0;right:0;z-index:40}
  .bar{background:rgba(248,246,255,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
  :global(body){padding-top:108px}
  @media(max-width:900px){:global(body){padding-top:78px}}
  header.open{z-index:40}
  .bar{display:flex;align-items:center;justify-content:space-between;padding-top:26px;padding-bottom:26px}
  .desktop{display:flex;align-items:center;gap:34px}
  .desktop a{padding:10px 20px;transition:background .15s ease,color .15s ease,transform .15s ease;border-radius:var(--radius-pill);font-weight:600;color:var(--ink);text-decoration:none}
  .desktop a.active{background:var(--primary);color:#fff}
  .desktop a:hover{background:var(--lavender);color:var(--primary-dark)}
  .desktop a:active{background:#DDD6FE;color:#4C1D95}
  .desktop a.active:hover{background:var(--primary-dark);color:#fff}
  .desktop a:focus-visible{outline:3px solid var(--blue);outline-offset:3px}
  .desktop a.wa:hover{background:var(--primary);color:#fff;transform:translateY(-2px);box-shadow:0 12px 24px rgba(91,33,182,.25)}
  .desktop a.wa:active{background:var(--primary-dark);color:#fff;transform:none;box-shadow:none}
  .desktop a.wa{padding:14px 26px;background:rgba(255,255,255,.7);border:1px solid var(--primary);color:var(--ink);font-weight:700}
  .burger{display:none;background:none;border:0;color:var(--ink);cursor:pointer;padding:8px}
  .menu{display:none}
  @media(max-width:1150px){.desktop{gap:14px}.desktop a{padding:10px 13px}.desktop a.wa{padding:14px 20px}}
  @media(max-width:900px){
    .desktop{display:none}.burger{display:block}
    .bar{position:relative;z-index:2;padding-top:16px;padding-bottom:16px;transition:background .3s ease}
    header.open .bar{background:rgba(255,255,255,.7);border-bottom:1px solid var(--lavender);backdrop-filter:blur(14px)}
    .menu{display:block;position:fixed;inset:0;z-index:1;overflow:hidden;background:var(--bg);opacity:0;visibility:hidden;transform:translateY(-14px);transition:opacity .32s ease,transform .32s ease,visibility 0s linear .32s;pointer-events:none}
    .menu.show{opacity:1;visibility:visible;transform:none;transition:opacity .32s ease,transform .32s ease;pointer-events:auto}
    .menu-inner>*{opacity:0;transform:translateY(16px);transition:opacity .3s ease,transform .3s ease}
    .menu.show .menu-inner>*{opacity:1;transform:none}
    .menu.show .menu-inner>*:nth-child(1){transition-delay:.05s}.menu.show .menu-inner>*:nth-child(2){transition-delay:.1s}.menu.show .menu-inner>*:nth-child(3){transition-delay:.15s}.menu.show .menu-inner>*:nth-child(4){transition-delay:.2s}.menu.show .menu-inner>*:nth-child(5){transition-delay:.25s}.menu.show .menu-inner>*:nth-child(6){transition-delay:.3s}.menu.show .menu-inner>*:nth-child(7){transition-delay:.35s}.menu.show .menu-inner>*:nth-child(8){transition-delay:.4s}.menu.show .menu-inner>*:nth-child(n+9){transition-delay:.45s}
    .orb{position:absolute;border-radius:50%}
    .orb-a{left:0;top:60px;width:280px;height:280px;background:rgba(124,58,237,.7)}
    .orb-b{left:210px;top:180px;width:180px;height:180px;background:rgba(37,99,235,.7)}
    .orb-c{left:90px;top:560px;width:220px;height:220px;background:rgba(236,72,153,.7)}
    .menu-inner{position:relative;display:flex;flex-direction:column;align-items:center;gap:14px;height:100%;overflow-y:auto;padding:114px 24px 36px}
    .menu-divider{display:flex;align-items:center;gap:8px}
    .menu-divider i{width:56px;height:2px;background:var(--primary)}
    .menu-divider b{width:10px;height:10px;border-radius:50%;background:var(--primary)}
    .menu-head{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 34px;border-radius:var(--radius-pill);background:rgba(255,255,255,.88);border:1px solid #fff;box-shadow:0 10px 28px rgba(91,33,182,.22);backdrop-filter:blur(14px)}
    .menu-label{font-size:13px;font-weight:700;letter-spacing:2px;color:var(--primary-dark)}
    .menu a{display:flex;align-items:center;justify-content:space-between;width:100%;max-width:342px;padding:18px 24px;border-radius:var(--radius-pill);background:rgba(255,255,255,.4);border:1px solid #fff;backdrop-filter:blur(14px);font-family:var(--font-heading);font-size:20px;font-weight:600;color:var(--ink);text-decoration:none}
    .menu a :global(svg){color:var(--primary);flex:none}
    .menu a.active{background:var(--primary);color:#fff}
    .menu a.active :global(svg){color:#fff}
    .menu a:focus-visible{outline:3px solid var(--blue);outline-offset:3px}
    .menu-line{width:100%;max-width:342px;height:1px;background:rgba(124,58,237,.2)}
    .menu a.menu-wa{justify-content:center;gap:9px;width:auto;padding:16px 30px;background:var(--primary);border:0;color:#fff;font-family:var(--font-body);font-size:17px;font-weight:600}
    .menu a.menu-wa :global(svg){color:#fff}
    .menu-number{font-size:14px;color:var(--body)}
    .menu-place{font-size:14px;font-weight:600;color:var(--primary-dark);text-align:center;padding:10px 22px;border-radius:var(--radius-pill);background:rgba(255,255,255,.88);border:1px solid #fff;box-shadow:0 10px 28px rgba(91,33,182,.22);backdrop-filter:blur(14px)}
  }
  @media(prefers-reduced-motion:reduce){.menu,.menu-inner>*,.bar{transition:none!important}}
</style>
