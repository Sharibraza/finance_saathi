import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, Lightbulb, PiggyBank, TrendingUp, CreditCard, Shield, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const quickActions = [
  { icon: Lightbulb, label: "Budget Help", description: "Get budgeting advice", prompt: "How can I create an effective monthly budget?" },
  { icon: PiggyBank, label: "Saving Tips", description: "Learn how to save more", prompt: "What are the best strategies to save money on a modest income?" },
  { icon: TrendingUp, label: "Investment Advice", description: "Investment guidance", prompt: "I'm new to investing. Where should I start in India?" },
  { icon: CreditCard, label: "Debt Management", description: "Manage your debts", prompt: "How should I prioritize paying off my debts?" },
  { icon: Shield, label: "Emergency Fund", description: "Build safety net", prompt: "How much should I have in my emergency fund and how do I build it?" },
];

const AICoach = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! 👋 I'm your AI Financial Coach from FinanceSaathi. I'm here to help you make smarter financial decisions. Whether it's budgeting, saving, investing, or managing debt - ask me anything about your finances!" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: messageText };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      // Get conversation history (last 10 messages for context)
      const conversationHistory = newMessages.slice(-10).map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const { data, error } = await supabase.functions.invoke("ai-coach", {
        body: { 
          message: messageText,
          conversationHistory: conversationHistory.slice(0, -1) // Exclude the current message
        }
      });

      if (error) throw error;

      const assistantMessage: Message = { 
        role: "assistant", 
        content: data.response 
      };
      setMessages([...newMessages, assistantMessage]);
    } catch (error) {
      console.error("Error calling AI:", error);
      toast.error("Failed to get response. Please try again.");
      // Add error message to chat
      setMessages([...newMessages, { 
        role: "assistant", 
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = () => sendMessage(input);

  const handleQuickAction = (prompt: string) => sendMessage(prompt);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">AI Financial Coach</h1>
        <p className="text-muted-foreground">Get personalized financial advice powered by AI</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <Card className="border-0 shadow-md lg:col-span-3">
          <CardContent className="flex h-[500px] flex-col p-4">
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-lg p-3 ${msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}>
                    {msg.role === "assistant" && <Bot className="mb-2 h-5 w-5 text-primary" />}
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-lg bg-secondary p-3">
                    <Bot className="mb-2 h-5 w-5 text-primary" />
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Thinking...
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="flex gap-2 border-t pt-4">
              <Input 
                value={input} 
                onChange={(e) => setInput(e.target.value)} 
                placeholder="Ask me anything about your finances..." 
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                disabled={isLoading}
              />
              <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-0 shadow-md">
            <CardHeader><CardTitle className="text-base">Quick Actions</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {quickActions.map((action) => (
                <Button 
                  key={action.label} 
                  variant="ghost" 
                  className="w-full justify-start gap-2 text-left h-auto py-2"
                  onClick={() => handleQuickAction(action.prompt)}
                  disabled={isLoading}
                >
                  <action.icon className="h-4 w-4 text-primary flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{action.label}</p>
                    <p className="text-xs text-muted-foreground truncate">{action.description}</p>
                  </div>
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AICoach;
