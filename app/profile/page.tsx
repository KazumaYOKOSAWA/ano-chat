"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Trash2, MessageCircle, Clock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import { FooterNotice } from "@/components/FooterNotice";

type Thread = {
  id: string;
  title: string;
  content: string;
  created_at: string;
  messages?: { count: number }[];
};

export default function ProfilePage() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState<any>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [threads, setThreads] = useState<Thread[]>([]);
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setLoading(false);
        return;
      }

      setUser(user);
      setIsEditing(true);

      const { data, error } = await supabase
        .from("profiles")
        .select("username, avatar_url")
        .eq("id", user.id)
        .single();

      if (error) {
        console.error("profile load error:", error);
      }

      if (data) {
        setUsername(data.username ?? "");
        setAvatarUrl(data.avatar_url ?? null);
      }

      // ユーザーが作成したスレッド一覧を取得
      const { data: threadsData, error: threadsError } = await supabase
        .from("threads")
        .select(
          `
          *,
          messages(count)
        `,
        )
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (threadsError) {
        console.error("threads load error:", threadsError);
      } else {
        setThreads(threadsData || []);
      }

      setLoading(false);
    };

    load();
  }, []);

  // リアルタイム更新購読
  useEffect(() => {
    const setupSubscription = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const channel = supabase
        .channel("realtime threads")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "threads",
            filter: `user_id=eq.${user.id}`,
          },
          async () => {
            // スレッド一覧を再取得
            const { data: threadsData, error: threadsError } = await supabase
              .from("threads")
              .select(
                `
                *,
                messages(count)
              `,
              )
              .eq("user_id", user.id)
              .order("created_at", { ascending: false });

            if (!threadsError && threadsData) {
              setThreads(threadsData);
            }
          },
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    };

    let unsubscribe: (() => void) | null = null;

    setupSubscription().then((unsub) => {
      unsubscribe = unsub || null;
    });

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setUploading(true);

    try {
      console.log("SUPABASE URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);

      const { data: bucketList, error: bucketError } =
        await supabase.storage.listBuckets();
      console.log("bucketList:", bucketList);
      console.log("bucketError:", bucketError);

      console.log("selected file:", {
        name: file.name,
        type: file.type,
        size: file.size,
      });

      const fileExt = file.name.split(".").pop() || "png";
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      const filePath = fileName;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, {
          cacheControl: "3600",
          upsert: true,
          contentType: file.type || "image/png",
        });

      console.log("uploadData:", uploadData);
      console.log("uploadError:", uploadError);

      if (uploadError) {
        alert(
          `画像アップロード失敗\nmessage: ${uploadError.message}\nname: ${uploadError.name}`,
        );
        return;
      }

      const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
      console.log("publicUrl:", data.publicUrl);

      setAvatarUrl(data.publicUrl);
    } catch (err) {
      console.error("unexpected upload error:", err);
      alert("画像アップロード中にエラーが発生しました");
    } finally {
      setUploading(false);
    }
  };

  const updateProfile = async () => {
    if (!user) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        username,
        avatar_url: avatarUrl,
      })
      .eq("id", user.id);

    if (error) {
      alert("更新に失敗しました: " + error.message);
      return;
    }

    router.push("/home");
  };

  const handleDeleteThread = async (threadId: string) => {
    if (!confirm("このスレッドを削除しますか？")) return;

    if (!user) {
      alert("ユーザー情報が取得できません");
      return;
    }

    try {
      const { error } = await supabase
        .from("threads")
        .delete()
        .eq("id", threadId)
        .eq("user_id", user.id);

      if (error) {
        console.error("Delete error:", error);
        alert("削除に失敗しました: " + error.message);
        return;
      }

      // ローカル状態を更新
      setThreads((prev) => prev.filter((t) => t.id !== threadId));
      alert("スレッドを削除しました");
    } catch (err) {
      console.error("Unexpected delete error:", err);
      alert("予期しないエラーが発生しました");
    }
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          戻る
        </Link>
      </div>

      {/* プロフィール表示セクション */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>プロフィール</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              {avatarUrl ? (
                <AvatarImage src={avatarUrl} alt={username} />
              ) : null}
              <AvatarFallback>
                {(username?.charAt(0) || "?").toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-bold">{username || "Anonymous"}</h2>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>

          {isEditing && (
            <>
              <Separator />
              <div className="flex flex-col gap-4 bg-muted/50 p-4 rounded-lg">
                <h3 className="font-semibold">プロフィール編集</h3>
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    {avatarUrl ? (
                      <AvatarImage src={avatarUrl} alt={username} />
                    ) : null}
                    <AvatarFallback>
                      {(username?.charAt(0) || "?").toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    disabled={uploading}
                    className="cursor-pointer"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="mb-1 text-sm font-medium">ユーザー名</label>
                  <Input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="cursor-text"
                  />
                </div>

                <Button
                  onClick={updateProfile}
                  className="cursor-pointer"
                  disabled={uploading}
                >
                  {uploading ? "アップロード中..." : "保存"}
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* 作成スレッド一覧 */}
      <Card>
        <CardHeader>
          <CardTitle>作成したスレッド</CardTitle>
          <CardDescription>{threads.length} スレッド</CardDescription>
        </CardHeader>
        <CardContent>
          {threads.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              まだスレッドを作成していません
            </p>
          ) : (
            <div className="space-y-3">
              {threads.map((thread) => (
                <div
                  key={thread.id}
                  className="rounded-lg border bg-card p-4 flex justify-between items-start gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/thread/${thread.id}`}
                      className="block group cursor-pointer"
                    >
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                        {thread.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {thread.content}
                    </p>
                    <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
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
                  {isEditing && (
                    <Button
                      variant="destructive"
                      size="sm"
                      className="cursor-pointer"
                      onClick={() => handleDeleteThread(thread.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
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
