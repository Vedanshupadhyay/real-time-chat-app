"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Sparkles, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { suggestChannel, type SuggestChannelOutput } from "@/ai/flows/suggest-channel";
import type { Channel } from "@/lib/data";

const formSchema = z.object({
  interests: z.string().min(10, "Please describe your interests in at least 10 characters."),
});

interface ChannelSuggestionProps {
  setChannels: React.Dispatch<React.SetStateAction<Channel[]>>;
}

export default function ChannelSuggestion({ setChannels }: ChannelSuggestionProps) {
  const [open, setOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [suggestions, setSuggestions] = React.useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interests: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setSuggestions([]);
    try {
      const result: SuggestChannelOutput = await suggestChannel({ interests: values.interests });
      if (result && result.channels) {
        setSuggestions(result.channels);
      }
    } catch (error) {
      console.error("AI suggestion failed:", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with our AI. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleAddChannel = (channelName: string) => {
    const newChannel: Channel = {
      id: channelName.toLowerCase().replace(/\s+/g, '-'),
      name: channelName,
      type: 'public',
      users: [],
      messages: [],
    };
    setChannels(prev => [...prev, newChannel]);
    setSuggestions(prev => prev.filter(s => s !== channelName));
    toast({
      title: `Channel "${channelName}" added!`,
      description: "You can now select it from the public channels list.",
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full bg-[#7DF9FF] text-primary hover:bg-[#7DF9FF]/90 border-2 border-primary/20">
          <Sparkles className="mr-2 h-4 w-4" />
          Suggest Channels
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Find Your Community</DialogTitle>
          <DialogDescription>
            Tell us about your interests, and our AI will suggest some channels for you.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="interests"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Interests</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'I love sci-fi movies, hiking in the mountains, and trying new vegan recipes.'"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Thinking...
                </>
              ) : (
                "Get Suggestions"
              )}
            </Button>
          </form>
        </Form>
        {suggestions.length > 0 && (
          <div className="space-y-4 pt-4">
             <h4 className="font-medium text-sm">Here are some suggestions (click to add):</h4>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((channel) => (
                <Badge 
                  key={channel} 
                  variant="secondary" 
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                  onClick={() => handleAddChannel(channel)}
                >
                  # {channel}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
