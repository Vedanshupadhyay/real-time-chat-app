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
import { Flame } from "lucide-react";

import type { Channel, Message, User } from "@/lib/data";
import { channels as initialChannels, currentUser, users } from "@/lib/data";
import ChannelList from "@/components/channel-list";
import ChatArea from "@/components/chat-area";
import { generateReply } from "@/ai/flows/generate-reply";

const aiUser = users.find(u => u.id === 'ai');

export default function ChatPage() {
  const [channels, setChannels] = React.useState<Channel[]>(initialChannels);
  const [selectedChannel, setSelectedChannel] = React.useState<Channel>(
    initialChannels[0]
  );

  const handleSelectChannel = (channel: Channel) => {
    setSelectedChannel(channel);
  };

  const handleSendMessage = async (channelId: string, content: string) => {
    if (!aiUser) {
      console.error("AI user not found.");
      return;
    }

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      author: currentUser,
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    let updatedChannels = channels.map(channel => {
      if (channel.id === channelId) {
        return {
          ...channel,
          messages: [...channel.messages, newMessage],
        };
      }
      return channel;
    });
    setChannels(updatedChannels);

    const currentChannel = updatedChannels.find(c => c.id === channelId);
    if (currentChannel) {
        setSelectedChannel(currentChannel);

        if (currentChannel.type === 'public') {
            const aiReply = await generateReply({
                channelName: currentChannel.name,
                messages: currentChannel.messages.map(({ author, content }) => ({ author: {id: author.id, name: author.name}, content })),
            });
            
            if (aiReply.reply) {
                const aiMessage: Message = {
                    id: `msg-ai-${Date.now()}`,
                    author: aiUser,
                    content: aiReply.reply,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                };
                
                updatedChannels = updatedChannels.map(channel => {
                    if (channel.id === channelId) {
                      return {
                        ...channel,
                        messages: [...channel.messages, aiMessage],
                      };
                    }
                    return channel;
                });
                
                setChannels(updatedChannels);
                const updatedSelectedChannel = updatedChannels.find(c => c.id === channelId);
                if (updatedSelectedChannel) {
                    setSelectedChannel(updatedSelectedChannel);
                }
            }
        }
    }
  };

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
                  <AvatarImage src={currentUser.avatar} alt={currentUser.name} data-ai-hint="person" />
                  <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col truncate group-data-[collapsible=icon]:hidden">
                  <span className="font-semibold">{currentUser.name}</span>
                  <span className="text-xs text-muted-foreground">Online</span>
                </div>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          {selectedChannel && (
            <ChatArea 
              key={selectedChannel.id}
              channel={selectedChannel} 
              currentUser={currentUser}
              onSendMessage={handleSendMessage}
            />
          )}
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
