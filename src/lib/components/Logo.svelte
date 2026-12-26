<script lang="ts">let {light=false}:{light?:boolean}=$props();</script>
<a class="logo" class:light href="/" aria-label="IYR Limited home">
  <span class="mark">IYR</span>
  <span class="words"><strong>IYR LIMITED</strong><small>Holistic care and fashion, Manchester</small></span>
</a>
<style>
  .logo{display:flex;align-items:center;gap:14px;text-decoration:none}
  .mark{display:grid;place-items:center;width:54px;height:54px;border-radius:10px;background:var(--primary-dark);color:var(--lavender);font-family:var(--font-heading);font-weight:700;font-size:20px}
  .words{display:flex;flex-direction:column;line-height:1.2}
  strong{font-family:var(--font-heading);font-size:27px;font-weight:600;color:var(--ink)}
  small{font-size:13px;color:var(--primary)}
  .light strong{color:#fff}.light small{color:var(--lavender)}@media(max-width:760px){strong{font-size:21px}small{font-size:11px}.mark{width:46px;height:46px;font-size:17px}}
</style>
