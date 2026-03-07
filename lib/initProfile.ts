import { supabase } from "@/lib/supabase"
import { generateUsername } from "./generateUsername"

export async function initProfile() {
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return

  // profiles に存在するか確認
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single()

  // 無ければ作成
  if (!profile) {
    const username = generateUsername()

    await supabase.from("profiles").insert([
      {
        id: user.id,
        username: username,
        avatar_url: null,
      },
    ])
  }
}