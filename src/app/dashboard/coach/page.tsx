"use client";

import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User } from "lucide-react";
import { askAICoach } from "@/app/actions/gemini";
import DOMPurify from "isomorphic-dompurify";

export default function AICoachPage() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      content: "Welcome to your Personal Sustainability Coach. How can I assist with your environmental goals or emission reduction strategies today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const aiResponseText = await askAICoach(messages, userMessage.content);
      
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: aiResponseText,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: "Unable to reach the advisory service. Please check your network connection and try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">AI Coach</h1>
        <p className="text-muted-foreground">Ask anything about sustainability, emissions, or tips.</p>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden glass-card border-none">
        <CardHeader className="border-b border-border/40 pb-4">
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            Personal Sustainability Coach
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4" aria-live="polite" aria-atomic="true">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 max-w-[80%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground"}`}>
                {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div 
                className={`p-4 rounded-2xl ${msg.role === "user" ? "bg-primary text-primary-foreground rounded-tr-sm" : "bg-muted text-foreground rounded-tl-sm whitespace-pre-wrap"}`}
                dangerouslySetInnerHTML={{ __html: msg.role === "user" ? msg.content : DOMPurify.sanitize(msg.content) }}
              />
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 max-w-[80%]">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-primary text-primary-foreground">
                <Bot className="w-5 h-5" />
              </div>
              <div className="p-4 rounded-2xl bg-muted text-foreground rounded-tl-sm flex gap-1 items-center">
                <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.2s" }} />
                <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="p-4 border-t border-border/40 bg-background/50">
          <form onSubmit={handleSend} className="flex w-full gap-2">
            <Input
              placeholder="E.g., How much CO2 do LEDs save?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-background border-border"
              disabled={isLoading}
              aria-label="AI Coach prompt"
            />
            <Button type="submit" disabled={isLoading || !input.trim()} className="bg-primary hover:bg-primary/90 text-primary-foreground" aria-label="Send message">
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
