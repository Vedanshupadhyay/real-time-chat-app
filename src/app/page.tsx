"use client";

import * as React from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Flame, LogOut } from "lucide-react";

import type { Channel } from "@/lib/data";
import { channels as initialChannels } from "@/lib/data";
import ChannelList from "@/components/channel-list";
import ChatArea from "@/components/chat-area";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function ChatPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [channels, setChannels] = React.useState<Channel[]>(initialChannels);
  const [selectedChannel, setSelectedChannel] = React.useState<Channel>(
    initialChannels[0]
  );
  
  React.useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleSelectChannel = (channel: Channel) => {
    setSelectedChannel(channel);
  };
  
  if (loading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Flame className="h-12 w-12 animate-pulse text-primary" />
          <p className="text-lg font-semibold">Loading ChattyVerse...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex text-foreground bg-background">
      <SidebarProvider>
        <Sidebar variant="sidebar" collapsible="icon">
          <SidebarHeader className="p-4">
            <div className="flex items-center gap-3">
              <Flame className="text-primary h-8 w-8" />
              <h1 className="text-2xl font-bold text-primary group-data-[collapsible=icon]:hidden">ChattyVerse</h1>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <ChannelList
              channels={channels}
              selectedChannel={selectedChannel}
              onSelectChannel={handleSelectChannel}
              setChannels={setChannels}
            />
          </SidebarContent>

          <SidebarFooter className="p-4">
             <Separator className="my-2"/>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 truncate">
                <Avatar className="h-10 w-10 border-2 border-primary">
                  <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? ""} data-ai-hint="person" />
                  <AvatarFallback>{user.displayName?.charAt(0) ?? 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col truncate group-data-[collapsible=icon]:hidden">
                  <span className="font-semibold">{user.displayName}</span>
                  <span className="text-xs text-muted-foreground">Online</span>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={logout} className="group-data-[collapsible=icon]:hidden">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          {selectedChannel && user && <ChatArea channel={selectedChannel} currentUser={{
            id: user.uid,
            name: user.displayName || 'Anonymous',
            avatar: user.photoURL || `https://i.pravatar.cc/40?u=${user.uid}`,
            online: true
          }} />}
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
