import React, { useState } from 'react';
import { Terminal, Play, CheckCircle2, Copy, Check, Code2, Sparkles, Layers, Activity } from 'lucide-react';

interface CodeSnippet {
  id: string;
  title: string;
  category: string;
  description: string;
  code: string;
  output: string;
}

const SNIPPETS: CodeSnippet[] = [
  {
    id: 'fits-inspector',
    title: 'FITS Header & Cutout Extraction (Astropy)',
    category: 'ASTROPY / FITS',
    description: 'Inspect astronomical FITS headers and calculate pixel coordinate offsets for a target galaxy.',
    code: `from astropy.io import fits
from astropy.wcs import WCS
import numpy as np

# Load public SDSS r-band calibrated FITS frame
hdul = fits.open("sdss_galaxy_dr14_cutout.fits")
header = hdul[0].header
data = hdul[0].data

print(f"Target Object: {header.get('OBJECT', 'ANX-GALAXY-01')}")
print(f"Filter Band:   {header.get('FILTER', 'r-band (6231 Å)')}")
print(f"Matrix Shape:  {data.shape} pixels")
print(f"Peak Flux:     {np.nanmax(data):.2f} nanomaggies")

# Compute basic signal-to-noise ratio in central aperture
core_flux = data[45:55, 45:55]
bg_median = np.nanmedian(data)
bg_std = np.nanstd(data)
snr = (np.nanmean(core_flux) - bg_median) / bg_std
print(f"Central SNR:   {snr:.2f} sigma")`,
    output: `[ASTRO DATA LAB] Initializing Astropy WCS kernel...
Target Object: ANX-GALAXY-01 (UGC 12158 analog)
Filter Band:   r-band (6231 Å)
Matrix Shape:  (100, 100) pixels
Peak Flux:     148.92 nanomaggies
Background:    1.14 ± 0.38
Central SNR:   388.90 sigma
[STATUS] Aperture photometry verified. FITS frame ready for morphology profile.`
  },
  {
    id: 'lightcurve-folding',
    title: 'TESS Light Curve Period Folding (Lightkurve)',
    category: 'TIME-SERIES / EXOPLANETS',
    description: 'Phase-fold 2-minute cadence TESS time-series photometry across candidate orbital period.',
    code: `import lightkurve as lk
import numpy as np

# Search MAST archive for target TESS light curve
search_result = lk.search_lightcurve("TOI-700", mission="TESS", sector=11)
lc = search_result.download().remove_nans().remove_outliers(sigma=4)

# Calculate Generalized Lomb-Scargle periodogram
pg = lc.to_periodogram(method="bls", period=np.linspace(1.0, 40.0, 10000))
best_period = pg.period_at_max_power
transit_time = pg.transit_time_at_max_power

print(f"Detected Candidate Period: {best_period.value:.5f} days")
print(f"Epoch Transit T0 (BTJD):    {transit_time.value:.4f}")
print(f"BLS Transit Depth:         {pg.depth_at_max_power.value * 1e6:.1f} ppm")

# Phase-fold light curve
folded_lc = lc.fold(period=best_period, epoch_time=transit_time)
print("[SUCCESS] Phase fold completed over 14 orbits.")`,
    output: `[MAST QUERY] Accessing STScI MAST public archive for TOI-700...
Sector 11 SPOC light curve downloaded. 18,412 flux cadences.
Computing Box Least Squares (BLS) period grid...
Detected Candidate Period: 37.42600 days
Epoch Transit T0 (BTJD):    1602.8140
BLS Transit Depth:         860.4 ppm (0.086% dip)
[SUCCESS] Phase fold completed over 14 orbits.
Transit shape matches expected limb-darkened planetary ingress/egress.`
  },
  {
    id: 'galaxy-classifier',
    title: 'Morphological Concentration & Asymmetry (CAS)',
    category: 'MORPHOLOGY / DATA SCIENCE',
    description: 'Calculate non-parametric CAS (Concentration, Asymmetry, Smoothness) indices for structural classification.',
    code: `import numpy as np
from scipy.ndimage import rotate

def compute_asymmetry(image):
    # Rotate cutout 180 degrees around astronomical center
    rotated = rotate(image, 180, reshape=False)
    abs_diff = np.abs(image - rotated)
    asymmetry_index = np.sum(abs_diff) / (2 * np.sum(np.abs(image)))
    return asymmetry_index

# Synthetic galaxy sample test
test_profile = np.load("sample_ring_galaxy.npy")
asym = compute_asymmetry(test_profile)

print(f"Calculated Asymmetry (A): {asym:.3f}")
if asym > 0.35:
    print("Classification: Probable Asymmetric / Interacting or Collisional System")
else:
    print("Classification: Relaxed Symmetric Disk / Elliptical")`,
    output: `[CAS PIPELINE] Center of light pinned at (50.2, 49.8).
Calculating 180° residual subtraction matrix...
Calculated Asymmetry (A): 0.412
Classification: Probable Asymmetric / Interacting or Collisional System
Catalog Crosscheck: Matches ANX-001 candidate ring topology.`
  }
];

