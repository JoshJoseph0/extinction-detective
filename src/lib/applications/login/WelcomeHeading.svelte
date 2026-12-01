<script>
  import w from "#lib/assets/brand/welcome/w.svg?url";
  import e from "#lib/assets/brand/welcome/e.svg?url";
  import l from "#lib/assets/brand/welcome/l.svg?url";
  import c from "#lib/assets/brand/welcome/c.svg?url";
  import o from "#lib/assets/brand/welcome/o.svg?url";
  import m from "#lib/assets/brand/welcome/m.svg?url";

  const letters = [w, e, l, c, o, m, e];
</script>

<h1 aria-label="Welcome">
  <span class="feeds" aria-hidden="true"><i></i><i></i><i></i></span>
  {#each letters as letter}
    <span class="cell"><img src={letter} alt="" /></span>
  {/each}
</h1>

<style>
  h1 {
    position: relative;
    display: flex;
    align-items: center;
    width: 9em;
    height: 1em;
    padding-left: 2em;
    margin: 0;
    font-size: clamp(1.4rem, 5.55cqh, 5.6vw);
  }

  .feeds {
    position: absolute;
    top: 0.05em;
    left: 0;
    width: 2.213em;
    display: grid;
    gap: 0.1em;
  }

  i {
    height: 0.233em;
    background: var(--afterlight-cream);
  }

  .cell {
    position: relative;
    display: grid;
    place-items: center;
    width: 1em;
    height: 1em;
  }

  img {
    display: block;
    width: 0.9em;
    height: 0.9em;
  }
</style>
