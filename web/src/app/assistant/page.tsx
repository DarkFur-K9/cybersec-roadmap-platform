export default function AssistantPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">AI Learning Assistant</h2>
      <p className="text-sm text-[#94A3B8]">
        Graph-aware AI tutor that understands your current topic, completed prerequisites, and architecture-first learning philosophy.
      </p>
      <div className="rounded-lg border border-[#263248] bg-[#131A26] p-5 text-sm text-[#94A3B8]">
        Set <code className="text-[#38BDF8]">OPENAI_API_KEY</code> in <code className="text-[#38BDF8]">web/.env.local</code> to activate interactive chat.
      </div>
    </div>
  );
}
