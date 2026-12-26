<script lang="ts">
  import { MessageCircle } from 'lucide-svelte';
  let { label, href, variant = 'primary', icon = true }: { label: string; href: string; variant?: 'primary' | 'secondary'; icon?: boolean } = $props();
</script>
<a class="btn {variant}" {href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
  {#if icon}<MessageCircle size={19} />{/if}{label}
</a>
<style>
  .btn{display:inline-flex;align-items:center;gap:9px;padding:15px 28px;border-radius:var(--radius-pill);font-weight:600;font-size:17px;text-decoration:none;transition:transform .15s ease,background .15s ease,box-shadow .15s ease;cursor:pointer}
  .btn:hover{transform:translateY(-2px);box-shadow:0 12px 24px rgba(91,33,182,.25)}
  .btn:active{transform:translateY(0);box-shadow:none}
  .btn:focus-visible{outline:3px solid var(--blue);outline-offset:3px}
  .primary:active{background:#4C1D95}
  .secondary:hover{background:var(--lavender);border-color:var(--primary-dark)}
  .secondary:active{background:#DDD6FE;color:#4C1D95;border-color:#4C1D95}
  .primary{background:var(--primary);color:#fff}
  .primary:hover{background:var(--primary-dark)}
  .secondary{background:rgba(255,255,255,.7);color:var(--primary-dark);border:1px solid var(--primary)}
</style>
