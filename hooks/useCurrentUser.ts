"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { initProfile } from "@/lib/initProfile"

export function useCurrentUser() {
  const [userId, setUserId] = useState<string | null>(null)
  const [username, setUsername] = useState<string>("")
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    let mounted = true

    const loadUser = async () => {
      try {
        // まずプロフィールを初期化
        await initProfile()

        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (!mounted) return

        if (user) {
          setUserId(user.id)

          // プロフィール情報を取得
          const { data: profile } = await supabase
            .from("profiles")
            .select("username, avatar_url")
            .eq("id", user.id)
            .maybeSingle()

          if (profile) {
            setUsername(profile.username || "")
            setAvatarUrl(profile.avatar_url)
          }
        } else {
          setUserId(null)
          setUsername("")
          setAvatarUrl(null)
        }
      } catch (error) {
        console.error("useCurrentUser error:", error)
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    loadUser()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return

      if (event === 'SIGNED_OUT' || !session) {
        // ログアウト時はすぐにリダイレクト
        setUserId(null)
        setUsername("")
        setAvatarUrl(null)
        setLoading(false)
        router.push("/login")
        return
      }

      if (session?.user) {
        setUserId(session.user.id)

        // 認証状態変更時もプロフィール情報を再取得
        const { data: profile } = await supabase
          .from("profiles")
          .select("username, avatar_url")
          .eq("id", session.user.id)
          .maybeSingle()

        if (profile) {
          setUsername(profile.username || "")
          setAvatarUrl(profile.avatar_url)
        }
      }
      setLoading(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [router])

  return {
    userId,
    username,
    avatarUrl,
    loading,
  }
}