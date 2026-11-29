<script lang="ts">
  let {
    name,
    icon,
    onOpen,
  }: {
    name: string;
    icon: string;
    onOpen: () => void;
  } = $props();
</script>

<button class="desktop-icon" onclick={onOpen}>
  <img src={icon} alt="" />
  <span>{name}</span>
</button>

<style>
  .desktop-icon {
    justify-content: space-between;

    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: 110px;
    padding: 12px;
    background: transparent;
    border: 1px solid transparent;
    color: #d6efff;
    cursor: pointer;
    border-radius: 8px;
  }

  img {
    width: 48px;
    height: 48px;
    object-fit: contain;
  }

  span {
    font-family: "VT323", monospace;
    font-size: 20px;
  }
</style>
