import { useEffect, useRef } from "react";
import { MessageWithUser, User } from "@shared/schema";
import { Bot } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface MessageListProps {
  messages: MessageWithUser[];
  currentUser: User | null;
  isLoading: boolean;
}

export default function MessageList({ messages, currentUser, isLoading }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const formatTime = (date: Date | string | null) => {
    if (!date) return "";
    const d = new Date(date);
    return d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  if (isLoading) {
    return (
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-start space-x-3">
            <Skeleton className="w-8 h-8 rounded-full" />
            <div className="flex-1">
              <Skeleton className="h-4 w-24 mb-2" />
              <Skeleton className="h-16 w-72 rounded-2xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4" data-testid="message-list">
      {messages.map((message) => {
        const isCurrentUserMessage = message.userId === currentUser?.id;
        const isAI = message.isAI;

        return (
          <div 
            key={message.id} 
            className="flex items-start space-x-3"
            data-testid={`message-${message.id}`}
          >
            {/* Avatar */}
            {isAI ? (
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full flex items-center justify-center flex-shrink-0 neon-glow">
                <Bot className="text-black text-xs" />
              </div>
            ) : (
              <img
                src={
                  message.user?.avatar ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    message.user?.displayName || "User"
                  )}&size=32`
                }
                alt={message.user?.displayName || "User"}
                className="w-8 h-8 rounded-full flex-shrink-0"
                data-testid={`img-message-avatar-${message.id}`}
              />
            )}

            <div className="flex-1">
              {/* Header */}
              <div className="flex items-center space-x-2 mb-1">
                {isAI ? (
                  <>
                    <span className="text-sm font-medium text-cyan-300" data-testid={`text-ai-name-${message.id}`}>
                      Booomerangs AI
                    </span>
                    <span className="px-2 py-0.5 bg-cyan-500/80 text-black text-xs font-medium rounded-full">
                      {message.chatType === "private" ? "Ваш личный ИИ" : "Командный ИИ"}
                    </span>
                  </>
                ) : (
                  <>
                    <span 
                      className="text-sm font-medium text-cyan-300"
                      data-testid={`text-message-author-${message.id}`}
                    >
                      {message.user?.displayName || "Анонимный узел"}
                    </span>
                    {isCurrentUserMessage && (
                      <span className="px-2 py-0.5 bg-cyan-500/80 text-black text-xs font-medium rounded-full">
                        Вы
                      </span>
                    )}
                  </>
                )}
                <span 
                  className="text-xs text-cyan-500"
                  data-testid={`text-message-time-${message.id}`}
                >
                  {formatTime(message.timestamp)}
                </span>
              </div>

              {/* Message Content */}
              <div
                className={`rounded-2xl rounded-tl-sm px-4 py-3 max-w-lg ${
                  isAI
                    ? "holographic neon-glow"
                    : isCurrentUserMessage
                    ? "bg-gradient-to-r from-cyan-500 to-cyan-600 text-black"
                    : "bg-gray-800/50 border border-cyan-500/30"
                }`}
                data-testid={`text-message-content-${message.id}`}
              >
                <p className={isCurrentUserMessage && !isAI ? "text-black" : "text-cyan-100"}>
                  {message.content}
                </p>
              </div>
            </div>
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
}
