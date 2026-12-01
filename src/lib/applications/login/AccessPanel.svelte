<script lang="ts">
  import RequestAccessButton from "./buttons/RequestAccessButton.svelte";
  import ReturnToLoginButton from "./buttons/ReturnToLoginButton.svelte";
  import RegistrationForm from "./RegistrationForm.svelte";

  type Registration = {
    userNumber: string;
    companyEmail: string;
    accessCode: string;
  };

  let useremail = $state("");
  let registration = $state<Registration | null>(null);
  let errorMessage = $state("");
  let isSubmitting = $state(false);
  let { onBack }: { onBack: () => void } = $props();

  function isRegistration(value: unknown): value is Registration {
    return (
      typeof value === "object" &&
      value !== null &&
      "userNumber" in value &&
      typeof value.userNumber === "string" &&
      "companyEmail" in value &&
      typeof value.companyEmail === "string" &&
      "accessCode" in value &&
      typeof value.accessCode === "string"
    );
  }

  function getErrorMessage(value: unknown): string | undefined {
    if (
      typeof value === "object" &&
      value !== null &&
      "error" in value &&
      typeof value.error === "string"
    ) {
      return value.error;
    }
  }

  async function register(event: SubmitEvent) {
    event.preventDefault();
    errorMessage = "";
    isSubmitting = true;

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: useremail }),
      });

      const data: unknown = await response.json();

      if (!response.ok) {
        errorMessage = getErrorMessage(data) ?? "Registration failed.";
        return;
      }

      if (!isRegistration(data)) {
        errorMessage = "The server returned incomplete registration details.";
        return;
      }

      registration = data;
    } catch (error) {
      console.error("Registration request failed.", error);
      errorMessage = "Could not complete registration. Please try again.";
    } finally {
      isSubmitting = false;
    }
  }
</script>

{#if registration}
  <RegistrationForm
    userNumber={registration.userNumber}
    companyEmail={registration.companyEmail}
    accessCode={registration.accessCode}
    {onBack}
  />
{:else}
  <section class="access-panel" aria-label="Request investigator access">
    <form onsubmit={register} aria-busy={isSubmitting}>
      <label for="useremail">Enter your email to request investigator credentials.</label>
      <input id="useremail" type="email" bind:value={useremail} autocomplete="email" required />
      {#if errorMessage}
        <p class="error" role="alert">{errorMessage}</p>
      {/if}
      <RequestAccessButton busy={isSubmitting} />
    </form>
    <ReturnToLoginButton onclick={onBack} />
  </section>
{/if}

<style>
  .access-panel, form {
    display: grid;
    gap: 0.75rem;
  }

  label, .error {
    margin: 0;
    padding-inline-start: var(--action-inset);
  }

  input {
    width: 100%;
    padding: 0.65rem var(--action-inset);
    border: 0;
    border-radius: 0 100vmax 100vmax 0;
    background: black;
    color: var(--afterlight-teal);
  }

  .error {
    border-left: 3px solid var(--afterlight-error);
    color: var(--afterlight-orange);
  }
</style>