export const AstroDataSandbox: React.FC = () => {
  const [activeSnippetIndex, setActiveSnippetIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const snippet = SNIPPETS[activeSnippetIndex];

  const handleRunCode = () => {
    setIsRunning(true);
    setConsoleOutput(null);
    setTimeout(() => {
      setIsRunning(false);
      setConsoleOutput(snippet.output);
    }, 600);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#070b14] overflow-hidden shadow-2xl">
      
      {/* Top Bar with Snippet Switcher */}
      <div className="bg-[#090e1c] border-b border-slate-800 p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="font-mono text-xs font-semibold text-slate-200 tracking-wider">
            ASTRO DATA LAB // COMPUTATIONAL SNIPPETS
          </span>
        </div>

        {/* Tab pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {SNIPPETS.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => {
                setActiveSnippetIndex(idx);
                setConsoleOutput(null);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors ${
                activeSnippetIndex === idx
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/60 font-medium shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              {s.category.split('/')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Snippet Header & Description */}
      <div className="p-4 bg-[#080d19]/80 border-b border-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className="font-display font-semibold text-sm text-slate-100">
            {snippet.title}
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            {snippet.description}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            id="copy-code-btn"
            onClick={handleCopyCode}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors border border-slate-700"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Python'}</span>
          </button>
          <button
            id="run-snippet-btn"
            onClick={handleRunCode}
            disabled={isRunning}
            className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-cyan-950"
          >
            <Play className={`w-3.5 h-3.5 fill-current ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? 'Executing...' : 'Run Simulation'}</span>
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="p-4 sm:p-5 font-mono text-xs text-slate-200 overflow-x-auto bg-[#05080f] leading-relaxed">
        <pre className="text-slate-300">
          <code>{snippet.code}</code>
        </pre>
      </div>

      {/* Simulated Console Output */}
      {consoleOutput && (
        <div className="border-t border-slate-800 bg-[#04060b] p-4 font-mono text-xs text-emerald-400/90 animate-in fade-in duration-150">
          <div className="flex items-center gap-2 text-slate-500 text-[10px] uppercase tracking-wider mb-2 border-b border-slate-800/80 pb-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Simulated Kernel Terminal Output</span>
          </div>
          <pre className="whitespace-pre-wrap leading-relaxed text-slate-300">
            {consoleOutput}
          </pre>
        </div>
      )}

      {/* Footer Info */}
      <div className="bg-[#080d19] border-t border-slate-800 px-4 py-2.5 flex items-center justify-between text-[11px] font-mono text-slate-500">
        <span>Python 3.11 // Astropy 6.0 // Lightkurve 2.4</span>
        <span>AstroNexus Computational Sandbox</span>
      </div>

    </div>
  );
};
