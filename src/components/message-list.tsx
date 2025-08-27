"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Message, User } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ScrollArea } from "./ui/scroll-area";
import { users } from "@/lib/data";
import { Check, CheckCheck } from "lucide-react";

interface MessageListProps {
  messages: Message[];
  currentUser: User;
}

const MessageStatus = ({ status }: { status: Message['status'] }) => {
  if (status === 'sent') {
    return <Check className="h-4 w-4" />;
  }
  if (status === 'delivered') {
    return <CheckCheck className="h-4 w-4" />;
  }
  if (status === 'seen') {
    return <CheckCheck className="h-4 w-4 text-blue-500" />;
  }
  return null;
}

export default function MessageList({ messages, currentUser }: MessageListProps) {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);
  const [isTyping, setIsTyping] = React.useState(false);
  const [typingUser, setTypingUser] = React.useState<User | null>(null);

  React.useEffect(() => {
    // Simulate another user typing
    const typingTimeout = setTimeout(() => {
      const otherUsers = users.filter(u => u.id !== currentUser.id && u.id !== '3' && u.id !== '5' );
      const randomUser = otherUsers[Math.floor(Math.random() * otherUsers.length)];
      setTypingUser(randomUser);
      setIsTyping(Math.random() > 0.5);
    }, 1000 + Math.random() * 2000);

    return () => clearTimeout(typingTimeout);
  }, [messages, currentUser.id]);
  
  React.useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages, isTyping]);

  return (
    <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
      <div className="space-y-6">
        {messages.map((message) => {
          const isCurrentUser = message.author.id === currentUser.id;
          return (
            <div
              key={message.id}
              className={cn(
                "flex items-end gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500",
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
                  {isCurrentUser && <MessageStatus status={message.status} />}
                </div>
              </div>
            </div>
          );
        })}
        {isTyping && typingUser && (
           <div className="flex items-center gap-2 text-sm text-muted-foreground animate-in fade-in slide-in-from-bottom-2 duration-300">
             <Avatar className="h-8 w-8">
                <AvatarImage src={typingUser.avatar} data-ai-hint="person portrait" />
                <AvatarFallback>{typingUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
            <div className="bg-muted p-3 rounded-lg rounded-bl-none">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.3s]"></span>
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.15s]"></span>
                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce"></span>
              </div>
            </div>
           </div>
        )}
      </div>
    </ScrollArea>
  );
}
