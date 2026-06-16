import React, { useState } from "react";
import { Sparkles, MessageSquare, Compass, Send, Loader2, ArrowRight, HelpCircle } from "lucide-react";

interface GeminiCompanionProps {
  selectedCities: string[]; // List of names
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function GeminiCompanion({ selectedCities }: GeminiCompanionProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hello! I am your **Gemini Time Travel & Jet Lag Guide**. 
      
I can assist with scheduling overlapping meetings, preparing jet lag mitigation sleep strategies, advising on cultural boundaries (like siesta or local holidays), and more!
      
Select one of the pre-crafted tasks below or write a custom coordination prompt.`
    }
  ]);
  
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const quickPrompts = [
    {
      title: "✈️ Jet Lag Transition Coach",
      description: "Generate sleep transition advice for flights across multiple timezones.",
      prompt: `Generate an hour-by-hour sleep and light exposure transition guide for someone flying from ${selectedCities[0] || "New York"} to ${selectedCities[1] || "London"}. Calculate the jet lag recovery phase.`
    },
    {
      title: "👔 Cultural Business Boundaries",
      description: "Compare cultural business timings, siestas, and optimal hours.",
      prompt: `Provide a detailed cultural working hours briefing. Compare business ethics, lunch traditions, siestas or quiet hours, and scheduling etiquette between ${selectedCities.join(" and ") || "London and Tokyo"}.`
    },
    {
      title: "📅 Optimal Meeting Synthesis",
      description: "Synthesize the absolute best meeting hour slot between these locations.",
      prompt: `Act as a strategic executive planner. Analyze the timezones for ${selectedCities.join(", ") || "London, New York, and Tokyo"}. Propose the absolute finest meeting slot, suggesting custom agendas and daylight/wake state advantages for the participants.`
    }
  ];

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/travel-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: textToSend,
          contextCities: selectedCities
        })
      });

      if (!response.ok) {
        throw new Error("Failed to consult Gemini.");
      }

      const data = await response.json();
      const assistantMsg: Message = { role: "assistant", content: data.content };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `⚠️ **API Connection Hold:** We encountered an issue connecting to the Gemini server. Verify your **Secrets (GEMINI_API_KEY)** is correctly configured or try again: \n*Error detail: ${e.message}*`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Modern lightweight renderer to style markdown elements inside chat bubles cleanly
  const renderFormattedText = (text: string) => {
    return text.split("\n").map((line, i) => {
      // Bold inline replacement
      let cleanLine = line;
      
      // Basic blockquotes
      const isBlockquote = cleanLine.startsWith("> ");
      if (isBlockquote) {
        cleanLine = cleanLine.slice(2);
      }

      // Headers
      if (cleanLine.startsWith("### ")) {
        return (
          <h4 key={i} className="text-xs font-serif font-medium uppercase tracking-widest text-white mt-4 mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            {cleanLine.replace("### ", "")}
          </h4>
        );
      }
      if (cleanLine.startsWith("## ")) {
        return (
          <h3 key={i} className="text-xs font-serif font-medium uppercase tracking-widest text-[#D4AF37] mt-5 mb-2.5">
            {cleanLine.replace("## ", "")}
          </h3>
        );
      }
      if (cleanLine.startsWith("# ")) {
        return (
          <h2 key={i} className="text-sm font-serif font-medium uppercase tracking-widest text-white mt-6 mb-3">
            {cleanLine.replace("# ", "")}
          </h2>
        );
      }

      // Bullet points
      const isBullet = cleanLine.startsWith("* ") || cleanLine.startsWith("- ");
      if (isBullet) {
        return (
          <li key={i} className="text-xs text-[#D1D1D6] ml-5 list-disc py-1 leading-relaxed font-sans">
            {renderBoldText(cleanLine.slice(2))}
          </li>
        );
      }

      const isNumbered = /^\d+\.\s/.test(cleanLine);
      if (isNumbered) {
        return (
          <li key={i} className="text-xs text-[#D1D1D6] ml-5 list-decimal py-1 leading-relaxed font-sans">
            {renderBoldText(cleanLine.replace(/^\d+\.\s/, ""))}
          </li>
        );
      }

      return (
        <p
          key={i}
          className={`text-xs text-[#D1D1D6] leading-relaxed mb-1.5 font-sans ${
            isBlockquote ? "border-l-2 border-[#D4AF37] pl-3 py-1 bg-white/[0.01] rounded-r italic text-[#A1A1AA]" : ""
          }`}
        >
          {renderBoldText(cleanLine)}
        </p>
      );
    });
  };

  const renderBoldText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={idx} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className="w-full h-[620px] rounded-xl bg-[#0C0C0E]/50 border border-white/5 overflow-hidden shadow-2xl backdrop-blur-md flex flex-col md:flex-row">
      {/* Sidebar Quick-Toggles */}
      <div className="w-full md:w-80 border-r border-white/5 p-5 flex flex-col justify-between bg-[#09090B]/40">
        <div>
          <h3 className="text-sm font-serif uppercase tracking-widest text-[#FAFAFA] flex items-center gap-2 mb-4">
            <Compass className="w-4 h-4 text-[#D4AF37]" />
            Quick AI Scenarios
          </h3>
          <p className="text-[10px] text-[#71717A] tracking-wider uppercase mb-4">
            Pre-assembled triggers configured based on your currently tracked global cities.
          </p>

          <div className="space-y-3">
            {quickPrompts.map((q, idx) => (
              <button
                key={idx}
                disabled={loading}
                onClick={() => handleSend(q.prompt)}
                className="w-full text-left p-3.5 rounded-lg bg-[#09090B] border border-white/5 hover:border-[#D4AF37]/50 transition-all duration-200 cursor-pointer disabled:opacity-50"
              >
                <div className="font-serif font-semibold text-white text-xs mb-1 tracking-wider uppercase">
                  {q.title}
                </div>
                <div className="text-[10px] text-[#71717A] leading-normal block">
                  {q.description}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 p-4 bg-[#D4AF37]/5 border border-[#D4AF37]/25 rounded-lg text-[10px] text-[#D4AF37] leading-relaxed font-mono">
          <HelpCircle className="w-3.5 h-3.5 mb-1.5" />
          💡 <strong>Protip:</strong> Add more locations to your dashboard, and Gemini will synthesize their working schedule overlaps instantly.
        </div>
      </div>

      {/* Main Terminal Chat Interface */}
      <div className="flex-1 flex flex-col h-full bg-[#0C0C0E]/20 justify-between">
        {/* Messages feed */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 scrollbar-none">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 max-w-[85%]
                ${m.role === "user" ? "ml-auto flex-row-reverse" : ""}
              `}
            >
              {/* Avatar circle */}
              <div
                className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 border text-[9px] font-mono tracking-wider font-bold
                  ${m.role === "user"
                    ? "bg-white/5 border-white/10 text-white"
                    : "bg-[#D4AF37]/15 border-[#D4AF37]/35 text-[#D4AF37]"
                  }
                `}
              >
                {m.role === "user" ? "USR" : "SYS"}
              </div>

              {/* Message box */}
              <div
                className={`rounded-lg px-4 py-3 text-xs leading-relaxed border
                  ${m.role === "user"
                    ? "bg-[#0C0C0E] border-white/5 text-white"
                    : "bg-[#09090B] border-white/5 text-[#E4E4E7]"
                  }
                `}
              >
                {renderFormattedText(m.content)}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-start gap-3 max-w-[85%]">
              <div className="w-7 h-7 rounded-md bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#D4AF37] flex items-center justify-center animate-spin">
                <Loader2 className="w-4 h-4" />
              </div>
              <div className="bg-[#09090B] border border-white/5 rounded-lg px-4 py-3 text-xs text-[#71717A] font-mono tracking-tight flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D4AF37]" />
                Planning time trajectory overlays...
              </div>
            </div>
          )}
        </div>

        {/* Input box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="p-4 border-t border-white/5 flex gap-2 bg-[#0C0C0E]/80"
        >
          <input
            type="text"
            value={input}
            disabled={loading}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything (e.g., 'What is Riyadh timezone relative to NY?')"
            className="flex-1 bg-[#09090B] border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-[#52525B] focus:outline-none focus:border-[#D4AF37]/50 font-sans"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-2.5 rounded-lg bg-[#D4AF37] text-[#09090B] hover:bg-[#C5A028] active:bg-[#9B7D1E] transition-all flex items-center gap-1.5 font-serif font-bold uppercase tracking-widest text-[10px] cursor-pointer disabled:opacity-50 shadow-md"
          >
            <span>Consult</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}
