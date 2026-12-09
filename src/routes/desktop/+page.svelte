<script lang="ts">
  import Desktop from "#lib/applications/desktop/Desktop.svelte";
  import type { PageData } from "./$types";
  import { authClient } from "../../lib/auth-client";
  import { goto } from "$app/navigation";

  async function logout() {
    if (data.developmentPreview) {
      await goto("/login");
      return;
    }
    const { error } = await authClient.signOut();

    if (error) throw new Error("Sign out failed");
    await goto("/login");
  }
  let { data }: { data: PageData } = $props();
</script>

<Desktop userNumber={data.userNumber} onSignOut={logout} />
