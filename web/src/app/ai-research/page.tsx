export default function AiResearchPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">AI Research Centre</h2>
      <p className="text-sm text-[#94A3B8]">
        Trigger structured, cited AI research on emerging cybersecurity topics and ingest validated findings into the knowledge graph.
      </p>
      <div className="rounded-lg border border-[#263248] bg-[#131A26] p-5 text-sm text-[#94A3B8]">
        Configure <code className="text-[#38BDF8]">OPENAI_API_KEY</code> in <code className="text-[#38BDF8]">web/.env.local</code> to enable live structured research queries.
      </div>
    </div>
  );
}
