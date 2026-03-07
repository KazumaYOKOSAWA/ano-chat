import { supabase } from "@/lib/supabase"
import { generateUsername } from "./generateUsername"

export async function initProfile() {
  try {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError) {
      // ログアウト直後などはセッションが無いので無視してOK
      if (userError.name === "AuthSessionMissingError") {
        return null
      }

      console.error("initProfile userError:", userError)
      return null
    }

    if (!user) return null

    const { data: existingProfile, error: existingError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle()

    if (existingError) {
      console.error("initProfile existingError:", existingError)
      return null
    }

    if (existingProfile) {
      return existingProfile
    }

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
        { onConflict: "id" }
      )

    if (upsertError) {
      console.error("initProfile upsertError:", upsertError)
      return null
    }

    const { data: createdProfile, error: createdError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle()

    if (createdError) {
      console.error("initProfile createdError:", createdError)
      return null
    }

    return createdProfile
  } catch (error: any) {
    if (error?.name === "AuthSessionMissingError") {
      return null
    }

    console.error("initProfile unexpected error:", error)
    return null
  }
}