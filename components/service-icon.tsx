import type { ReactNode } from 'react';

const icons: Record<string, ReactNode> = {
  "ai-emerging-technology": <><path d="M12 3a3 3 0 013 3c1.5 0 2.5 1.2 2.5 2.6 0 .7-.3 1.3-.7 1.8.6.5 1 1.3 1 2.2 0 1.5-1.1 2.7-2.5 2.9V17a3 3 0 01-3 3 3 3 0 01-3-3v-1.5C7.6 15.3 6.5 14.1 6.5 12.6c0-.9.4-1.7 1-2.2-.4-.5-.7-1.1-.7-1.8C6.8 7.2 7.8 6 9.3 6a3 3 0 012.7-3z"></path><path d="M12 6v12"></path></>,
  "privacy-data-governance": <><path d="M12 3l7.5 3v6c0 5-3.2 8-7.5 9-4.3-1-7.5-4-7.5-9V6z"></path><path d="M8.8 12.3l2.1 2.1L15.4 10"></path></>,
  "technology-contracts": <><path d="M7 3h7l4 4v14H7z"></path><path d="M14 3v4h4"></path><path d="M9.5 12h6M9.5 15h6M9.5 18h3"></path></>,
  "cybersecurity-data-risk": <><rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V7a4 4 0 018 0v4"></path></>,
  "public-sector-technology": <><path d="M12 3l9 5H3z"></path><path d="M5 10v8M9 10v8M15 10v8M19 10v8"></path><path d="M3 21h18"></path></>,
  "technology-policies-governance": <><rect x="6" y="4" width="12" height="17" rx="1.5"></rect><path d="M9 4V3a1 1 0 011-1h4a1 1 0 011 1v1"></path><path d="M9.5 12.5l1.8 1.8L15 10.5"></path></>,
  "outside-technology-counsel": <><rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"></path><path d="M3 12h18"></path></>,
  "municipal-operations": <><path d="M12 3l8 4-8 4-8-4z"></path><path d="M4 12l8 4 8-4"></path><path d="M4 16l8 4 8-4"></path></>,
};

export default function ServiceIcon({ id, size = 22 }: { id: string; size?: number }) {
  const icon = icons[id];
  if (!icon) return null;
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>;
}
