import React from 'react';

interface AdSenseSlotProps {
  slotName: string;
  label: string;
  minHeightClass?: string;
}

export const AdSenseSlot: React.FC<AdSenseSlotProps> = ({
  slotName,
  label,
  minHeightClass = 'min-h-[120px]',
}) => {
  return (
    <aside
      aria-label={label}
      className={`adsense-slot no-print mx-auto max-w-6xl px-4 sm:px-6 my-8`}
    >
      {/* Google AdSense Reserved Container (ca-pub-4319665628083464) — fixed min-height prevents CLS */}
      <div
        data-adsense-client="ca-pub-4319665628083464"
        data-adsense-slot={slotName}
        className={`flex w-full ${minHeightClass} flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white/70 px-4 py-3 text-center`}
      >
        <span className="text-[11px] font-medium text-slate-400">
          {label} · ca-pub-4319665628083464
        </span>
      </div>
    </aside>
  );
};
