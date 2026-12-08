
import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface ClutchAssessmentProps {
  onBack?: () => void;
}

const ClutchAssessment: React.FC<ClutchAssessmentProps> = ({ onBack }) => {
  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-paper">

      {/* Exit bar */}
      {onBack && (
        <div className="shrink-0 flex items-center justify-end px-4 py-2 border-b border-line-strong bg-white/90 backdrop-blur-xs">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-[40px] bg-white border border-line-strong text-ink text-xs font-semibold uppercase tracking-caption transition-all hover:bg-ink hover:text-white group"
          >
            <ArrowLeft size={14} strokeWidth={2} className="group-hover:-translate-x-1 transition-transform" /> Exit Report
          </button>
        </div>
      )}

      {/* Report */}
      <iframe
        src="/reports/clutch-factor-report.html"
        title="Clutch Factor Report"
        className="w-full flex-1 border-0"
      />
    </div>
  );
};

export default ClutchAssessment;
