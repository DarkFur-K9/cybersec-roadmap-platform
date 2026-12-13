import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'CyberSec Knowledge & Research Platform',
  description: 'AI-Powered Cybersecurity Knowledge Graph, Roadmap & Research Ecosystem',
};

const NAV_ITEMS = [
  { href: '/', label: 'A. Command Centre' },
  { href: '/mind-map', label: 'B. Mind Map' },
  { href: '/roadmap', label: 'C. Learning Roadmap' },
  { href: '/topics/linux-windows-internals', label: 'D. Topic Explorer' },
  { href: '/ai-research', label: 'E. AI Research Centre' },
  { href: '/ai-cyber', label: 'F. AI + Cybersecurity' },
  { href: '/tools', label: 'G. Tools Laboratory' },
  { href: '/certifications', label: 'H. Certification Centre' },
  { href: '/resources', label: 'I. Resources Library' },
  { href: '/projects', label: 'J. Project Studio' },
  { href: '/career', label: 'K. Career & Earning' },
  { href: '/defence', label: 'L. Defence & DRDO' },
  { href: '/mastery', label: 'M. Mastery Tracker' },
  { href: '/assistant', label: 'N. AI Assistant' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen bg-[#0B0F17] text-[#F1F5F9]">
        <aside className="w-64 shrink-0 border-r border-[#263248] bg-[#131A26] p-4 hidden md:flex flex-col">
          <div className="mb-6">
            <h1 className="text-sm font-bold tracking-wider text-[#38BDF8] uppercase">
              CyberSec OS
            </h1>
            <p className="text-xs text-[#94A3B8]">Research & Learning Platform</p>
          </div>
          <nav className="space-y-1 flex-1 overflow-y-auto">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-md px-3 py-2 text-xs font-medium text-[#94A3B8] hover:bg-[#1B2434] hover:text-[#F1F5F9] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </body>
    </html>
  );
}
