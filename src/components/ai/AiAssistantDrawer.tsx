import React, { useState } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  Bot, 
  Globe, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { processBankingQuery, speakText, AgentResponse } from '../../services/aiBankingAssistant';

interface AiAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateView: (view: any) => void;
}

export const AiAssistantDrawer: React.FC<AiAssistantDrawerProps> = ({
  isOpen,
  onClose,
  onNavigateView
}) => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string; agent?: string; action?: string; target?: string }>>([
    {
      sender: 'bot',
      text: 'Hello Alex! I am FinCore AI Assistant. How can I assist with your accounts, loans, investments, or card controls today?',
      agent: 'FINCORE GENERAL'
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [language, setLanguage] = useState<'en' | 'hi' | 'es' | 'fr' | 'de'>('en');
  const [isListening, setIsListening] = useState(false);

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    // Append user message
    const newMessages = [...messages, { sender: 'user' as const, text: query }];
    setMessages(newMessages);
    setInputQuery('');

    // Process via Multi-Agent Banking Assistant
    setTimeout(() => {
      const response: AgentResponse = processBankingQuery(query, language);
      
      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: response.text,
          agent: response.agentName,
          action: response.suggestedAction,
          target: response.navTarget
        }
      ]);

      // Speak response using Web Speech API
      speakText(response.text, language);
    }, 500);
  };

  const toggleVoiceListen = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser environment. Try typing prompt!');
      return;
    }

    setIsListening(!isListening);
    // Simulate voice query if API is restricted in sandbox
    setTimeout(() => {
      setIsListening(false);
      handleSend('Show my monthly spending breakdown and savings rate');
    }, 2000);
  };

  const promptChips = [
    'Show my spending this month',
    'Calculate home loan EMI',
    'Block my debit card',
    'Scan KYC Passport OCR',
    'Check active fraud alerts'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md h-full glass-panel border-l border-emerald-500/30 flex flex-col justify-between p-4 shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <Bot className="w-5 h-5 animate-pulse-glow" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-100 flex items-center space-x-1">
                <span>FinCore AI Copilot</span>
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              </h2>
              <p className="text-[10px] text-slate-400">Multi-Agent Intent Routing Engine</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Language Selector */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="px-2 py-1 rounded-lg glass-input text-[10px] text-slate-200 font-semibold"
            >
              <option value="en">English (US)</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>

            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat History Messages */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              {msg.agent && (
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-emerald-400 mb-1 px-1">
                  [{msg.agent}]
                </span>
              )}
              <div
                className={`max-w-[85%] p-3.5 rounded-2xl text-xs space-y-2 ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-semibold rounded-br-none shadow-glow-emerald'
                    : 'glass-card text-slate-200 border border-white/10 rounded-bl-none'
                }`}
              >
                <p className="leading-relaxed">{msg.text}</p>

                {msg.action && msg.target && (
                  <button
                    onClick={() => {
                      onNavigateView(msg.target);
                      onClose();
                    }}
                    className="mt-2 w-full py-1.5 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold text-[11px] border border-emerald-500/40 flex items-center justify-between transition-all"
                  >
                    <span>{msg.action}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Prompt Chips */}
        <div className="py-2 flex items-center space-x-1.5 overflow-x-auto no-scrollbar border-t border-white/5">
          {promptChips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(chip)}
              className="px-2.5 py-1 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 font-medium whitespace-nowrap border border-white/10"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Bottom Input Area */}
        <div className="pt-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center space-x-2"
          >
            <button
              type="button"
              onClick={toggleVoiceListen}
              className={`p-2.5 rounded-xl border transition-all ${
                isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-white/5 text-slate-400 hover:text-white border-white/10'
              }`}
              title="Voice Banking Assistant (Speech-to-Text)"
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask AI Copilot..."
              className="flex-1 px-3 py-2 rounded-xl glass-input text-xs"
            />

            <button
              type="submit"
              className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold shadow-glow-emerald"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
