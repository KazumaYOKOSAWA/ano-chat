import { supabase } from "@/lib/supabase"
import { generateUsername } from "./generateUsername"

export async function initProfile() {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError) {
    console.error("initProfile userError:", userError)
    return
  }

  if (!user) return

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle()

  if (profileError) {
    console.error("initProfile profileError:", profileError)
    return
  }

  if (!profile) {
    const username = generateUsername()

    const { error: upsertError } = await supabase
      .from("profiles")
      .upsert(
        [
          {
            id: user.id,
            username,
            avatar_url: null,
          },
        ],
        {
          onConflict: "id",
        }
      )

    if (upsertError) {
      console.error("initProfile upsertError:", upsertError)
    }
  }
}