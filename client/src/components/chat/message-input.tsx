import { useState, useRef, useEffect } from "react";
import { User } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Paperclip, Bot, Smile, Send } from "lucide-react";

interface MessageInputProps {
  onSendMessage: (content: string, userId?: string, isAiActive?: boolean) => void;
  currentUser: User | null;
  isAiActive: boolean;
  currentChatType: "general" | "private";
}

export default function MessageInput({ onSendMessage, currentUser, isAiActive, currentChatType }: MessageInputProps) {
  const [message, setMessage] = useState("");
  const [showAiSuggestion, setShowAiSuggestion] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setShowAiSuggestion(message.includes("@ai"));
  }, [message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && currentUser) {
      onSendMessage(message, currentUser.id, isAiActive);
      setMessage("");
      
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    
    // Auto-resize textarea
    const textarea = e.target;
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 128) + "px";
  };

  const insertAiMention = () => {
    const newMessage = message + (message ? " " : "") + "@ai ";
    setMessage(newMessage);
    textareaRef.current?.focus();
  };

  return (
    <div className="holographic border-t border-cyan-500/30 p-4">
      <form onSubmit={handleSubmit} className="flex items-end space-x-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="flex-shrink-0 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-900/20"
          title="Прикрепить файл"
          data-testid="button-attach"
        >
          <Paperclip className="h-5 w-5" />
        </Button>

        <div className="flex-1 relative">
          <div className="relative">
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder={currentChatType === "private" ? "Сообщение AI..." : "Введите сообщение..."}
              className="resize-none min-h-[48px] max-h-32 pr-12 rounded-xl bg-gray-800/50 border-cyan-500/50 text-cyan-100 placeholder-cyan-400/70 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition-all duration-200"
              rows={1}
              data-testid="input-message"
            />
            
            {showAiSuggestion && (
              <div 
                className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium transition-opacity neon-glow ${
                  isAiActive 
                    ? 'bg-cyan-500/20 text-cyan-300' 
                    : 'bg-red-500/20 text-red-300'
                }`}
                data-testid="text-ai-suggestion"
              >
                {isAiActive ? 'AI активирован' : 'AI отключен'}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center space-x-2 text-xs text-cyan-500">
              <span>Shift + Enter для новой строки</span>
            </div>
            <div className="flex items-center space-x-2">
              {currentChatType === "general" && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={insertAiMention}
                  disabled={!isAiActive}
                  className={`p-1.5 transition-colors ${
                    isAiActive 
                      ? 'text-cyan-400 hover:text-cyan-300 hover:bg-cyan-900/20' 
                      : 'text-gray-500 cursor-not-allowed opacity-50'
                  }`}
                  title={isAiActive ? "Активировать ИИ" : "ИИ отключен"}
                  data-testid="button-ai"
                >
                  <Bot className="h-4 w-4" />
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="p-1.5 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-900/20 transition-colors"
                title="Эмодзи"
                data-testid="button-emoji"
              >
                <Smile className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <Button
          type="submit"
          disabled={!message.trim() || !currentUser}
          className="cyber-button text-black p-3 rounded-xl transition-all duration-200 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
          title="Передать данные"
          data-testid="button-send"
        >
          <Send className="h-5 w-5" />
        </Button>
      </form>
    </div>
  );
}
