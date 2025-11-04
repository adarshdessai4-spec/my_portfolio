import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, ChevronRight, Loader2, Rocket, ShieldCheck, Zap } from 'lucide-react';
import { SOLUTION_PATTERNS } from './portfolio-data';

type ScaleLevel = 'prototype' | 'team' | 'enterprise';
type ComplianceLevel = 'standard' | 'regulated' | 'highlyRegulated';

interface EstimateResult {
  summary: string;
  timelineWeeks: number;
  stack: string[];
  differentiators: string[];
}

const scaleMultiplier: Record<ScaleLevel, number> = {
  prototype: 0.6,
  team: 1,
  enterprise: 1.6,
};

const complianceAdditive: Record<ComplianceLevel, number> = {
  standard: 0,
  regulated: 2,
  highlyRegulated: 4,
};

const scaleLabels: Record<ScaleLevel, string> = {
  prototype: 'Prototype (internal pilot)',
  team: 'Business unit rollout',
  enterprise: 'Enterprise-wide launch',
};

const complianceLabels: Record<ComplianceLevel, string> = {
  standard: 'General',
  regulated: 'Lightly regulated (SOC2/ISO)',
  highlyRegulated: 'Highly regulated (HIPAA/PCI)',
};

function buildResult(patternId: string, scale: ScaleLevel, compliance: ComplianceLevel): EstimateResult {
  const pattern = SOLUTION_PATTERNS.find((entry) => entry.id === patternId) ?? SOLUTION_PATTERNS[0];
  const rawWeeks = Math.round(pattern.baseWeeks * scaleMultiplier[scale] + complianceAdditive[compliance]);
  return {
    summary: `${pattern.title} tailored for ${scaleLabels[scale].toLowerCase()} with ${complianceLabels[
      compliance
    ].toLowerCase()} controls.`,
    timelineWeeks: Math.max(rawWeeks, pattern.baseWeeks),
    stack: [...pattern.stack],
    differentiators: [...pattern.differentiators],
  };
}

export default function SolutionEstimator() {
  const [selectedPattern, setSelectedPattern] = useState<string>(SOLUTION_PATTERNS[0]?.id ?? 'rag');
  const [scale, setScale] = useState<ScaleLevel>('team');
  const [compliance, setCompliance] = useState<ComplianceLevel>('regulated');
  const [isEstimating, setIsEstimating] = useState(false);
  const [result, setResult] = useState<EstimateResult | null>(null);

  const currentPattern = useMemo(
    () => SOLUTION_PATTERNS.find((entry) => entry.id === selectedPattern),
    [selectedPattern],
  );

  const handleEstimate: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    if (isEstimating) return;
    setIsEstimating(true);

    window.setTimeout(() => {
      setResult(buildResult(selectedPattern, scale, compliance));
      setIsEstimating(false);
    }, 520);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 shadow-2xl shadow-slate-900/60 backdrop-blur">
      <div className="border-b border-white/10 bg-gradient-to-r from-sky-500/20 to-orange-500/10 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-sky-500/15 p-2">
            <Calculator className="h-5 w-5 text-sky-300" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">AI Solution Estimator</h3>
            <p className="text-sm text-slate-300">
              Describe your rollout and get a blueprint-grade estimate with stack, timeline, and differentiators.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <form onSubmit={handleEstimate} className="flex flex-col gap-5">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Use case</p>
            <div className="grid gap-3">
              {SOLUTION_PATTERNS.map((pattern) => (
                <label
                  key={pattern.id}
                  className={`cursor-pointer rounded-2xl border px-4 py-3 text-sm transition ${
                    selectedPattern === pattern.id
                      ? 'border-sky-500/40 bg-sky-500/10 text-white'
                      : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-sky-500/30 hover:bg-sky-500/10 hover:text-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="pattern"
                    value={pattern.id}
                    checked={selectedPattern === pattern.id}
                    onChange={() => setSelectedPattern(String(pattern.id))}
                    className="hidden"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold">{pattern.title}</span>
                    <span className="text-xs text-slate-300">{pattern.prompt}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Launch scale</p>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(scaleMultiplier) as ScaleLevel[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setScale(option)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      scale === option
                        ? 'bg-gradient-to-r from-sky-500 to-orange-500 text-white'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {scaleLabels[option]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Compliance posture</p>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(complianceAdditive) as ComplianceLevel[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setCompliance(option)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      compliance === option
                        ? 'bg-gradient-to-r from-sky-500 to-orange-500 text-white'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {complianceLabels[option]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isEstimating}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-orange-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-900/30 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isEstimating ? <Loader2 className="h-4 w-4 animate-spin" /> : <ChevronRight className="h-4 w-4" />}
            Generate estimate
          </motion.button>
        </form>

        <div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <Rocket className="h-5 w-5 text-sky-400" />
            {currentPattern?.prompt ?? 'Blueprint guidance crafted from enterprise engagements.'}
          </div>

          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                key={result.summary}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-4 text-sm text-slate-200">
                  <p className="font-semibold text-white">{result.summary}</p>
                  <p className="mt-2 flex items-center gap-2 text-xs uppercase tracking-wide text-slate-300">
                    <Zap className="h-4 w-4 text-orange-400" />
                    Estimated timeline: {result.timelineWeeks} weeks
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Suggested stack</p>
                  <ul className="mt-2 space-y-1 text-sm text-slate-200">
                    {result.stack.map((item) => (
                      <li key={item} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Differentiators</p>
                  <ul className="mt-2 space-y-1 text-sm text-slate-300">
                    {result.differentiators.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 text-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-dashed border-white/20 bg-white/[0.02] p-4 text-sm text-slate-400"
              >
                Choose a scenario, scale, and compliance posture to receive an architecture viewpoint with timeline and
                stack recommendations.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
