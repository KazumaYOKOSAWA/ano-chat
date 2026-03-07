"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { ThreadCard } from "@/components/thread-card";
import { CreateThreadModal } from "@/components/create-thread-modal";
import { EmptyState } from "@/components/empty-state";
import { ThreadListSkeleton } from "@/components/loading-skeleton";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { initProfile } from "@/lib/initProfile";
import { ProfileButton } from "@/components/ProfileButton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { FooterNotice } from "@/components/FooterNotice";

type Thread = {
  id: string;
  title: string;
  content: string;
  created_at: string;
  user_id: string;
  messages?: { count: number }[];
  profiles?: {
    id?: string;
    username: string | null;
    avatar_url: string | null;
  } | null;
};

type UserProfile = {
  id: string;
  username: string | null;
  avatar_url: string | null;
};

export default function HomePage() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  //const [currentUserId, setCurrentUserId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { userId: currentUserId } = useCurrentUser();

  useEffect(() => {
    const fetchHomeData = async () => {
      setIsLoading(true);
      setThreads([]);
      setUsers([]);

      await initProfile();

      const { data: threadsData, error: threadsError } = await supabase
        .from("threads")
        .select(
          `
        *,
        messages(count),
        profiles:profiles!threads_user_id_profiles_fkey (
          id,
          username,
          avatar_url
        )
      `,
        )
        .order("created_at", { ascending: false });

      if (threadsError) {
        console.error("threadsError:", threadsError);
      } else {
        setThreads(threadsData || []);
      }

      const { data: usersData, error: usersError } = await supabase
        .from("profiles")
        .select("id, username, avatar_url")
        .order("created_at", { ascending: false });

      if (usersError) {
        console.error("usersError:", usersError);
      } else {
        setUsers((usersData || []).filter((u) => u.id !== currentUserId));
      }

      setIsLoading(false);
    };

    if (currentUserId !== undefined) {
      fetchHomeData();
    }
  }, [currentUserId]);

  // useEffect(() => {
  //   initProfile()
  // }, [])

  // useEffect(() => {
  //   const fetchHomeData = async () => {
  //     setIsLoading(true)

  //     // const {
  //     //   data: { user },
  //     // } = await supabase.auth.getUser()

  //     // const myUserId = user?.id ?? null
  //     // setCurrentUserId(myUserId)

  //     const { data: threadsData, error: threadsError } = await supabase
  //       .from("threads")
  //       .select(`
  //         *,
  //         messages(count),
  //         profiles:profiles!threads_user_id_profiles_fkey (
  //           id,
  //           username,
  //           avatar_url
  //         )
  //       `)
  //       .order("created_at", { ascending: false })

  //     if (threadsError) {
  //       console.error("threadsError:", threadsError)
  //     } else {
  //       setThreads(threadsData || [])
  //     }

  //     const { data: usersData, error: usersError } = await supabase
  //       .from("profiles")
  //       .select("id, username, avatar_url")
  //       .order("created_at", { ascending: false })

  //     if (usersError) {
  //       console.error("usersError:", usersError)
  //     } else {
  //       setUsers((usersData || []).filter((u) => u.id !== currentUserId))
  //     }

  //     setIsLoading(false)
  //   }

  //   fetchHomeData()
  // }, [currentUserId])

  const handleCreateThread = async (data: {
    title: string;
    content: string;
  }) => {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) {
      console.error(userError);
      alert("ユーザー情報の取得に失敗しました");
      return;
    }

    if (!user) {
      alert("ログインしてください");
      return;
    }

    const { data: newThread, error } = await supabase
      .from("threads")
      .insert([
        {
          title: data.title,
          content: data.content,
          user_id: user.id,
        },
      ])
      .select(
        `
        *,
        messages(count),
        profiles:profiles!threads_user_id_profiles_fkey (
          id,
          username,
          avatar_url
        )
      `,
      )
      //.maybeSingle()
      .maybeSingle();

    if (error) {
      console.error(error);
      alert("スレッド作成に失敗しました");
      return;
    }

    router.push(`/thread/${newThread.id}`);
  };

  return (
    <div className="min-h-svh bg-background">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-2xl border border-border/60 bg-card p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight text-foreground">
                    Users
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    ユーザー一覧
                  </p>
                </div>
              </div>

              {/* <div className="mt-4 flex flex-col gap-3">
                {users.map((user) => {
                  const username = user.username || "Anonymous"

                  return (
                    <Link
                      key={user.id}
                      href={`/user/${user.id}`}
                      className="rounded-xl border border-border/60 bg-background p-3 transition hover:shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          {user.avatar_url ? (
                            <AvatarImage src={user.avatar_url} alt={username} />
                          ) : null}
                          <AvatarFallback>
                            {username.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">
                            {username}
                          </p>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div> */}
              <div className="mt-4 flex flex-col gap-3">
                {users.map((user) => {
                  const username = user.username || "Anonymous";
                  const profileHref =
                    user.id === currentUserId ? "/profile" : `/user/${user.id}`;

                  return (
                    <Link
                      key={user.id}
                      href={profileHref}
                      className="rounded-xl border border-border/60 bg-background p-3 transition hover:shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          {user.avatar_url ? (
                            <AvatarImage src={user.avatar_url} alt={username} />
                          ) : null}
                          <AvatarFallback>
                            {username.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">
                            {username}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-6">
                <ProfileButton />
              </div>
            </div>
          </aside>

          <section>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  Threads
                </h1>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  Browse conversations or start your own
                </p>
              </div>

              <CreateThreadModal onCreate={handleCreateThread} />
            </div>

            <div className="mt-6 flex flex-col gap-3">
              {isLoading ? (
                <ThreadListSkeleton />
              ) : threads.length === 0 ? (
                <EmptyState />
              ) : (
                threads.map((thread) => (
                  <ThreadCard
                    key={thread.id}
                    id={thread.id}
                    title={thread.title}
                    preview={thread.content}
                    userId={thread.user_id}
                    currentUserId={currentUserId}
                    username={thread.profiles?.username || "Anonymous"}
                    avatarUrl={thread.profiles?.avatar_url || null}
                    replyCount={thread.messages?.[0]?.count || 0}
                    createdAt={new Date(thread.created_at).toLocaleString()}
                  />
                ))
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
