import { useMemo, useState } from 'react';
import { RotateCcw, Layers, ArrowUpRight } from 'lucide-react';
import { GROWTH_STATIONS, type GrowthStation } from '../data/proposalData';
import { computeNodePositions, filterStationsByCluster } from '../utils/growthMap';

type ClusterFilter = 'all' | 'brand' | 'traffic' | 'conversion';

const CLUSTER_TABS: { id: ClusterFilter; label: string }[] = [
  { id: 'all', label: 'All Stations' },
  { id: 'brand', label: 'Brand & Content' },
  { id: 'traffic', label: 'Traffic & Search' },
  { id: 'conversion', label: 'Conversion & Retention' },
];

export function GrowthSystem2D() {
  const [activeCluster, setActiveCluster] = useState<ClusterFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(GROWTH_STATIONS[0].id);
  const [spread, setSpread] = useState<number>(1.0);

  const visibleStations = useMemo(
    () => filterStationsByCluster(GROWTH_STATIONS, activeCluster),
    [activeCluster],
  );

  const nodeCoords = useMemo(
    () => computeNodePositions(GROWTH_STATIONS, spread, 300, 240),
    [spread],
  );

  const coordMap = useMemo(() => {
    const map = new Map<string, { x: number; y: number }>();
    for (const c of nodeCoords) map.set(c.id, { x: c.x, y: c.y });
    return map;
  }, [nodeCoords]);

  const activeStation: GrowthStation =
    GROWTH_STATIONS.find((s) => s.id === selectedId) ?? GROWTH_STATIONS[0];

  const handleClusterChange = (cluster: ClusterFilter) => {
    setActiveCluster(cluster);
    const matching = filterStationsByCluster(GROWTH_STATIONS, cluster);
    if (matching.length > 0 && !matching.some((s) => s.id === selectedId)) {
      setSelectedId(matching[0].id);
    }
  };

  const handleReset = () => {
    setActiveCluster('all');
    setSpread(1.0);
    setSelectedId(GROWTH_STATIONS[0].id);
  };

  return (
    <div
      data-testid="growth-system-2d"
      className="border-2 border-[#09090B] bg-white brutal-shadow-black"
    >
      {/* Top Interactive Controls Bar */}
      <div className="flex flex-col gap-4 border-b-2 border-[#09090B] bg-[#F4F4F6] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Service cluster filter">
          {CLUSTER_TABS.map((tab) => {
            const isActive = activeCluster === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleClusterChange(tab.id)}
                className={`min-h-[44px] border-2 px-3.5 py-2 font-mono-tabular text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#09090B] bg-[#EA580C] text-white'
                    : 'border-[#09090B] bg-white text-[#09090B] hover:bg-zinc-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-start sm:gap-4">
          <label className="flex items-center gap-2.5 sm:gap-3 font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#09090B]">
            <Layers className="h-4 w-4 shrink-0 text-[#C2410C]" />
            <span>Layer Spread</span>
            <input
              type="range"
              min={0.7}
              max={1.28}
              step={0.02}
              value={spread}
              onChange={(e) => setSpread(Number(e.target.value))}
              aria-label="Layer Spread"
              className="h-2 w-24 sm:w-28 accent-[#EA580C] cursor-pointer"
            />
            <span className="w-10 text-right text-[#C2410C]">{Math.round(spread * 100)}%</span>
          </label>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center gap-1.5 border-2 border-[#09090B] bg-white px-3.5 py-2 font-mono-tabular text-xs font-bold uppercase tracking-wider text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-white whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset View</span>
          </button>
        </div>
      </div>

      {/* Main Split: 2D SVG Blueprint + Live Inspector Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left/Top: Blueprint Canvas */}
        <div className="relative flex flex-col justify-between bg-[#09090B] p-4 sm:p-6 text-white lg:col-span-7 border-b-2 lg:border-b-0 lg:border-r-2 border-[#09090B]">
          <div className="flex items-center justify-between gap-2 pb-2">
            <span className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#F97316]">
              Interactive Growth System · 8 Stations
            </span>
            <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-400">
              Select node to inspect
            </span>
          </div>

          <div className="w-full overflow-hidden">
            <svg
              viewBox="0 0 600 480"
              className="h-auto w-full select-none"
              role="img"
              aria-label="One 10 Cafe 8 station digital growth architecture diagram"
            >
              <defs>
                <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#EA580C" stopOpacity="0.34" />
                  <stop offset="65%" stopColor="#EA580C" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
                </radialGradient>
                <marker
                  id="arrowActive"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#F97316" />
                </marker>
              </defs>

              {/* Radial Glow & Technical Rings */}
              <circle cx="300" cy="240" r="215" fill="url(#coreGlow)" />
              <circle
                cx="300"
                cy="240"
                r={155 * spread}
                fill="none"
                stroke="#27272A"
                strokeWidth="1.5"
                strokeDasharray="4 6"
              />
              <circle cx="300" cy="240" r="78" fill="none" stroke="#3F3F46" strokeWidth="1" />

              {/* Conduits */}
              {GROWTH_STATIONS.map((station) => {
                const pos = coordMap.get(station.id) ?? { x: 300, y: 240 };
                const inFilter = visibleStations.some((s) => s.id === station.id);
                const isSelected = station.id === activeStation.id;
                return (
                  <line
                    key={`line-${station.id}`}
                    x1="300"
                    y1="240"
                    x2={pos.x}
                    y2={pos.y}
                    stroke={isSelected ? '#F97316' : inFilter ? '#71717A' : '#27272A'}
                    strokeWidth={isSelected ? 3 : 1.5}
                    strokeOpacity={inFilter ? 1 : 0.35}
                    markerEnd={isSelected ? 'url(#arrowActive)' : undefined}
                  />
                );
              })}

              {/* Central Core */}
              <g>
                <rect
                  x="236"
                  y="204"
                  width="128"
                  height="72"
                  fill="#141418"
                  stroke="#EA580C"
                  strokeWidth="2.5"
                />
                <text
                  x="300"
                  y="232"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Barlow Condensed, sans-serif"
                  letterSpacing="1.4"
                >
                  ONE 10 CAFE
                </text>
                <text
                  x="300"
                  y="252"
                  textAnchor="middle"
                  fill="#F97316"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  GROWTH CORE
                </text>
              </g>

              {/* 8 Selectable Service Stations */}
              {GROWTH_STATIONS.map((station) => {
                const pos = coordMap.get(station.id) ?? { x: 300, y: 240 };
                const inFilter = visibleStations.some((s) => s.id === station.id);
                const isSelected = station.id === activeStation.id;
                return (
                  <g
                    key={station.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => setSelectedId(station.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(station.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Inspect ${station.title}`}
                    className="cursor-pointer focus:outline-none"
                    style={{ opacity: inFilter ? 1 : 0.32 }}
                  >
                    <rect
                      x="-54"
                      y="-21"
                      width="108"
                      height="42"
                      fill={isSelected ? '#EA580C' : '#141418'}
                      stroke={isSelected ? '#FFFFFF' : '#71717A'}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11.5"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {station.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile & Keyboard Friendly 44x44px Station Pills */}
          <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {GROWTH_STATIONS.map((station) => {
              const isSelected = station.id === activeStation.id;
              const inFilter = visibleStations.some((s) => s.id === station.id);
              return (
                <button
                  key={`pill-${station.id}`}
                  type="button"
                  onClick={() => setSelectedId(station.id)}
                  aria-label={`Select station ${station.index} ${station.title}`}
                  className={`min-h-[44px] min-w-[44px] border-2 px-1 py-1 font-mono-tabular text-xs font-bold transition-colors ${
                    isSelected
                      ? 'border-white bg-[#EA580C] text-white'
                      : inFilter
                        ? 'border-zinc-700 bg-[#141418] text-zinc-200 hover:border-[#F97316]'
                        : 'border-zinc-800 bg-[#141418] text-zinc-600'
                  }`}
                >
                  {station.index}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right/Bottom: Live Inspector Drawer */}
        <div
          data-testid="station-inspector"
          className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between gap-2 border-b-2 border-[#09090B] pb-4">
              <span className="font-mono-tabular text-xs font-bold uppercase tracking-[0.18em] text-[#C2410C]">
                Station {activeStation.index} · {activeStation.clusterLabel}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#09090B]" />
            </div>

            <h3 className="mt-5 font-display text-3xl font-extrabold uppercase leading-none text-[#09090B]">
              {activeStation.title}
            </h3>

            <div className="mt-6 space-y-5">
              <div className="leak-surface p-4">
                <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-[#991B1B]">
                  Problem Solved
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#7F1D1D]">
                  {activeStation.problemSolved}
                </p>
              </div>

              <div className="border-2 border-[#09090B] bg-[#F4F4F6] p-4">
                <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-[#09090B]">
                  Monthly Execution
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-800">
                  {activeStation.monthlyExecution}
                </p>
              </div>

              <div className="border-2 border-[#09090B] bg-[#141418] p-4 text-white">
                <p className="font-mono-tabular text-[11px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
                  Commercial Outcome
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-100">
                  {activeStation.commercialOutcome}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 border-t border-zinc-200 pt-4 font-mono-tabular text-[11px] uppercase tracking-wider text-zinc-500">
            Integrated within One 10 Cafe growth loop · Karachi, Pakistan
          </p>
        </div>
      </div>
    </div>
  );
}
