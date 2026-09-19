import { useEffect, useRef, useState } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot } from 'lucide-react';
import { useUI } from '@/lib/ui';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTED = [
  'How do I report an issue?',
  'What are the issue categories?',
  'How does upvoting work?',
  'What do the statuses mean?',
];

function generateResponse(question: string): string {
  const q = question.toLowerCase();

  if (q.includes('report') && (q.includes('how') || q.includes('issue'))) {
    return `To report an issue on CivicPulse:

1. Sign in to your account (or create one if you're new).
2. Click the "Report an Issue" button — you'll find it in the navbar and on the home page.
3. Choose a category (Garbage, Water, Street Lights, Fire Hazard, Water Stagnation, or Electricity).
4. Write a clear title and a detailed description — include when it started, how severe it is, and who's affected.
5. Add the location so others can find and upvote your report.
6. Submit! Your issue will be tracked from "Reported" all the way to "Resolved".

Tip: A well-written report with specific details gets more upvotes and faster attention.`;
  }

  if (q.includes('categor') || q.includes('type') || q.includes('kind')) {
    return `CivicPulse tracks six categories of civic issues:

• Garbage Collection — overflowing bins, uncollected waste, illegal dumping
• Water Supply — no water, low pressure, contamination, pipe leaks
• Street Lights — non-functional lights, broken poles, dark stretches
• Fire Hazard — dry vegetation, exposed wires, unsafe storage
• Water Stagnation — waterlogging, poor drainage, mosquito breeding
• Electricity — power outages, voltage issues, exposed wiring

Each category has its own color and icon across the app for easy identification.`;
  }

  if (q.includes('upvote') || q.includes('vote')) {
    return `Upvoting is how the community signals urgency!

• Any signed-in citizen can upvote an issue — one vote per person per issue.
• Issues with more upvotes rise in visibility and signal to authorities that the problem affects many people.
• You can upvote from the issue detail page or the browse list.
• If you change your mind, you can remove your upvote anytime.

Upvoting is a powerful way to support your neighbors' reports even if you didn't file them yourself.`;
  }

  if (q.includes('status') || q.includes('progress') || q.includes('pipeline') || q.includes('lifecycle')) {
    return `Every issue on CivicPulse moves through three stages:

1. Reported — The issue has been filed by a citizen and is awaiting attention.
2. In Progress — Authorities or community members have started working on it.
3. Resolved — The issue has been fixed or addressed.

Each status change is recorded in the issue's timeline, so you can see the full history of what happened and when. The timeline appears on every issue detail page.`;
  }

  if (q.includes('track') || q.includes('follow')) {
    return `You can track any issue by visiting its detail page!

• Each issue has a vertical timeline showing its status history — from "Reported" through "In Progress" to "Resolved".
• The timeline includes timestamps and notes for every status change.
• You can share issue links with neighbors or local representatives to rally support.
• Upvoting an issue also helps it gain visibility in the community.`;
  }

  if (q.includes('sign') || q.includes('login') || q.includes('account') || q.includes('register')) {
    return `Signing in to CivicPulse is simple:

• Click "Get Started" in the navbar to open the sign-in modal.
• If you're new, switch to "Create an account" — just enter your name, email, and a password.
• You need an account to report issues and upvote. But you can browse and read issues without signing in.

Your email is used only for authentication — we don't share it with anyone.`;
  }

  if (q.includes('tip') || q.includes('effective') || q.includes('good report')) {
    return `Tips for writing an effective civic report:

1. Be specific — "3 street lights out on Anna Salai between Teynampet and Saidapet" beats "lights not working".
2. Describe impact — mention how many people are affected, safety risks, or duration.
3. Add context — when did it start? Has it been reported before?
4. Use the right category — proper categorization helps others find and upvote your issue.
5. Location matters — include the street, area, and city so neighbors can find your report.
6. Keep it factual — clear, objective descriptions build trust and get more upvotes.`;
  }

  if (q.includes('city') || q.includes('cities') || q.includes('india') || q.includes('where')) {
    return `CivicPulse is active across 120+ cities in India! The platform is designed to work for any city — from major metros like Bengaluru, Mumbai, Delhi, and Chennai to smaller towns and municipalities.

Issues are location-tagged, so you can search and filter by your area. As more citizens join and report, coverage keeps expanding.`;
  }

  if (q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('greet')) {
    return `Hello! I'm CivicPulse AI, your assistant for everything about reporting and tracking civic issues. I can help you with:

• How to report an issue
• Understanding issue categories
• How upvoting works
• The status pipeline (Reported → In Progress → Resolved)
• Tips for writing effective reports

What would you like to know?`;
  }

  // Off-topic redirect
  return `I'm CivicPulse AI, and I'm here to help with civic issue reporting and tracking! I can answer questions about:

• How to report issues
• Issue categories (garbage, water, street lights, fire, stagnation, electricity)
• How upvoting works
• The status pipeline and issue lifecycle
• Tips for writing effective reports

Could you ask me something related to CivicPulse or civic issues? I'd be happy to help!`;
}

export default function ChatWidget() {
  const { chatOpen, setChatOpen } = useUI();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        "Hi! I'm CivicPulse AI. I can help you with reporting issues, understanding categories, upvoting, and tracking civic problems. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { role: 'user', content: text.trim() }]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const response = generateResponse(text);
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
      setTyping(false);
    }, 600 + Math.random() * 400);
  };

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className={`fixed bottom-6 right-6 z-[80] w-14 h-14 rounded-full bg-gradient-to-br from-navy-600 to-navy-800 text-white shadow-xl flex items-center justify-center transition-all hover:scale-105 ${
          chatOpen ? 'scale-90 opacity-0 pointer-events-none' : 'scale-100'
        }`}
        aria-label="Open chat"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 border-2 border-white dark:border-navy-900 animate-pulse" />
      </button>

      {/* Chat panel */}
      {chatOpen && (
        <div className="fixed bottom-6 right-6 z-[80] w-[calc(100vw-3rem)] max-w-sm h-[32rem] max-h-[calc(100vh-6rem)] bg-white dark:bg-navy-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-navy-700 flex flex-col animate-scale-in overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-navy-700 to-navy-900 text-white">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-amber-400/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h3 className="font-semibold text-sm flex items-center gap-1.5">
                  CivicPulse AI
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                </h3>
                <p className="text-xs text-navy-200">Online · Here to help</p>
              </div>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50 dark:bg-navy-950">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-amber-500 text-white rounded-br-md'
                      : 'bg-white dark:bg-navy-800 text-slate-700 dark:text-navy-100 rounded-bl-md border border-slate-200 dark:border-navy-700'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-navy-800 rounded-2xl rounded-bl-md px-4 py-3 border border-slate-200 dark:border-navy-700">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            {/* Suggested chips (only on first message) */}
            {messages.length === 1 && !typing && (
              <div className="pt-2 flex flex-wrap gap-2">
                {SUGGESTED.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="px-3 py-1.5 rounded-full bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs font-medium text-navy-700 dark:text-navy-200 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about CivicPulse..."
                className="flex-1 px-4 py-2.5 rounded-full bg-slate-100 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-sm text-navy-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-10 h-10 rounded-full bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-white flex items-center justify-center transition-colors flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
