<script lang="ts">
  let {
    name,
    icon,
    onOpen,
    description = "",
  }: {
    name: string;
    icon: string;
    onOpen: () => void;
    description?: string;
  } = $props();
</script>

<button type="button" class="desktop-icon" onclick={onOpen} title={description}>
  <img src={icon} alt="" />
  <span class="name">{name}</span>
</button>

<style>
  .desktop-icon {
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
  .desktop-icon:hover {
    background-color: #192f48;
  }
  .name:hover {
    background-color: #192f48;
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
