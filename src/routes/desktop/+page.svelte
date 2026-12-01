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

<<<<<<< HEAD:src/routes/terminal/+page.svelte
<Desktop userNumber={data.userNumber} onLogout={logout} />
=======
<Desktop userNumber={data.userNumber} onSignOut={logout} />
>>>>>>> 6e4e9c623a9100575efa47bcbae19e323ed391fb:src/routes/desktop/+page.svelte
