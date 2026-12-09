import React, { useMemo, useState } from 'react';
import { Activity, AlertTriangle, ShieldCheck } from 'lucide-react';

interface Props {
  title: string;
  description: string;
}

export const PowSimulator: React.FC<Props> = ({ title, description }) => {
  const [blockIntervalSec, setBlockIntervalSec] = useState<number>(600);
  const [propagationDelaySec, setPropagationDelaySec] = useState<number>(12);
  const [attackerHashrate, setAttackerHashrate] = useState<number>(28);
  const [gamma, setGamma] = useState<number>(0.5);

  const metrics = useMemo(() => {
    const lambda = 1 / blockIntervalSec;
    const staleRate = (1 - Math.exp(-lambda * propagationDelaySec)) * 100;

    const selfishThreshold = ((1 - gamma) / (3 - 2 * gamma)) * 100;
    const alpha = attackerHashrate / 100;
    const isSelfishProfitable = attackerHashrate > selfishThreshold;

    let selfishRevenuePct = attackerHashrate;
    if (alpha < 0.5 && alpha > 0) {
      const num =
        alpha * (1 - alpha) * (1 - alpha) * (4 * alpha + gamma * (1 - 2 * alpha)) -
        Math.pow(alpha, 3);
      const den = 1 - alpha * (1 + (2 - alpha) * alpha);
      if (den > 0) {
        selfishRevenuePct = Math.max(attackerHashrate, (num / den) * 100);
      }
    }

    const throughputTps = Math.min(250, (1000 / blockIntervalSec) * 4.2);

    return {
      staleRate: staleRate.toFixed(2),
      selfishThreshold: selfishThreshold.toFixed(1),
      isSelfishProfitable,
      selfishRevenuePct: selfishRevenuePct.toFixed(2),
      throughputTps: throughputTps.toFixed(1),
    };
  }, [blockIntervalSec, propagationDelaySec, attackerHashrate, gamma]);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Activity className="h-5 w-5 text-emerald-400" />
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-300 border border-emerald-500/20">
          PoW Trade-Off Model
        </span>
      </div>
      <p className="mb-6 text-sm text-slate-400">{description}</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <div className="mb-1 flex justify-between text-xs font-mono">
            <span className="text-slate-300">Block Interval (T)</span>
            <span className="text-emerald-400">{blockIntervalSec}s</span>
          </div>
          <input
            type="range"
            min={15}
            max={600}
            step={15}
            value={blockIntervalSec}
            onChange={(e) => setBlockIntervalSec(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-mono">
            <span className="text-slate-300">Propagation Delay (Δ)</span>
            <span className="text-emerald-400">{propagationDelaySec}s</span>
          </div>
          <input
            type="range"
            min={1}
            max={60}
            step={1}
            value={propagationDelaySec}
            onChange={(e) => setPropagationDelaySec(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-mono">
            <span className="text-slate-300">Attacker Hashrate (α)</span>
            <span className="text-emerald-400">{attackerHashrate}%</span>
          </div>
          <input
            type="range"
            min={5}
            max={49}
            step={1}
            value={attackerHashrate}
            onChange={(e) => setAttackerHashrate(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-mono">
            <span className="text-slate-300">Rushing Factor (γ)</span>
            <span className="text-emerald-400">{gamma.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={gamma}
            onChange={(e) => setGamma(Number(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
          <div className="text-xs text-slate-400">Fork / Stale Rate</div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-100">{metrics.staleRate}%</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
          <div className="text-xs text-slate-400">Attack Threshold</div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-100">
            {metrics.selfishThreshold}%
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
          <div className="text-xs text-slate-400">Attacker Share</div>
          <div
            className={`mt-1 font-mono text-lg font-bold ${
              metrics.isSelfishProfitable ? 'text-rose-400' : 'text-emerald-400'
            }`}
          >
            {metrics.selfishRevenuePct}%
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
          <div className="text-xs text-slate-400">Est. Throughput</div>
          <div className="mt-1 font-mono text-lg font-bold text-sky-400">
            {metrics.throughputTps} tx/s
          </div>
        </div>
      </div>

      <div
        className={`mt-4 flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs ${
          metrics.isSelfishProfitable
            ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
            : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
        }`}
      >
        {metrics.isSelfishProfitable ? (
          <>
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>
              <strong>Vulnerable Configuration:</strong> Attacker exceeds the {metrics.selfishThreshold}%
              threshold and earns {metrics.selfishRevenuePct}% block share (&gt; {attackerHashrate}% honest share).
            </span>
          </>
        ) : (
          <>
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>
              <strong>Incentive-Compatible:</strong> Honest mining remains strictly more profitable than
              selfish withholding under current parameters.
            </span>
          </>
        )}
      </div>
    </div>
  );
};
