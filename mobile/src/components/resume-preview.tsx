import { StyleSheet, Text, View } from 'react-native';

import { ResumeData } from '@/data/resume';

/**
 * Renders a resume as native views. Kept deliberately simple (one clean
 * "Classic" layout) — the accent color and content are what change per
 * template. This same data model is also turned into HTML for PDF export,
 * see `resumeToHtml` below.
 */
export function ResumePreview({ resume }: { resume: ResumeData }) {
  const skills = resume.skillsText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <View style={styles.page}>
      <View style={[styles.accentBar, { backgroundColor: resume.accentColor }]} />
      <Text style={styles.name}>{resume.name || 'Your Name'}</Text>
      {!!resume.title && <Text style={[styles.title, { color: resume.accentColor }]}>{resume.title}</Text>}
      <Text style={styles.contact}>
        {[resume.email, resume.phone].filter(Boolean).join('  ·  ') || 'email@example.com · (555) 555-5555'}
      </Text>

      {!!resume.summary && (
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: resume.accentColor }]}>Summary</Text>
          <Text style={styles.body}>{resume.summary}</Text>
        </View>
      )}

      {resume.experience.some((e) => e.role || e.company || e.bullets) && (
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: resume.accentColor }]}>Experience</Text>
          {resume.experience.map((e) =>
            e.role || e.company || e.bullets ? (
              <View key={e.id} style={styles.entry}>
                <Text style={styles.entryTitle}>
                  {e.role || 'Role'} {e.company ? `— ${e.company}` : ''}
                </Text>
                {!!e.dates && <Text style={styles.entryMeta}>{e.dates}</Text>}
                {e.bullets
                  .split('\n')
                  .map((b) => b.trim())
                  .filter(Boolean)
                  .map((b, i) => (
                    <Text key={i} style={styles.bullet}>
                      •  {b}
                    </Text>
                  ))}
              </View>
            ) : null,
          )}
        </View>
      )}

      {resume.education.some((e) => e.degree || e.school) && (
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: resume.accentColor }]}>Education</Text>
          {resume.education.map((e) =>
            e.degree || e.school ? (
              <View key={e.id} style={styles.entry}>
                <Text style={styles.entryTitle}>{e.degree || 'Degree'}</Text>
                <Text style={styles.entryMeta}>
                  {[e.school, e.year].filter(Boolean).join('  ·  ')}
                </Text>
              </View>
            ) : null,
          )}
        </View>
      )}

      {skills.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: resume.accentColor }]}>Skills</Text>
          <View style={styles.skillsRow}>
            {skills.map((s, i) => (
              <View key={i} style={[styles.skillTag, { backgroundColor: resume.accentColor + '1A' }]}>
                <Text style={[styles.skillText, { color: resume.accentColor }]}>{s}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

/** Renders the same resume as a self-contained HTML document, for PDF export. */
export function resumeToHtml(resume: ResumeData): string {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const skills = resume.skillsText.split(',').map((s) => s.trim()).filter(Boolean);
  const accent = resume.accentColor;

  const experienceHtml = resume.experience
    .filter((e) => e.role || e.company || e.bullets)
    .map(
      (e) => `
      <div class="entry">
        <div class="entry-title">${esc(e.role || 'Role')}${e.company ? ' — ' + esc(e.company) : ''}</div>
        ${e.dates ? `<div class="entry-meta">${esc(e.dates)}</div>` : ''}
        ${e.bullets
          .split('\n')
          .map((b) => b.trim())
          .filter(Boolean)
          .map((b) => `<div class="bullet">• ${esc(b)}</div>`)
          .join('')}
      </div>`,
    )
    .join('');

  const educationHtml = resume.education
    .filter((e) => e.degree || e.school)
    .map(
      (e) => `
      <div class="entry">
        <div class="entry-title">${esc(e.degree || 'Degree')}</div>
        <div class="entry-meta">${esc([e.school, e.year].filter(Boolean).join('  ·  '))}</div>
      </div>`,
    )
    .join('');

  const skillsHtml = skills
    .map((s) => `<span class="skill">${esc(s)}</span>`)
    .join('');

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  body { font-family: -apple-system, Helvetica, Arial, sans-serif; padding: 48px; color: #101828; }
  .accent-bar { width: 60px; height: 4px; background: ${accent}; border-radius: 2px; margin-bottom: 16px; }
  .name { font-size: 26px; font-weight: 800; margin-bottom: 4px; }
  .job-title { font-size: 14px; font-weight: 600; color: ${accent}; margin-bottom: 10px; }
  .contact { font-size: 12.5px; color: #667085; margin-bottom: 22px; }
  .section { margin-bottom: 18px; }
  .section-heading { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: ${accent}; margin-bottom: 8px; }
  .body { font-size: 13px; line-height: 1.6; color: #344054; }
  .entry { margin-bottom: 12px; }
  .entry-title { font-size: 13.5px; font-weight: 700; }
  .entry-meta { font-size: 12px; color: #667085; margin-bottom: 4px; }
  .bullet { font-size: 12.5px; color: #344054; line-height: 1.6; }
  .skill { display: inline-block; background: ${accent}1A; color: ${accent}; font-size: 11.5px; font-weight: 600; padding: 4px 10px; border-radius: 999px; margin: 0 6px 6px 0; }
</style>
</head>
<body>
  <div class="accent-bar"></div>
  <div class="name">${esc(resume.name || 'Your Name')}</div>
  ${resume.title ? `<div class="job-title">${esc(resume.title)}</div>` : ''}
  <div class="contact">${esc([resume.email, resume.phone].filter(Boolean).join('  ·  ')) || 'email@example.com · (555) 555-5555'}</div>
  ${resume.summary ? `<div class="section"><div class="section-heading">Summary</div><div class="body">${esc(resume.summary)}</div></div>` : ''}
  ${experienceHtml ? `<div class="section"><div class="section-heading">Experience</div>${experienceHtml}</div>` : ''}
  ${educationHtml ? `<div class="section"><div class="section-heading">Education</div>${educationHtml}</div>` : ''}
  ${skillsHtml ? `<div class="section"><div class="section-heading">Skills</div>${skillsHtml}</div>` : ''}
</body>
</html>`;
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 24,
    width: '100%',
  },
  accentBar: { width: 48, height: 4, borderRadius: 2, marginBottom: 14 },
  name: { fontSize: 22, fontWeight: '800', color: '#101828' },
  title: { fontSize: 13, fontWeight: '600', marginTop: 2 },
  contact: { fontSize: 11.5, color: '#667085', marginTop: 8, marginBottom: 16 },
  section: { marginBottom: 14 },
  sectionHeading: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 },
  body: { fontSize: 12.5, lineHeight: 18, color: '#344054' },
  entry: { marginBottom: 10 },
  entryTitle: { fontSize: 12.5, fontWeight: '700', color: '#101828' },
  entryMeta: { fontSize: 11, color: '#667085', marginBottom: 3 },
  bullet: { fontSize: 11.5, lineHeight: 17, color: '#344054' },
  skillsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  skillTag: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999, marginRight: 6, marginBottom: 6 },
  skillText: { fontSize: 11, fontWeight: '600' },
});
