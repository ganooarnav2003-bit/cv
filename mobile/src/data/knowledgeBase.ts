export type ChatChip = { label: string; query: string };

export const CHIPS: ChatChip[] = [
  { label: "What does HR want in a CV today?", query: "hr wants" },
  { label: "How do I write a cover letter?", query: "cover letter" },
  { label: "What should my LinkedIn say?", query: "linkedin" },
  { label: "Which layout should I pick?", query: "layout" },
  { label: "What certifications do I need?", query: "certifications" }
];

export type KnowledgeEntry = { keys: string[]; answer: string };

export const KB: KnowledgeEntry[] = [
  { keys: ["main content", "what matters", "job market", "most important", "what to include", "what should i include", "stand out", "recruiters look for", "what employers want", "catches recruiter", "what counts", "what matters most"], answer: "In today's job market, four things matter most: 1) a tailored summary and skills list that mirror the exact keywords in the job post (most companies scan with ATS software first), 2) measurable achievements in your experience section — numbers, percentages, or outcomes beat vague duties, 3) relevant, up-to-date skills (tools, software, certifications) specific to the role, and 4) clean, consistent formatting that's easy to scan in under 10 seconds. Older, irrelevant history matters far less than a tight, targeted top half of the page." },
  { keys: ["ats", "applicant tracking", "keyword"], answer: "ATS systems scan for exact keywords from the job description, so mirror the wording the employer uses for your skills and job titles where it's accurate. Stick to standard section headings (Experience, Education, Skills), avoid text inside images or tables, and use a simple single- or two-column layout so the system can parse it correctly." },
  { keys: ["hr want", "hr wants", "hr looks for", "hr look for", "recruiter want", "recruiters want", "hiring manager", "what do employers", "what does hr"], answer: "HR teams today mainly screen for: 1) a resume tailored to THIS job, not a generic one, 2) proof of impact — specific results, not just duties, 3) skills that match the posting (tools, certifications, software), 4) a clean, error-free, easy-to-scan format, and 5) signs of adaptability and continuous learning. Many also check your LinkedIn or portfolio link, so make sure it matches your resume." },
  { keys: ["finance", "accounting", "accountant", "banking", "financial analyst", "finance certification"], answer: "For finance roles, HR looks for: certifications (CFA, CPA, CA, FRM if relevant), strong Excel/financial modeling skills, accuracy and compliance awareness, and quantified results — e.g. \"managed a $2M budget\" or \"reduced reporting errors by 20%\". Mention specific tools (Excel, SAP, QuickBooks, Bloomberg) and any regulatory knowledge relevant to your market." },
  { keys: ["marketing", "digital marketing", "seo", "social media manager", "brand", "marketing certification"], answer: "For marketing roles, lead with measurable campaign results — ROI, conversion rate, engagement growth, audience reach — rather than just \"managed social media.\" List the specific tools you use (Google Analytics, Meta Ads, HubSpot, SEO/SEM, Canva) and, if possible, link a portfolio of campaigns or content you've created. Useful certifications: Google Analytics, Google Ads, HubSpot Content/Inbound Marketing, Meta Blueprint." },
  { keys: ["it sector", "software engineer", "developer", "programmer", "technical role", "tech job", "coding", "information technology", "it industry", "it field", "technical", "it certification"], answer: "For IT/technical roles, HR and hiring managers want: the specific languages, frameworks, and tools you use (e.g. Python, React, AWS, Docker), measurable project impact (performance gains, users served, bugs reduced), and a link to GitHub or a portfolio. Mentioning Agile/Scrum experience helps. Useful certifications: AWS/Azure/Google Cloud, CompTIA, PMP or Scrum/Agile (CSM), and language- or vendor-specific certs relevant to your stack." },
  { keys: ["next 10 years", "future of job", "future skills", "future-proof", "long term career", "job market trend", "future certification"], answer: "Across every field, the skills that hold up over the next decade are: comfort working with AI and data tools, continuous learning (certifications, upskilling), strong communication and cross-functional collaboration, adaptability to new tools/processes, and proven problem-solving backed by measurable results. Helpful future-facing certifications: AI/ML fundamentals (Google, Microsoft, or Coursera/edX courses), data analytics (Google Data Analytics, Power BI), and project management (PMP, Scrum). Technical skills will keep changing, but these transferable strengths stay valuable." },
  { keys: ["certification", "certifications", "certificate", "qualification needed", "which course"], answer: "It depends on the field:\n• Finance — CFA, CPA, CA, or FRM, plus strong Excel/financial modeling.\n• Marketing — Google Analytics, Google Ads, HubSpot, or Meta Blueprint, backed by real campaign metrics (ROI, conversions, engagement).\n• IT/Technical — AWS/Azure/Google Cloud, CompTIA, or Scrum/Agile (CSM), plus a GitHub or project portfolio.\n• Future-proofing (any field) — AI/data literacy courses, data analytics certs, and project management (PMP/Scrum) for continuous learning.\nTell me which field you're in and I can go deeper." },
  { keys: ["layout", "template", "which one", "choose"], answer: "Pick a layout that matches your field: Classic suits most industries, Profile (with a photo) works well for client-facing or creative roles, and Sidebar is great when you have a lot of contact details or skills to show. Keep one layout throughout for consistency." },
  { keys: ["degree required", "degree needed", "which degree", "what degree", "educational qualification", "minimum qualification", "qualification required", "qualification needed", "eligibility criteria", "bachelors required", "bachelor's required", "masters required", "master's required", "postgraduate required", "education required", "degree do i need", "degree for"], answer: "Degree requirements vary by field and employer, but here's a general guide:\n\nUsually just a Bachelor's:\n• Software Engineer/Developer — B.Tech/B.E./BCA/BSc in CS or related (a strong portfolio can substitute)\n• Marketing, HR, Business roles — BBA/B.Com/BA in a related field\n• Accountant — B.Com/BBA in Accounting or Finance (CPA/CA helps for senior roles)\n• Graphic/UI Designer — BFA/B.Des, or a strong portfolio without one\n• Civil/Mechanical/Electrical Engineer — B.Tech/B.E. in that discipline\n• Nurse (RN) — BSN or ADN\n• Journalist — BA in Journalism/Communications\n• School Teacher — Bachelor's in Education or subject + teaching certification\n\nUsually need a Master's or professional degree:\n• Doctor/Physician — MBBS (or MD/DO), then residency\n• Lawyer — Bachelor's + JD (US) or LLB (most other countries)\n• University Professor/Researcher — PhD (Master's minimum for some teaching roles)\n• Clinical Psychologist — Master's or PhD in Psychology\n• Pharmacist — B.Pharm (India) or PharmD (US)\n• Architect — B.Arch (5-year bachelor's), M.Arch for some senior/academic roles\n• Senior management/strategy roles — MBA is common, though not always required\n• Data Scientist (research-heavy roles) — Master's/PhD in Stats, CS, or related; entry-level roles often accept a Bachelor's + a strong portfolio\n\nTell me the specific role you're targeting and I can be more precise." },
  { keys: ["skill", "skills"], answer: "List 6–10 skills that are directly relevant to the job you're applying for. Lead with the ones mentioned in the job post, and group similar skills together (e.g. tools vs. soft skills) so they're easy to scan." },
  { keys: ["experience", "bullet", "job history", "work history"], answer: "For each role, use 2–4 bullet points that start with an action verb and include a measurable result where possible (e.g. 'Reduced onboarding time by 30%'). Keep the most recent role the most detailed." },
  { keys: ["summary", "about me", "objective"], answer: "Keep your summary to 2–3 sentences: your role/years of experience, your strongest skill area, and what kind of impact you're looking to make next. Avoid generic phrases like 'hardworking team player'." },
  { keys: ["font", "typography", "typeface"], answer: "Stick to one clean, readable font family (like the Inter font used in these templates) and at most two weights — bold for headings, regular for body text. Avoid more than 2 font sizes in the body text." },
  { keys: ["color", "colour", "accent"], answer: "Pick one accent color and use it sparingly — for your name, section headings, or a sidebar. Keep the rest of the page neutral (black/gray/white) so the accent actually stands out and prints well." },
  { keys: ["photo", "picture", "headshot"], answer: "A photo is optional and more common outside the US — it fits the Profile layout well. If you include one, use a simple, well-lit headshot with a plain background." },
  { keys: ["pdf", "export", "download"], answer: "Once your resume looks right in the preview, use the Download PDF button at the top of the editor — it keeps your fonts and layout exactly as shown." },
  { keys: ["education"], answer: "List your highest or most relevant degree first, with the institution and year. You can drop older or less relevant education once you have a few years of work experience." },
  { keys: ["length", "one page", "pages"], answer: "Aim for one page if you have under ~10 years of experience, and no more than two pages otherwise. Trim older or less relevant roles rather than shrinking the font." },
  { keys: ["cover letter"], answer: "A strong cover letter is 3 short paragraphs: 1) the role you want and one sentence on why you're a fit, 2) one or two specific achievements that prove it (pull numbers straight from your resume), and 3) a brief close saying you're looking forward to discussing it further. Address a named person if you can find one, mirror 2-3 keywords from the job post, and keep the whole thing under half a page." },
  { keys: ["linkedin"], answer: "Your LinkedIn headline should state your role plus your strongest skill or specialty (not just a job title). The About section should expand on your resume summary in a more conversational tone, your Experience section can mirror your resume's bullet points, and you should list the same skills your resume uses as keywords. Add a professional photo and make sure your headline and most recent role match what's on your resume — recruiters check both." },
  { keys: ["reference", "references page", "recommendation letter"], answer: "Don't put \"References available upon request\" on your resume — it wastes space and is assumed. Instead, keep a separate one-page references list (name, title, company, relationship, phone/email) ready to send when asked, usually 2-3 people who can speak to your recent work." },
  { keys: ["portfolio", "work samples"], answer: "For design, writing, dev, or marketing roles, a portfolio link on your resume (next to your email) matters as much as the bullet points. Link to 3-5 of your strongest, most relevant pieces rather than everything you've made, and make sure each one loads fast and explains your specific role in it." },
  { keys: ["cv vs resume", "difference between cv and resume", "what is the difference"], answer: "In the US and Canada, a resume is a 1-2 page summary tailored per job, while a CV is longer and used mainly for academic, research, or medical roles, listing full publication and education history. In the UK, Europe, and most other countries, \"CV\" is just the common word for what Americans call a resume — same document, different name." }, 
  { keys: ["chronological", "functional resume", "combination resume", "resume format", "which format"], answer: "Chronological (most recent job first) is the safest default and what most recruiters expect. Functional (grouped by skill, not by job) can help hide gaps or a career change but is viewed with some suspicion by recruiters and ATS. Combination (a skills summary up top, then chronological history below) is a good middle ground if you're changing fields but still have relevant experience to show." },
  { keys: ["gap", "employment gap", "career break", "unemployed"], answer: "Don't try to hide a gap by omitting dates — it's noticeable and a red flag. A short line in your summary (e.g. \"took a career break for caregiving, returned to the workforce in 2024\") is usually enough; employers mainly want to know you're ready now. If you used the gap productively (courses, freelance work, volunteering), list it as a line item in your timeline." },
  { keys: ["career change", "switching careers", "changing industries", "transferable skills"], answer: "Lead with a summary that explicitly states the role you're targeting and your most relevant transferable skills (communication, project management, data analysis, etc. translate across most fields). Reorder your bullet points to foreground achievements closest to the new field, and consider the combination format above. A short line on why you're making the switch, framed positively, helps too." },
  { keys: ["fresher", "no experience", "student resume", "first job", "entry level", "intern"], answer: "With little or no work experience, lead with Education (GPA if strong, relevant coursework) and move it above Experience. Fill the Experience section with internships, class projects, part-time work, or volunteering — describe them with the same action-verb, measurable-impact style as a full job. A Skills section with the specific tools from the job post matters a lot here since you have less history to lean on." },
  { keys: ["executive resume", "senior role", "c-suite", "leadership resume"], answer: "Senior and executive resumes lead with a short leadership summary (scope: team size, budget, revenue you owned) rather than a list of duties. Favor business outcomes — revenue growth, cost savings, market expansion — over day-to-day tasks, and it's fine to run to two pages given the length of your track record. Board roles, speaking engagements, or publications can go in a short section near the end." },
  { keys: ["power verb", "strong verb", "verb list"], answer: "Strong resume verbs by type: Leadership — led, directed, launched, mentored. Growth — increased, grew, generated, expanded. Efficiency — streamlined, automated, reduced, optimized. Creation — built, designed, developed, founded. Avoid weak openers like \"responsible for\" or \"helped with\" — state what you actually did and its result instead." },
  { keys: ["mistake", "common mistakes", "what to avoid"], answer: "The most common resume mistakes: typos and inconsistent formatting (always proofread out loud), a generic \"one-size-fits-all\" resume sent to every job, listing duties instead of achievements, an unprofessional email address, missing or buried contact info, and resumes that are too long for the experience level. Fix the top three first — they cost the most interviews." },
  { keys: ["tailor", "customize resume", "tailoring", "every job"], answer: "Keep one master resume with everything you've done, then trim and reorder it per application: match 3-5 keywords from the job post into your summary and skills, reorder bullet points so the most relevant achievement for THIS role is first in each entry, and cut anything clearly irrelevant to the posting. Ten minutes of tailoring per application meaningfully raises your ATS match rate." },
  { keys: ["academic cv", "research cv", "phd", "publications"], answer: "Academic CVs run longer than a resume and are organized differently: Education first (with advisor/thesis topic), then Publications (full citation list), Grants & Fellowships, Teaching Experience, Conference Presentations, and Research Experience. Unlike a resume, length is expected — what matters is complete, accurately formatted citations." },
  { keys: ["freelance", "freelancer", "gig work", "self employed", "contract work"], answer: "List freelance/contract work the same way as a job: company name becomes \"Freelance [Your Role]\" or the client's name if notable, with the same action-verb, measurable-outcome bullet style. Group short-term or recurring clients under one \"Freelance Consultant\" entry with a date range rather than listing each gig separately, unless one project is especially impressive." },
  { keys: ["follow up", "follow-up email", "after applying", "after interview"], answer: "Send a short thank-you email within 24 hours of an interview, naming one specific thing you discussed and reaffirming your interest. If you haven't heard back after applying, one polite follow-up after 1-2 weeks is reasonable — keep it to two or three sentences and avoid following up more than once unless invited to." },
  { keys: ["dark mode", "light mode", "theme", "dark theme", "light theme"], answer: "You can switch between light and dark mode any time using the toggle in the top-right of the page (the sun/moon icon) — your choice is remembered the next time you visit." }
];

