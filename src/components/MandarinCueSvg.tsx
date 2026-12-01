import React from 'react';

interface MandarinCueSvgProps {
  caption: string;
}

export const MandarinCueSvg: React.FC<MandarinCueSvgProps> = ({ caption }) => {
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 print-card">
      <svg
        viewBox="0 0 920 210"
        className="w-full h-auto"
        role="img"
        aria-label="MandarinCue flow: 8 Dynamic Scenarios to Hanzi, Pinyin, Audio and Scene Challenges to Local Progress, Streaks and WhatsApp Share Link"
      >
        <rect x="0" y="0" width="920" height="210" rx="12" fill="#F8FAFC" />

        {/* Step 1: 8 Dynamic Scenarios */}
        <rect x="20" y="24" width="256" height="162" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="20" y="24" width="256" height="34" rx="10" fill="#1E40AF" />
        <rect x="20" y="44" width="256" height="14" fill="#1E40AF" />
        <text x="36" y="46" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          1 · 8 Dynamic Scenarios
        </text>
        <text x="36" y="82" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Travel · Food · Friends · Fun
        </text>
        <text x="36" y="106" fill="#475569" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
          Shopping · Work · Doctor · Transit
        </text>
        <line x1="36" y1="126" x2="260" y2="126" stroke="#E2E8F0" strokeWidth="1" />
        <text x="36" y="150" fill="#1E40AF" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
          24 Lessons · 96 Phrases
        </text>
        <text x="36" y="170" fill="#64748B" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
          Pick by situation or Random Scene
        </text>

        {/* Connector 1 -> 2 */}
        <line x1="282" y1="105" x2="322" y2="105" stroke="#1E40AF" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="322,99 334,105 322,111" fill="#1E40AF" />

        {/* Step 2: Multimodal Practice */}
        <rect x="338" y="24" width="268" height="162" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="338" y="24" width="268" height="34" rx="10" fill="#D97706" />
        <rect x="338" y="44" width="268" height="14" fill="#D97706" />
        <text x="354" y="46" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          2 · Hanzi + Pinyin + Audio
        </text>
        <text x="354" y="86" fill="#0F172A" fontSize="18" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          汉字 + Pīnyīn
        </text>
        <text x="354" y="110" fill="#B45309" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Tone Marks · Cultural Usage Notes
        </text>
        <line x1="354" y1="126" x2="590" y2="126" stroke="#E2E8F0" strokeWidth="1" />
        <text x="354" y="150" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          zh-CN Speech + YouTube Search
        </text>
        <text x="354" y="170" fill="#059669" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
          + Scene Challenges (+25 pts)
        </text>

        {/* Connector 2 -> 3 */}
        <line x1="612" y1="105" x2="652" y2="105" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="652,99 664,105 652,111" fill="#059669" />

        {/* Step 3: Local Progress & Share */}
        <rect x="668" y="24" width="232" height="162" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="668" y="24" width="232" height="34" rx="10" fill="#059669" />
        <rect x="668" y="44" width="232" height="14" fill="#059669" />
        <text x="684" y="46" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          3 · Local Progress &amp; Share
        </text>
        <text x="684" y="82" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          localStorage + Streaks
        </text>
        <text x="684" y="106" fill="#475569" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">
          JSON Export / Import + Print
        </text>
        <line x1="684" y1="126" x2="884" y2="126" stroke="#E2E8F0" strokeWidth="1" />
        <text x="684" y="150" fill="#059669" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
          #m=... Zero-Backend URL
        </text>
        <text x="684" y="170" fill="#64748B" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
          WhatsApp &amp; Direct Link Sync
        </text>
      </svg>
      <figcaption className="mt-2.5 text-xs text-slate-500 text-center">
        {caption}
      </figcaption>
    </figure>
  );
};
