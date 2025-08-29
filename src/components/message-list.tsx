"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Message, User } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ScrollArea } from "./ui/scroll-area";
import { Check, CheckCheck } from "lucide-react";

interface MessageListProps {
  messages: Message[];
  currentUser: User;
}

export default function MessageList({ messages, currentUser }: MessageListProps) {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);

  return (
    <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
      <div className="space-y-6">
        {messages.map((message) => {
          const isCurrentUser = message.author.id === currentUser.id;
          return (
            <div
              key={message.id}
              className={cn(
                "flex items-end gap-3",
                isCurrentUser ? "flex-row-reverse" : "flex-row"
              )}
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src={message.author.avatar} alt={message.author.name} data-ai-hint="person portrait" />
                <AvatarFallback>{message.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div
                className={cn(
                  "max-w-xs lg:max-w-md rounded-lg p-3 text-sm shadow-md",
                  isCurrentUser
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-muted rounded-bl-none"
                )}
              >
                {!isCurrentUser && (
                    <p className="font-semibold text-primary mb-1">{message.author.name}</p>
                )}
                <p>{message.content}</p>
                <div className={cn(
                    "flex items-center gap-2 text-xs mt-1",
                    isCurrentUser ? "text-primary-foreground/70 justify-end" : "text-muted-foreground justify-end"
                )}>
                  <span>{message.timestamp}</span>
                   {isCurrentUser && (
                    <>
                      {message.status === 'seen' ? (
                        <CheckCheck className="h-4 w-4 text-blue-400" />
                      ) : message.status === 'delivered' ? (
                        <CheckCheck className="h-4 w-4" />
                      ) : (
                        <Check className="h-4 w-4" />
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
