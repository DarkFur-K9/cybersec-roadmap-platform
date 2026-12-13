export default function ResourcesPage() {
  const resources = [
    { title: 'PortSwigger Web Security Academy', type: 'Free Lab', url: 'https://portswigger.net/web-security' },
    { title: 'TryHackMe Pre-Security & SOC Paths', type: 'Freemium Lab', url: 'https://tryhackme.com' },
    { title: 'MITRE ATT&CK Framework', type: 'Reference', url: 'https://attack.mitre.org' },
    { title: 'NIST Cybersecurity Framework', type: 'Standard', url: 'https://www.nist.gov/cyberframework' },
  ];
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">Learning Resources Library</h2>
      <div className="space-y-2">
        {resources.map((r) => (
          <a key={r.title} href={r.url} target="_blank" rel="noreferrer" className="block rounded-lg border border-[#263248] bg-[#131A26] p-4 hover:border-[#38BDF8]">
            <div className="text-sm font-semibold text-[#F1F5F9]">{r.title}</div>
            <div className="text-xs text-[#38BDF8]">{r.type} · {r.url}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
