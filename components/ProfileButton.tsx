"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProfileButton() {
  return (
    <div className="fixed bottom-4 right-4 z-50 cursor-pointer">
      <Link href="/profile">
        <Button
          size="icon"
          className="h-12 w-12 rounded-full shadow-lg hover:scale-105 transition-transform cursor-pointer"
        >
          <User className="h-6 w-6" />
        </Button>
      </Link>
    </div>
  );
}