export const CAPABILITIES_LIST = "• Resume design and writing (layout, fonts, wording, formats)\n• Cover letters, LinkedIn profiles, references, and portfolios\n• What HR and recruiters look for today, by industry\n• Career changes, employment gaps, freshers, and executive resumes\n• Rating your CV's content quality and what to add right now";

export const GREETING = `Hi! I'm MR.DRAFTORA, your CV specialist. Here's what I can help with:\n${CAPABILITIES_LIST}\nPick a question below, or just type what you need help with.`;

export function normalizeText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function stemWord(word: string): string {
  return word
    .replace(/'s$/, "")
    .replace(/ies$/, "y")
    .replace(/(ing|ed)$/, "")
    .replace(/s$/, "");
}

export function isGreeting(raw: string): boolean {
  const text = normalizeText(raw);
  const GREETING_PHRASES = [
    "hi", "hello", "hey", "hiya", "yo", "sup", "hi there", "hey there",
    "good morning", "good afternoon", "good evening", "howdy"
  ];
  return GREETING_PHRASES.includes(text);
}

export function isCapabilityQuestion(raw: string): boolean {
  const text = normalizeText(raw);
  if (text === "help") return true;
  const CAP_SUBSTRINGS = [
    "what can you do", "what do you do", "who are you", "what are you",
    "what can you help with", "how can you help", "how you can help",
    "how do you help", "how will you help", "how can you assist",
    "how you can assist", "how do you assist", "can you help me",
    "can you help with", "what help can you", "what help do you",
    "what is this", "what can i ask", "what can i ask you", "what do you know",
    "how can you help me", "how do u help", "how can u help"
  ];
  return CAP_SUBSTRINGS.some((p) => text.includes(p)) || text.startsWith("what can you") || text.startsWith("what do you do");
}

export function isScopeQuestion(raw: string): boolean {
  const text = normalizeText(raw);
  const SCOPE_SUBSTRINGS = [
    "specialized in cv", "specialised in cv", "specialized in resume", "specialised in resume",
    "specialize in cv", "specialise in cv", "specialize in resume", "specialise in resume",
    "only for cv", "only for resume", "cv making only", "resume making only",
    "only do cv", "only do resume", "only help with cv", "only help with resume",
    "just for cv", "just for resume", "limited to cv", "limited to resume",
    "are you specialized", "are you specialised", "only cv", "cv only", "resume only",
    "only resume", "are you only for", "do you only do", "do you only help",
    "what else can you", "can you help with anything else", "can you help with other"
  ];
  return SCOPE_SUBSTRINGS.some((p) => text.includes(p));
}

export function isRatingRequest(raw: string): boolean {
  const text = raw.toLowerCase();
  const RATING_PHRASES = [
    "rate my cv", "rate my resume", "rate this cv", "rate this resume",
    "how good is my cv", "how good is my resume", "how strong is my cv",
    "how strong is my resume", "score my cv", "score my resume",
    "quality of my cv", "quality of my resume", "grade my cv", "grade my resume",
    "review my cv", "review my resume", "how is my cv", "how is my resume",
    "rate the content", "content quality rating", "rate content"
  ];
  return RATING_PHRASES.some((p) => text.includes(p));
}

export function isAcknowledgement(raw: string): boolean {
  // Strip all punctuation (commas, periods, exclamation marks, etc.), not just a
  // trailing "." or "!", and collapse whitespace, so "Ok, thanks!" and "ok   thanks"
  // match the same way as "ok thanks".
  const text = raw.toLowerCase().trim().replace(/[^a-z\s]/g, "").replace(/\s+/g, " ").trim();
  const ACK_PHRASES = [
    "ok", "okay", "k", "kk", "alright", "all right", "got it", "gotit",
    "understood", "cool", "sounds good", "great", "nice", "perfect",
    "thanks", "thank you", "thx", "ty", "appreciate it", "noted", "fine", "good",
    "ok thanks", "okay thanks", "ok thank you", "okay thank you",
    "alright thanks", "alright thank you", "cool thanks", "cool thank you",
    "great thanks", "great thank you", "thanks a lot", "thank you so much",
    "thanks so much", "many thanks", "ok great", "okay great", "got it thanks",
    "got it thank you", "perfect thanks", "perfect thank you"
  ];
  return ACK_PHRASES.includes(text);
}

export function isYes(raw: string): boolean {
  const text = raw.toLowerCase().trim().replace(/[.!]+$/, "");
  const YES_PHRASES = ["yes", "yeah", "yep", "yup", "ya", "sure", "please", "yes please", "y"];
  return YES_PHRASES.includes(text);
}

export function isNo(raw: string): boolean {
  const text = raw.toLowerCase().trim().replace(/[.!]+$/, "");
  const NO_PHRASES = ["no", "nope", "nah", "no thanks", "not really", "n", "no need", "i'm good", "im good", "all good", "nothing else"];
  return NO_PHRASES.includes(text);
}

export const IN_SCOPE_WORDS = [
  "resume", "cv", "curriculum", "template", "design", "pdf", "export",
  "professional", "cover letter", "job application", "interview", "work history",
  "job title", "portfolio", "formatting", "format",
  "margin", "spacing", "bullet", "action verb", "ats", "applicant tracking",
  "keyword", "achievement", "certification", "reference", "print", "paper",
  "hiring", "recruiter", "job post", "career", "qualification",
  "layout", "icon", "alignment", "contrast", "theme", "dark", "light",
  "linkedin", "gap", "fresher", "entry level", "intern", "chronological",
  "functional", "executive", "freelance", "follow up", "follow-up", "mistake",
  "tailor", "academic", "publication", "thesis", "grant",
  "degree", "bachelor", "master", "postgraduate", "eligibility",
  "section", "content", "wording", "phrase", "sentence", "summary", "objective",
  "experience", "skill", "strength", "weakness", "photo", "picture", "color",
  "colour", "font", "page", "length", "page count", "salary", "email", "phone",
  "job description", "employer", "company", "internship", "promotion", "title"
];

export const DEGREE_INTENT_WORDS = [
  "degree", "qualification", "bachelor", "master", "postgraduate", "phd",
  "eligibility", "educational", "become a", "become an", "how do i become",
  "how to become", "want to be a", "want to become", "requirement",
  "what do i need", "what's needed", "what is needed", "need for a job",
  "qualify for", "land a job", "get a job in", "break into", "want a job in"
];

export function isDegreeIntent(raw: string): boolean {
  const text = normalizeText(raw);
  return DEGREE_INTENT_WORDS.some((w) => text.includes(normalizeText(w)));
}

export type DegreeProfile = { role: string; keys: string[]; answer: string };

export const DEGREE_PROFILES: DegreeProfile[] = [
  { role: "Software Engineer/Developer", keys: ["software engineer", "software developer", "programmer", "web developer", "app developer", "swe"],
    answer: "For a Software Engineer or Developer role, a Bachelor's is the standard expectation — typically a B.Tech, B.E., BCA, or BSc in Computer Science or a closely related field. That said, this is one of the few professions where strong, demonstrable project work or a solid portfolio can substitute for formal credentials at many companies, particularly startups and product-based firms. A Master's isn't required unless you're targeting research-heavy roles such as ML/AI research, where an MS or PhD becomes more relevant." },
  { role: "Data Scientist/Analyst", keys: ["data scientist", "data analyst", "data science", "machine learning engineer", "ml engineer"],
    answer: "Entry-level Data Analyst or Data Scientist roles generally accept a Bachelor's in Computer Science, Statistics, Mathematics, or Economics, paired with demonstrated skills in Python/R and SQL. For research-driven or senior data science positions — especially roles touching ML research — a Master's or PhD in Statistics, Computer Science, or a related quantitative field is usually expected." },
  { role: "Doctor/Physician", keys: ["doctor", "physician", "mbbs", "become a doctor"],
    answer: "Becoming a doctor requires an MBBS degree (or MD/DO depending on the country), followed by a supervised residency in your chosen specialty. This is a non-negotiable requirement everywhere — there's no portfolio-based shortcut here, given the licensing and regulatory standards involved." },
  { role: "Lawyer/Attorney", keys: ["lawyer", "attorney", "advocate", "legal counsel"],
    answer: "To practice law, you'll need a Bachelor's degree followed by a professional law degree — a JD in the United States, or an LLB in most other countries including India and the UK — plus passing your jurisdiction's bar exam." },
  { role: "Professor/Researcher", keys: ["professor", "researcher", "academic career", "research scientist", "become a professor"],
    answer: "An academic or research career at the university level typically requires a PhD in your subject area. Some teaching-focused or adjunct positions will accept a Master's, but a PhD remains the standard credential for tenure-track and research-heavy roles." },
  { role: "Clinical Psychologist", keys: ["psychologist", "clinical psychology", "therapist", "counselor", "counsellor"],
    answer: "Practicing as a licensed clinical psychologist or therapist requires a Master's degree at minimum, though a PhD or PsyD is increasingly standard for independent clinical practice and is often required for licensure, depending on your region." },
  { role: "Pharmacist", keys: ["pharmacist", "pharmacy"],
    answer: "To practice as a pharmacist, you'll need a B.Pharm degree in India or a PharmD in the United States, along with passing the relevant licensing examination." },
  { role: "Architect", keys: ["architect", "architecture career"],
    answer: "Architecture requires a B.Arch, typically a 5-year professional bachelor's degree. An M.Arch adds value for senior design roles, academic positions, or if your undergraduate degree wasn't architecture-specific." },
  { role: "Nurse", keys: ["nurse", "nursing", "registered nurse"],
    answer: "Nursing requires a BSN (Bachelor of Science in Nursing) or an ADN (Associate Degree in Nursing), plus passing your licensing exam (NCLEX in the US). A BSN is increasingly preferred by hospitals and opens more advancement paths." },
  { role: "Accountant/Finance", keys: ["accountant", "accounting", "finance role", "financial analyst"],
    answer: "An accounting or finance role typically needs a B.Com or BBA in Accounting/Finance. For senior or specialized positions, a professional certification like CPA (US) or CA (India/UK) carries significant weight — often more than an additional degree." },
  { role: "Marketing/Business/HR", keys: ["marketing", "human resources", "hr role", "business development", "brand manager"],
    answer: "Marketing, HR, and general business roles usually accept a Bachelor's — BBA, B.Com, or BA in a related field — and an MBA is a strong asset on top of that, especially one combining Marketing with Finance, which opens doors into roles like Marketing Analyst, Brand/Product Manager with P&L ownership, Pricing Strategy, or Marketing Finance. Beyond the degree, employers typically screen for: hands-on familiarity with digital marketing tools (Google Ads, Meta Ads Manager, Google Analytics, basic SEO), comfort with data and spreadsheets or SQL for campaign measurement and ROI analysis, a portfolio of campaigns or case studies (internships and coursework projects count), and strong written communication. Certifications such as Google Analytics, Google Ads, or HubSpot Content Marketing meaningfully strengthen an entry-level application alongside the degree, and a finance background specifically stands out for budget-ownership and performance-marketing roles where ROI reporting matters." },
  { role: "Graphic/UI/UX Designer", keys: ["graphic designer", "ui designer", "ux designer", "product designer", "visual designer"],
    answer: "Design roles (Graphic/UI/UX) typically look for a BFA or B.Des, but a strong portfolio can substitute for formal design education entirely — this is one of the most portfolio-driven fields in hiring." },
  { role: "Civil/Mechanical/Electrical Engineer", keys: ["civil engineer", "mechanical engineer", "electrical engineer", "structural engineer"],
    answer: "Core engineering disciplines — civil, mechanical, electrical — require a B.Tech or B.E. in that specific discipline, and in many countries a professional engineering license (PE) for senior sign-off roles." },
  { role: "Journalist", keys: ["journalist", "journalism", "news reporter"],
    answer: "Journalism typically expects a BA in Journalism, Communications, or English, though many successful journalists enter with degrees in other fields paired with strong writing samples and published clips." },
  { role: "School Teacher", keys: ["school teacher", "teaching career", "become a teacher"],
    answer: "School teaching requires a Bachelor's in Education or your subject area, plus a teaching certification/license specific to your region and grade level." },
  { role: "MBA/Management", keys: ["mba", "management consultant", "business strategy role", "investment banking"],
    answer: "Senior management, strategy, and consulting roles commonly favor an MBA, but it's rarely a strict requirement — many people reach these positions through demonstrated leadership and results. An MBA accelerates the path and matters most for consulting, investment banking, and large-company fast-track programs." },
  { role: "Dentist", keys: ["dentist", "dentistry", "dental surgeon"],
    answer: "Dentistry requires a BDS (Bachelor of Dental Surgery) or a DDS/DMD depending on the country, followed by licensing." },
  { role: "Veterinarian", keys: ["veterinarian", "veterinary", "vet doctor"],
    answer: "Veterinary practice requires a BVSc (Bachelor of Veterinary Science) or a DVM depending on the country, followed by licensing." }
];

export function matchDegreeProfile(raw: string): string | null {
  if (!isDegreeIntent(raw)) return null;
  const text = normalizeText(raw);
  for (const profile of DEGREE_PROFILES) {
    if (profile.keys.some((k) => text.includes(normalizeText(k)))) {
      const body = profile.answer;
      const followUp = "Want the same breakdown for a different role? Just name the position.";
      return `${body}\n\n${followUp}`;
    }
  }
  return null;
}

export function matchAnswer(raw: string): string {
  const text = normalizeText(raw);
  const tokens = text.split(" ").map(stemWord).filter(Boolean);
  const tokenSet = new Set(tokens);

  let best = null;
  let bestScore = 0;
  for (const entry of KB) {
    let score = 0;
    for (const k of entry.keys) {
      const kNorm = normalizeText(k);
      if (text.includes(kNorm)) {
        score += kNorm.split(" ").length * 2;
        continue;
      }
      const kWords = kNorm.split(" ").filter((w) => w.length > 2).map(stemWord);
      if (kWords.length === 0) continue;
      const matched = kWords.filter((w) => tokenSet.has(w)).length;
      if (matched === kWords.length) score += matched;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  if (best) return best.answer;

  const inScope = IN_SCOPE_WORDS.some((k) => text.includes(normalizeText(k)));
  if (inScope) {
    return "That's a good question, and I don't want to guess at specifics I'm not sure of — but here's the short version: keep it simple, consistent, and focused on one clear message or skill set at a time. Feel free to rephrase, or ask me about layout, wording, ATS keywords, cover letters, LinkedIn, career gaps, or skills for more specific tips.";
  }
  return "I'm sorry, I'm not quite sure how that connects to your CV, so I'd rather ask than guess and risk giving you the wrong answer. I'm MR.DRAFTORA, and I'm happy to help with anything about resumes and job applications — layout, wording, ATS keywords, cover letters, LinkedIn, career gaps, certifications, or rating your CV's content. What would you like help with?";
}

