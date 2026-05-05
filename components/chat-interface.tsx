"use client";

import { useChat } from "ai/react";
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputTextarea, PromptInputSubmit, PromptInputActionMenu, PromptInputActionMenuTrigger, PromptInputActionMenuContent, PromptInputActionMenuItem } from "@/components/ai-elements/prompt-input";
import { Reasoning, ReasoningContent, ReasoningTrigger } from "@/components/ai-elements/reasoning";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { useMemo, useState } from "react";
import { 
  BotIcon, 
  UserIcon, 
  SparklesIcon, 
  Settings2Icon, 
  HistoryIcon, 
  UserCircleIcon, 
  PlusIcon,
  PaperclipIcon,
  MicIcon,
  ArrowUpIcon,
  TrendingUpIcon,
  CodeIcon,
  LightbulbIcon,
  ChevronRightIcon
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const SUGGESTED_PROMPTS = [
  {
    title: "Analyze Market Trends",
    description: "What are the latest shifts in global real estate?",
    icon: <TrendingUpIcon className="size-4 text-blue-400" />,
    color: "bg-blue-500/10 border-blue-500/20"
  },
  {
    title: "Generate App Ideas",
    description: "Help me brainstorm a SaaS for task management.",
    icon: <LightbulbIcon className="size-4 text-purple-400" />,
    color: "bg-purple-500/10 border-purple-500/20"
  },
  {
    title: "Write Clean Code",
    description: "Refactor this TypeScript function for better performance.",
    icon: <CodeIcon className="size-4 text-emerald-400" />,
    color: "bg-emerald-500/10 border-emerald-500/20"
  }
];

export function ChatInterface() {
  const { messages, input, setInput, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
    initialMessages: [
      {
        id: "welcome",
        role: "assistant",
        content: "I help you **make money**, **build apps**, and **automate work**. What are we solving today?",
      },
    ],
  });

  const isEmpty = messages.length <= 1 && !isLoading;

  return (
    <div className="flex flex-col h-screen max-h-screen bg-[#050505] text-zinc-100 overflow-hidden font-sans">
      {/* Premium Top Bar */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <div className="relative group cursor-pointer">
             <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
             <div className="relative size-10 rounded-full overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/tom-avatar.png"
                  alt="Tom"
                  fill
                  className="object-cover"
                />
             </div>
             <div className="absolute bottom-0 right-0 size-3 bg-emerald-500 border-2 border-[#050505] rounded-full" />
          </div>
          <div>
            <div className="flex items-center gap-2">
                <h1 className="font-bold text-sm tracking-tight text-white/90">Tom AI</h1>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase tracking-tighter">Pro</span>
            </div>
            <p className="text-[10px] text-zinc-500 font-medium tracking-wide">Ready for action</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <button className="p-2 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white transition-all" title="History">
            <HistoryIcon size={18} />
          </button>
          <button className="p-2 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white transition-all" title="Settings">
            <Settings2Icon size={18} />
          </button>
          <div className="h-4 w-px bg-white/10 mx-2" />
          <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all">
            <div className="size-6 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 flex items-center justify-center border border-white/10">
                <UserCircleIcon size={14} className="text-zinc-300" />
            </div>
            <span className="text-xs font-semibold text-zinc-200">Account</span>
          </button>
        </div>
      </header>

      {/* Main Conversation Container */}
      <Conversation className="flex-1 overflow-y-auto scrollbar-hide">
        <ConversationContent className="max-w-3xl mx-auto py-12 px-4 space-y-10">
          
          {/* Empty State / Dashboard */}
          {isEmpty && (
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out">
              <div className="relative">
                  <div className="absolute -inset-4 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
                  <SparklesIcon className="size-12 text-blue-500 relative" />
              </div>
              
              <div className="space-y-3">
                <h2 className="text-3xl font-extrabold text-white tracking-tight">How can I help you today?</h2>
                <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed">
                  I'm your premium AI partner for business, development, and complex problem-solving. Choose a starting point below.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mt-4">
                {SUGGESTED_PROMPTS.map((prompt, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setInput(prompt.description)}
                    className={cn(
                      "flex flex-col items-start p-5 rounded-2xl border text-left transition-all hover:scale-[1.02] hover:bg-white/5 active:scale-[0.98] group",
                      prompt.color
                    )}
                  >
                    <div className="mb-3 p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                      {prompt.icon}
                    </div>
                    <h3 className="font-bold text-sm text-zinc-100 mb-1">{prompt.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{prompt.description}</p>
                    <ChevronRightIcon className="mt-3 size-3 text-zinc-600 group-hover:text-zinc-400 self-end transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Messages */}
          {messages.map((message: any) => (
            <div key={message.id} className={cn(
                "flex flex-col w-full group animate-in fade-in duration-500",
                message.role === "user" ? "items-end" : "items-start"
            )}>
              <div className={cn(
                "flex gap-4 max-w-[85%]",
                message.role === "user" ? "flex-row-reverse" : "flex-row"
              )}>
                <div className={cn(
                    "size-8 rounded-xl border flex items-center justify-center shrink-0 mt-1 shadow-lg shadow-black/20",
                    message.role === "assistant" 
                        ? "bg-zinc-900 border-white/10 text-blue-400" 
                        : "bg-blue-600 border-blue-500 text-white"
                )}>
                  {message.role === "assistant" ? <BotIcon size={16} /> : <UserIcon size={16} />}
                </div>
                
                <div className="flex flex-col space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2 px-1">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                            {message.role === "assistant" ? "Tom AI" : "You"}
                        </span>
                    </div>
                    <div className={cn(
                        "rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm",
                        message.role === "assistant" 
                            ? "bg-zinc-900/50 border border-white/5 text-zinc-100" 
                            : "bg-blue-600 text-white font-medium"
                    )}>
                        <MessageResponse>
                            {message.content}
                        </MessageResponse>
                    </div>
                </div>
              </div>
            </div>
          ))}

          {/* Loading State */}
          {isLoading && (
            <div className="flex flex-col items-start gap-4 animate-in fade-in duration-300">
               <div className="flex gap-4 w-full">
                <div className="size-8 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center shrink-0 mt-1 shadow-lg">
                  <BotIcon size={16} className="text-blue-400" />
                </div>
                <div className="flex-1">
                  <Reasoning className="mb-0 border-none bg-transparent">
                    <ReasoningTrigger className="p-0 hover:bg-transparent text-blue-400/70 font-semibold italic text-xs flex items-center gap-2">
                        Tom is strategizing
                        <span className="flex gap-1">
                            <span className="size-1 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                            <span className="size-1 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                            <span className="size-1 bg-blue-400 rounded-full animate-bounce" />
                        </span>
                    </ReasoningTrigger>
                    <ReasoningContent className="mt-4 bg-zinc-900/30 p-4 rounded-xl border border-white/5 italic opacity-80">
                        <Shimmer className="h-4 w-full" />
                    </ReasoningContent>
                  </Reasoning>
                </div>
              </div>
            </div>
          )}
        </ConversationContent>
        <ConversationScrollButton className="bg-blue-600 hover:bg-blue-500 text-white border-none shadow-xl shadow-blue-600/20" />
      </Conversation>

      {/* High-Impact Input Area */}
      <div className="px-4 pb-10 pt-2 md:px-8 bg-gradient-to-t from-[#050505] via-[#050505]/98 to-transparent z-20 relative">
        <div className="max-w-3xl mx-auto relative flex flex-col items-center">
          <PromptInput
            onSubmit={(message, event) => {
                handleSubmit(event);
            }}
            className="w-full relative"
          >
            <div className="relative group w-full">
                {/* Dynamic Focus Glow */}
                <div className="absolute -inset-[2px] bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 rounded-[22px] blur-md opacity-20 group-focus-within:opacity-100 transition-all duration-700 animate-pulse" />
                
                <div className="relative rounded-[20px] border border-white/10 bg-zinc-900/40 backdrop-blur-3xl shadow-2xl transition-all duration-300 group-focus-within:border-blue-500/50 group-focus-within:bg-zinc-900/60">
                    <div className="flex items-center px-4 pt-2">
                         <button className="p-2.5 text-zinc-500 hover:text-blue-400 hover:bg-white/5 rounded-xl transition-all" title="Attach Files">
                            <PaperclipIcon size={20} />
                         </button>
                         <button className="p-2.5 text-zinc-500 hover:text-blue-400 hover:bg-white/5 rounded-xl transition-all" title="Voice Input">
                            <MicIcon size={20} />
                         </button>
                    </div>
                    
                    <PromptInputTextarea
                        value={input}
                        onChange={handleInputChange}
                        placeholder="Ask about real estate trends, app ideas, or wealth strategy..."
                        className="w-full bg-transparent border-0 focus:ring-0 min-h-[64px] pt-1 pb-6 px-6 text-white placeholder:text-zinc-500 resize-none text-[16px] leading-relaxed selection:bg-blue-500/30"
                    />
                    
                    <div className="absolute right-3 bottom-3 flex items-center gap-2">
                        <PromptInputSubmit 
                            disabled={!input.trim() || isLoading}
                            status={isLoading ? "streaming" : undefined}
                            className={cn(
                                "h-11 px-4 rounded-xl transition-all duration-500 flex items-center gap-2 font-bold text-sm tracking-tight overflow-hidden group/btn",
                                input.trim() && !isLoading 
                                    ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:scale-[1.02] active:scale-[0.98]" 
                                    : "bg-zinc-800 text-zinc-500 opacity-50 grayscale"
                            )}
                        >
                            <span className="hidden sm:inline">Send</span>
                            <ArrowUpIcon size={18} className={cn("transition-transform duration-300", input.trim() && "group-hover/btn:-translate-y-0.5")} />
                        </PromptInputSubmit>
                    </div>
                </div>
            </div>
          </PromptInput>
          
          {/* Interactive Suggestion Pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-6 animate-in fade-in slide-in-from-top-2 duration-700">
              {[
                { label: "Market Analysis", icon: <TrendingUpIcon size={14} />, prompt: "Give me a deep dive into current real estate market trends." },
                { label: "App Ideas", icon: <CodeIcon size={14} />, prompt: "Help me brainstorm high-revenue SaaS ideas for 2024." },
                { label: "Wealth Strategy", icon: <SparklesIcon size={14} />, prompt: "How can I automate my wealth building using AI?" }
              ].map((item, i) => (
                <button 
                  key={i}
                  onClick={() => setInput(item.prompt)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5 text-[11px] font-bold text-zinc-400 uppercase tracking-widest transition-all hover:bg-blue-500/10 hover:text-blue-400 hover:border-blue-500/20 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)] active:scale-95 group"
                >
                  <span className="text-zinc-600 group-hover:text-blue-500 transition-colors">{item.icon}</span>
                  {item.label}
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
