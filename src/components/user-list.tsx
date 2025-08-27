"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "./ui/button";
import type { User } from "@/lib/data";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserListProps {
  users: User[];
}

export default function UserList({ users }: UserListProps) {
  return (
    <div className="space-y-4">
      <ul className="space-y-3">
        {users.map((user) => (
          <li key={user.id} className="flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <Avatar className="relative h-10 w-10">
                <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="person portrait" />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                <span 
                  className={cn(
                    "absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-background",
                    user.online ? "bg-green-500" : "bg-gray-400"
                  )}
                />
              </Avatar>
              <span className="font-medium">{user.name}</span>
            </div>
            <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                <MessageCircle className="h-5 w-5" />
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
