'use client';

import { useState } from 'react';

export default function AssistantPage() {
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState<{ role: string; text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    const userMsg = message;
    setMessage('');
    setHistory((h) => [...h, { role: 'user', text: userMsg }]);
    setLoading(true);

    const res = await fetch('/api/ai/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMsg }),
    });
    const data = await res.json();
    setHistory((h) => [...h, { role: 'assistant', text: data.reply }]);
    setLoading(false);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <header>
        <h2 className="text-2xl font-semibold">AI Learning Assistant</h2>
        <p className="text-sm text-[#94A3B8]">
          Graph-aware cybersecurity tutor connected to the Knowledge Universe.
        </p>
      </header>

      <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4 min-h-[300px] space-y-3">
        {history.length === 0 && (
          <p className="text-xs text-[#94A3B8]">Ask about any topic (e.g., &quot;Explain Zero Trust&quot;, &quot;How does Kerberos work?&quot;, &quot;Wireshark&quot;).</p>
        )}
        {history.map((m, i) => (
          <div key={i} className={`rounded p-3 text-xs whitespace-pre-wrap ${m.role === 'user' ? 'bg-[#1B2434] text-[#38BDF8]' : 'bg-[#0B0F17] text-[#F1F5F9]'}`}>
            <strong>{m.role === 'user' ? 'You' : 'Tutor'}:</strong> {m.text}
          </div>
        ))}
      </div>

      <form onSubmit={send} className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask the graph-aware cybersecurity tutor..."
          className="flex-1 rounded-md border border-[#263248] bg-[#131A26] px-4 py-2 text-sm text-[#F1F5F9]"
        />
        <button type="submit" disabled={loading} className="rounded-md bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#0B0F17]">
          {loading ? '...' : 'Send'}
        </button>
      </form>
    </div>
  );
}
