"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

export function useCurrentUser() {
  const [userId, setUserId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      setUserId(user?.id ?? null)
      setLoading(false)
    }

    loadUser()
  }, [])

  return {
    userId,
    loading,
  }
}