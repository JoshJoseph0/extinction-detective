<script lang="ts">
  let { subject, department }: { subject: string; department: string } = $props();
</script>

<div class="email-heading">
  <span>{department.replaceAll('-', ' ')} division</span>
  <h3>{subject}</h3>
</div>

<style>
  .email-heading { display: grid; gap: 0.55rem; min-width: 0; color: var(--afterlight-cream); }
  span { color: var(--afterlight-teal); font: 400 0.6875rem / 1.4 var(--afterlight-utility-font); letter-spacing: 0.08em; text-transform: uppercase; }
  h3 { margin: 0; font: 400 clamp(0.95rem, 1.4vw, 1.2rem) / 1.45 var(--afterlight-display-font); text-transform: uppercase; overflow-wrap: anywhere; }
</style>
