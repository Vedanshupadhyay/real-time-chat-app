"use client";

import * as React from "react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Hash, AtSign } from "lucide-react";
import type { Channel } from "@/lib/data";
import ChannelSuggestion from "./channel-suggestion";

interface ChannelListProps {
  channels: Channel[];
  selectedChannel: Channel;
  onSelectChannel: (channel: Channel) => void;
  setChannels: React.Dispatch<React.SetStateAction<Channel[]>>;
}

export default function ChannelList({
  channels,
  selectedChannel,
  onSelectChannel,
  setChannels,
}: ChannelListProps) {
  const publicChannels = channels.filter((c) => c.type === "public");
  const privateChannels = channels.filter((c) => c.type === "private");

  return (
    <>
      <SidebarMenu>
        <SidebarGroup>
          <SidebarGroupLabel>Public Channels</SidebarGroupLabel>
          {publicChannels.map((channel) => (
            <SidebarMenuItem key={channel.id}>
              <SidebarMenuButton
                onClick={() => onSelectChannel(channel)}
                isActive={selectedChannel.id === channel.id}
              >
                <Hash />
                <span>{channel.name}</span>
                <Badge variant="secondary" className="ml-auto">{channel.users.length}</Badge>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Direct Messages</SidebarGroupLabel>
          {privateChannels.map((channel) => (
            <SidebarMenuItem key={channel.id}>
              <SidebarMenuButton
                onClick={() => onSelectChannel(channel)}
                isActive={selectedChannel.id === channel.id}
              >
                <AtSign />
                <span>{channel.name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarGroup>
      </SidebarMenu>
      
      <div className="p-4 group-data-[collapsible=icon]:hidden">
        <ChannelSuggestion setChannels={setChannels} />
      </div>
    </>
  );
}
