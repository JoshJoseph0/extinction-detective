<script lang="ts">
  import CopyCredentialsButton from "./buttons/CopyCredentialsButton.svelte";
  import ReturnToLoginButton from "./buttons/ReturnToLoginButton.svelte";
  let {
    userNumber,
    companyEmail,
    accessCode,
    onBack,
  }: {
    userNumber: string;
    companyEmail: string;
    accessCode: string;
    onBack: () => void;
  } = $props();

  let copied = $state(false);
  let copyError = $state("");

  async function copyCredentials() {
    copied = false;
    copyError = "";

    try {
      await navigator.clipboard.writeText(
        `Email: ${companyEmail}\nAccess Code: ${accessCode}`
      );
      copied = true;
    } catch (error) {
      console.error("Could not copy credentials.", error);
      copyError = "Could not copy credentials. Please copy them manually.";
    }
  }
</script>

<section class="receipt" aria-label="Registration successful">
  <p role="status">REGISTRATION SUCCESSFUL</p>
  <p>Investigator Number: {userNumber}</p>
  <p>Afterlight Email: {companyEmail}</p>
  <p>Access Code: {accessCode}</p>
  <p>Please save these credentials securely.</p>

  <CopyCredentialsButton {copied} onclick={copyCredentials} />
  {#if copyError}
    <p class="error" role="alert">{copyError}</p>
  {/if}
  <ReturnToLoginButton onclick={onBack} />
</section>

<style>
  .receipt {
    display: grid;
    gap: 0.65rem;
  }

  p {
    overflow-wrap: anywhere;
    margin: 0;
    padding-inline-start: var(--action-inset);
  }

  .error {
    border-left: 3px solid var(--afterlight-error);
    color: var(--afterlight-orange);
  }
</style>
