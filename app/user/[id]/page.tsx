"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, MessageCircle, Clock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { FooterNotice } from "@/components/FooterNotice";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type Profile = {
  id: string;
  username: string | null;
  avatar_url: string | null;
};

type Thread = {
  id: string;
  title: string;
  content: string;
  created_at: string;
  messages?: { count: number }[];
};

export default function UserProfilePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [profile, setProfile] = useState<Profile | null>(null);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user?.id === id) {
        router.replace("/profile");
        return;
      }

      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("id, username, avatar_url")
        .eq("id", id)
        .maybeSingle();

      if (profileError) {
        console.error("profile load error:", profileError);
      } else {
        setProfile(profileData);
      }

      const { data: threadsData, error: threadsError } = await supabase
        .from("threads")
        .select(
          `
          *,
          messages(count)
        `,
        )
        .eq("user_id", id)
        .order("created_at", { ascending: false });

      if (threadsError) {
        console.error("threads load error:", threadsError);
      } else {
        setThreads(threadsData || []);
      }

      setLoading(false);
    };

    load();
  }, [id, router]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  if (!profile) {
    return (
      <div className="mx-auto max-w-4xl p-6">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          戻る
        </Link>

        <div className="mt-6 text-center text-muted-foreground">
          ユーザーが見つかりません
        </div>
      </div>
    );
  }

  const username = profile.username || "Anonymous";

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="mb-6">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          戻る
        </Link>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>プロフィール</CardTitle>
          <CardDescription>公開プロフィール</CardDescription>
        </CardHeader>

        <CardContent className="flex items-center gap-4">
          <Avatar className="h-20 w-20">
            {profile.avatar_url ? (
              <AvatarImage src={profile.avatar_url} alt={username} />
            ) : null}
            <AvatarFallback>
              {(username.charAt(0) || "?").toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div>
            <h2 className="text-2xl font-bold">{username}</h2>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>このユーザーのスレッド</CardTitle>
          <CardDescription>{threads.length} スレッド</CardDescription>
        </CardHeader>

        <CardContent>
          {threads.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">
              まだスレッドを作成していません
            </p>
          ) : (
            <div className="space-y-3">
              {threads.map((thread) => (
                <div key={thread.id} className="rounded-lg border bg-card p-4">
                  <Link href={`/thread/${thread.id}`} className="block group">
                    <h3 className="truncate font-semibold text-foreground transition-colors group-hover:text-primary">
                      {thread.title}
                    </h3>
                  </Link>

                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {thread.content}
                  </p>

                  <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{thread.messages?.[0]?.count || 0} 返信</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      <span>
                        {new Date(thread.created_at).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      <FooterNotice />
    </div>
  );
}
