"use client"

import { MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from "next/link"

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  )
}

export function LoginCard() {
  return (
    <Card className="relative w-full max-w-sm border-border/60 shadow-xl">
      <CardHeader className="items-center pb-2 pt-8 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/20">
          <MessageSquare className="h-7 w-7 text-primary-foreground" />
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight">
          WhisperBoard
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Speak freely. Stay anonymous.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 px-8 pb-8 pt-4">
        <Button
          variant="outline"
          className="h-11 w-full gap-2.5 rounded-xl border-border/80 text-sm font-medium transition-all hover:shadow-sm"
        >
          <GoogleIcon />
          Continue with Google
        </Button>
        <div className="relative flex items-center">
          <div className="flex-1 border-t border-border/60" />
          <span className="px-3 text-xs text-muted-foreground">or</span>
          <div className="flex-1 border-t border-border/60" />
        </div>
        <Button
          asChild
          className="h-11 w-full rounded-xl text-sm font-medium shadow-sm"
        >
          <Link href="/home">Enter as Guest</Link>
        </Button>
        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          {"By continuing, you agree to our "}
          <span className="underline underline-offset-2">Terms</span>
          {" and "}
          <span className="underline underline-offset-2">Privacy Policy</span>
          .
        </p>
      </CardContent>
    </Card>
  )
}
