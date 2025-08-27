"use client";

import * as React from "react";
import { Users, Hash, AtSign } from "lucide-react";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import type { Channel, User, Message } from "@/lib/data";
import MessageList from "./message-list";
import MessageInput from "./message-input";
import UserList from "./user-list";
import { Separator } from "./ui/separator";

interface ChatAreaProps {
  channel: Channel;
  currentUser: User;
}

export default function ChatArea({ channel, currentUser }: ChatAreaProps) {
  const [messages, setMessages] = React.useState<Message[]>(channel.messages);
  const { isMobile } = useSidebar();

  React.useEffect(() => {
    setMessages(channel.messages);
  }, [channel]);

  const handleSendMessage = (content: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      author: currentUser,
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
    };
    setMessages(prev => [...prev, newMessage]);
  };
  
  return (
    <div className="flex flex-col h-screen bg-card">
      <header className="flex items-center p-4 border-b h-16 shrink-0">
        {isMobile && <SidebarTrigger />}
        <div className="flex items-center gap-2">
          {channel.type === "public" ? (
            <Hash className="h-5 w-5 text-muted-foreground" />
          ) : (
            <AtSign className="h-5 w-5 text-muted-foreground" />
          )}
          <h2 className="text-lg font-semibold">{channel.name}</h2>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" className="relative">
                <Users className="mr-2" />
                {channel.users.filter(u => u.online).length} Online
                <span className="absolute top-1 right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="sr-only">View participants</span>
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Participants</SheetTitle>
              </SheetHeader>
              <Separator className="my-4" />
              <UserList users={channel.users} />
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <div className="flex-1 flex flex-col min-h-0">
        <MessageList messages={messages} currentUser={currentUser} />
        <div className="p-4 border-t bg-background">
          <MessageInput onSendMessage={handleSendMessage} />
        </div>
      </div>
    </div>
  );
}
