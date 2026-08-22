import React, { useState } from 'react';
import { PageType, ApplicationFormData } from '../types';
import { 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Lock, 
  Send, 
  HelpCircle, 
  FileText,
  AlertCircle,
  Users,
  Compass,
  Code2
} from 'lucide-react';

interface JoinPageProps {
  onNavigate: (page: PageType) => void;
}

export const JoinPage: React.FC<JoinPageProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [appId, setAppId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<ApplicationFormData>({
    firstName: '',
    lastName: '',
    country: '',
    ageRange: '14-16',
    email: '',
    areaOfInterest: 'Galaxies & Morphology (Galaxy Zoo / SDSS)',
    currentExperience: 'High School Student (Grade 9-12)',
    programmingExperience: 'Beginner (Basic Python / Scratch / Learning)',
    astronomyExperience: 'Enthusiast (Read books, stargazing, online lectures)',
    whyJoin: '',
    projectGoal: '',
    guardianConsent: false
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const ageRanges = [
    'Under 14 (Parental Guidance Required)',
    '14-16 (High School)',
    '17-18 (Pre-University / Senior Secondary)',
    '19-22 (Early Undergraduate)',
    '23+ (Supporter / Independent Learner)'
  ];

  const interestOptions = [
    'Galaxies & Morphology (Galaxy Zoo / SDSS)',
    'Exoplanet Transits & Time-Series (TESS / Lightkurve)',
    'Variable Stars & Stellar Photometry (AAVSO)',
    'Astrophysics & Literature Analysis (Paper Lab)',
    'Computational Astronomy & Python Tools (Astropy / FITS)',
    'Radio Astronomy & AGN Jets (Radio Galaxy Zoo)',
    'Transients & Supernovae (ZTF / Pan-STARRS)',
    'General Astronomy & Scientific Writing'
  ];

  const educationLevels = [
    'Middle / Junior High School',
    'High School Student (Grade 9-10)',
    'High School Student (Grade 11-12 / A-Levels / IB)',
    'Early Undergraduate Student (Physics / CS / Math / Astro)',
    'Self-Taught / Gap Year'
  ];

  const programmingLevels = [
    'No programming background (Excited to learn!)',
    'Beginner (Basic Python / variables / loops)',
    'Intermediate (NumPy, Matplotlib, Pandas, Jupyter)',
    'Advanced (Astropy, SciPy, Machine Learning, Git)'
  ];

  const astronomyLevels = [
    'Beginner / Curious Explorer',
    'Enthusiast (Read books, stargazing, online lectures)',
    'Active Citizen Scientist (Completed Zooniverse classifications)',
    'Intermediate / Amateur Astronomer (Telescope owner or coursework)',
    'Advanced / Olympiad Competitor'
  ];

  const validate = () => {
    const err: { [key: string]: string } = {};
    if (!formData.firstName.trim()) err.firstName = 'First name is required';
    if (!formData.country.trim()) err.country = 'Country is required';
    if (!formData.email.trim() || !formData.email.includes('@')) err.email = 'Valid email is required';
    if (!formData.whyJoin.trim() || formData.whyJoin.length < 15) {
      err.whyJoin = 'Please provide at least a brief explanation (minimum 15 characters)';
    }
    if (!formData.guardianConsent) {
      err.guardianConsent = 'You must acknowledge the community guidelines & guardian notice';
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedId = `ANX-${Math.floor(1000 + Math.random() * 9000)}-${new Date().getFullYear()}`;
      setAppId(generatedId);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      {/* Submitted Confirmation State */}
      {submitted ? (
        <div className="p-8 sm:p-12 rounded-3xl bg-[#080e1e] border border-cyan-800/60 shadow-2xl space-y-8 animate-in fade-in zoom-in-95 duration-300">
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-cyan-950/90 border border-cyan-500/50 flex items-center justify-center mx-auto text-cyan-400 shadow-lg shadow-cyan-950">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="inline-block font-mono text-xs font-bold text-cyan-300 bg-cyan-950 px-3 py-1 rounded-full border border-cyan-800/50">
              APPLICATION RECEIVED // ID: {appId}
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
              Welcome to the beginning of your AstroNexus journey.
            </h1>

            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Thank you, <strong className="text-white">{formData.firstName}</strong>. Your interest in <span className="text-cyan-300">{formData.areaOfInterest}</span> has been logged into our student applicant roster.
            </p>
          </div>

          {/* Submission Details Summary Box */}
          <div className="p-6 rounded-2xl bg-[#05080f] border border-slate-800 space-y-4 font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-500">APPLICANT SUMMARY</span>
              <span className="text-cyan-400">{formData.country}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-slate-500 block text-[10px]">AGE BRACKET:</span>
                <span>{formData.ageRange}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">CONTACT EMAIL:</span>
                <span>{formData.email}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">TRACK:</span>
                <span className="text-cyan-300">{formData.areaOfInterest}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">PROGRAMMING:</span>
                <span>{formData.programmingExperience}</span>
              </div>
            </div>
          </div>

          {/* Transparent Next Steps */}
          <div className="p-5 rounded-xl bg-[#091124] border border-slate-800 text-xs space-y-2 text-slate-300 leading-relaxed">
            <div className="font-mono text-cyan-400 font-semibold uppercase flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              <span>What happens next?</span>
            </div>
            <p>
              1. <strong>Cohort Review:</strong> Our student research leads review all applications for alignment with current active and planned project groups.
            </p>
            <p>
              2. <strong>Orientation Dispatch:</strong> You will receive an onboarding digest with Paper Lab reading schedules, beginner Astropy tutorial notebooks, and community session details.
            </p>
            <p className="text-[11px] text-slate-400 italic">
              * Participation in AstroNexus is entirely educational and non-commercial.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('projects')}
              className="px-5 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-display font-bold text-xs flex items-center gap-2 transition-all shadow-md"
            >
              <span>Explore Active Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('paper-lab')}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-colors"
            >
              Read Paper Lab Summaries
            </button>
          </div>

        </div>
      ) : (
        /* Form View */
        <div className="space-y-10">
          
          {/* Header */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/40 text-cyan-300 text-xs font-mono uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>JOIN ASTRO NEXUS NETWORK</span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              YOUR NEXT RESEARCH PROJECT<br />
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                COULD START HERE.
              </span>
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
              Fill out this application to join our student research cohorts, attend collaborative citizen-science sessions, and participate in open astrophysical data projects.
            </p>
          </div>

          {/* Privacy & Minor Disclosure Notice (Prompt Mandate) */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080d1a] border border-cyan-900/50 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-cyan-400 font-mono font-semibold">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>PRIVACY & YOUTH PARTICIPATION POLICY</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Because many members of AstroNexus are pre-university minors, we deliberately avoid collecting unnecessary personal details (such as birth dates, phone numbers, or residential addresses). We collect only what is necessary for research team coordination.
            </p>
            <p className="text-slate-400 text-[11px] italic">
              "AstroNexus is a student-led community. Participation may require parental/guardian involvement depending on age, location and the activity."
            </p>
          </div>

          {/* The Application Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-10 rounded-3xl bg-[#080d19] border border-slate-800 shadow-2xl space-y-8">
            
            {/* 1. Basic Info */}
            <div className="space-y-4">
              <h3 className="font-mono text-xs font-semibold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>1. Personal & Contact Details</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    First Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05080f] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                  />
                  {errors.firstName && <span className="text-rose-400 text-[11px] mt-1 block">{errors.firstName}</span>}
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Last Name / Initial <span className="text-slate-500">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. K."
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05080f] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Country of Residence <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Canada, India, Germany, USA..."
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05080f] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                  />
                  {errors.country && <span className="text-rose-400 text-[11px] mt-1 block">{errors.country}</span>}
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Age Range <span className="text-rose-400">*</span>
                  </label>
                  <select
                    value={formData.ageRange}
                    onChange={(e) => setFormData({ ...formData, ageRange: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05080f] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                  >
                    {ageRanges.map((ar) => (
                      <option key={ar} value={ar}>{ar}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Email Address <span className="text-rose-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="student@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#05080f] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                />
                {errors.email && <span className="text-rose-400 text-[11px] mt-1 block">{errors.email}</span>}
              </div>
            </div>

            {/* 2. Research Focus & Experience */}
            <div className="space-y-4 border-t border-slate-800 pt-6">
              <h3 className="font-mono text-xs font-semibold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Compass className="w-4 h-4" />
                <span>2. Interests & Background</span>
              </h3>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Primary Area of Interest <span className="text-rose-400">*</span>
                </label>
                <select
                  value={formData.areaOfInterest}
                  onChange={(e) => setFormData({ ...formData, areaOfInterest: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#05080f] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                >
                  {interestOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Current Education Level
                  </label>
                  <select
                    value={formData.currentExperience}
                    onChange={(e) => setFormData({ ...formData, currentExperience: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05080f] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                  >
                    {educationLevels.map((lvl) => (
                      <option key={lvl} value={lvl}>{lvl}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Programming Experience (Python/Code)
                  </label>
                  <select
                    value={formData.programmingExperience}
                    onChange={(e) => setFormData({ ...formData, programmingExperience: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#05080f] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                  >
                    {programmingLevels.map((pl) => (
                      <option key={pl} value={pl}>{pl}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Astronomy & Science Experience
                </label>
                <select
                  value={formData.astronomyExperience}
                  onChange={(e) => setFormData({ ...formData, astronomyExperience: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#05080f] border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
                >
                  {astronomyLevels.map((al) => (
                    <option key={al} value={al}>{al}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* 3. Motivations & Goals */}
            <div className="space-y-4 border-t border-slate-800 pt-6">
              <h3 className="font-mono text-xs font-semibold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4" />
                <span>3. Motivations & Research Goals</span>
              </h3>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Why do you want to join AstroNexus? <span className="text-rose-400">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell us what excites you about astronomy, astrophysics, or computational research..."
                  value={formData.whyJoin}
                  onChange={(e) => setFormData({ ...formData, whyJoin: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#05080f] border border-slate-700 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 leading-relaxed font-sans"
                />
                {errors.whyJoin && <span className="text-rose-400 text-[11px] mt-1 block">{errors.whyJoin}</span>}
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  What specific questions or topics would you like to work on? <span className="text-slate-500">(Optional)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Ring galaxy dynamics, fitting exoplanet transit dips, learning Astropy, or discussing JWST cosmological papers..."
                  value={formData.projectGoal}
                  onChange={(e) => setFormData({ ...formData, projectGoal: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#05080f] border border-slate-700 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 leading-relaxed font-sans"
                />
              </div>
            </div>

            {/* 4. Guardian Consent & Code of Conduct Checkbox */}
            <div className="p-4 rounded-xl bg-[#060912] border border-slate-800 space-y-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={formData.guardianConsent}
                  onChange={(e) => setFormData({ ...formData, guardianConsent: e.target.checked })}
                  className="mt-0.5 w-4 h-4 rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-400"
                />
                <span className="text-xs text-slate-300 leading-relaxed font-sans">
                  I confirm that all information provided is accurate, agree to uphold scientific honesty and respectful collaboration, and acknowledge that AstroNexus is an independent student-led community with parent/guardian guidance supported for minors. <span className="text-rose-400">*</span>
                </span>
              </label>
              {errors.guardianConsent && (
                <span className="text-rose-400 text-[11px] block">{errors.guardianConsent}</span>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                id="submit-application-btn"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-display font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-xl shadow-cyan-950 transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                    <span>Processing Application...</span>
                  </>
                ) : (
                  <>
                    <span>SUBMIT APPLICATION</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </form>

        </div>
      )}

    </div>
  );
};
