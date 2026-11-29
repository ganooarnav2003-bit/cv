export type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  dates: string;
  bullets: string;
};

export type EducationEntry = {
  id: string;
  degree: string;
  school: string;
  year: string;
};

export type LayoutId = 'classic' | 'profile' | 'sidebar';

export type ResumeData = {
  name: string;
  title: string;
  email: string;
  phone: string;
  summary: string;
  skillsText: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  accentColor: string;
  layout: LayoutId;
  category?: string;
};

export const ACCENT_SWATCHES = [
  '#15803D', '#2563EB', '#7C3AED', '#B45309', '#BE123C', '#0E7490',
];

export function makeId() {
  return Math.random().toString(36).slice(2, 10);
}

export function emptyResume(): ResumeData {
  return {
    name: '',
    title: '',
    email: '',
    phone: '',
    summary: '',
    skillsText: '',
    experience: [{ id: makeId(), role: '', company: '', dates: '', bullets: '' }],
    education: [{ id: makeId(), degree: '', school: '', year: '' }],
    accentColor: ACCENT_SWATCHES[0],
    layout: 'classic',
  };
}

// --- Live completion / content-quality scoring, mirroring the web editor ---

export type ScoreCategory = { name: string; quality: number };

export type ScoreResult = {
  completion: number;
  quality: number;
  qualityLabel: string;
  categories: ScoreCategory[];
  tips: string[];
};

function wordCount(s: string) {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

function hasNumber(s: string) {
  return /\d/.test(s);
}

export function scoreResume(r: ResumeData): ScoreResult {
  const tips: string[] = [];
  const categories: ScoreCategory[] = [];

  // Contact
  const contactFilled = [r.name, r.email, r.phone].filter((v) => v.trim().length > 0).length;
  const contactQuality = Math.round((contactFilled / 3) * 100);
  categories.push({ name: 'Contact info', quality: contactQuality });
  if (contactFilled < 3) tips.push('Fill in your name, email, and phone number so recruiters can reach you.');

  // Summary
  let summaryQuality = 0;
  if (r.summary.trim().length > 0) {
    const wc = wordCount(r.summary);
    summaryQuality = wc >= 20 && wc <= 60 ? 100 : wc > 0 ? 55 : 0;
    if (wc > 60) tips.push('Trim your summary to 2–3 sentences — recruiters skim this in seconds.');
    if (wc > 0 && wc < 20) tips.push('Your summary is a bit thin — add your role, years of experience, and strongest skill.');
  } else {
    tips.push('Add a 2–3 sentence summary stating your role and strongest skill area.');
  }
  categories.push({ name: 'Summary', quality: summaryQuality });

  // Experience
  const filledExperience = r.experience.filter((e) => e.role.trim() || e.company.trim() || e.bullets.trim());
  let experienceQuality = 0;
  if (filledExperience.length > 0) {
    const withNumbers = filledExperience.filter((e) => hasNumber(e.bullets));
    experienceQuality = Math.round((withNumbers.length / filledExperience.length) * 70 + 30);
    if (withNumbers.length < filledExperience.length) {
      tips.push('Add measurable results to your experience bullets (numbers, percentages, outcomes).');
    }
  } else {
    tips.push('Add at least one role to your Experience section.');
  }
  categories.push({ name: 'Experience', quality: experienceQuality });

  // Education
  const filledEducation = r.education.filter((e) => e.degree.trim() || e.school.trim());
  const educationQuality = filledEducation.length > 0 ? 100 : 0;
  categories.push({ name: 'Education', quality: educationQuality });
  if (filledEducation.length === 0) tips.push('Add your highest or most relevant degree.');

  // Skills
  const skillCount = r.skillsText.split(',').map((s) => s.trim()).filter(Boolean).length;
  const skillsQuality = Math.min(100, Math.round((skillCount / 8) * 100));
  categories.push({ name: 'Skills', quality: skillsQuality });
  if (skillCount < 6) tips.push('List 6–10 skills directly relevant to the job you want.');

  const completion = Math.round(
    ([r.name, r.email, r.phone, r.summary].filter((v) => v.trim()).length / 4) * 40 +
      (filledExperience.length > 0 ? 30 : 0) +
      (filledEducation.length > 0 ? 15 : 0) +
      (skillCount > 0 ? 15 : 0),
  );

  const quality = Math.round(
    categories.reduce((sum, c) => sum + c.quality, 0) / categories.length,
  );

  const qualityLabel = quality >= 85 ? 'Excellent' : quality >= 70 ? 'Good' : quality >= 50 ? 'Needs work' : 'Just getting started';

  return { completion, quality, qualityLabel, categories, tips: tips.slice(0, 4) };
}
