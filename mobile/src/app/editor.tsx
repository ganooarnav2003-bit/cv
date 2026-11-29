import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ResumePreview, resumeToHtml } from '@/components/resume-preview';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { ACCENT_SWATCHES, EducationEntry, emptyResume, ExperienceEntry, makeId, ResumeData, scoreResume } from '@/data/resume';
import { useTheme } from '@/hooks/use-theme';
import { loadResume, saveResume } from '@/lib/storage';

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
}) {
  const theme = useTheme();
  return (
    <View style={styles.field}>
      <ThemedText type="smallBold" themeColor="textSecondary" style={styles.label}>
        {label}
      </ThemedText>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.textFaint}
        multiline={multiline}
        keyboardType={keyboardType}
        style={[
          styles.input,
          multiline && styles.inputMultiline,
          { color: theme.text, backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      />
    </View>
  );
}

export default function EditorScreen() {
  const theme = useTheme();
  const [resume, setResume] = useState<ResumeData>(emptyResume());
  const [loaded, setLoaded] = useState(false);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    loadResume().then((r) => {
      setResume(r);
      setLoaded(true);
    });
  }, []);

  const update = useCallback((patch: Partial<ResumeData>) => {
    setResume((prev) => {
      const next = { ...prev, ...patch };
      saveResume(next);
      return next;
    });
  }, []);

  const updateExperience = useCallback((id: string, patch: Partial<ExperienceEntry>) => {
    setResume((prev) => {
      const next = { ...prev, experience: prev.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)) };
      saveResume(next);
      return next;
    });
  }, []);

  const updateEducation = useCallback((id: string, patch: Partial<EducationEntry>) => {
    setResume((prev) => {
      const next = { ...prev, education: prev.education.map((e) => (e.id === id ? { ...e, ...patch } : e)) };
      saveResume(next);
      return next;
    });
  }, []);

  function addExperience() {
    update({ experience: [...resume.experience, { id: makeId(), role: '', company: '', dates: '', bullets: '' }] });
  }
  function removeExperience(id: string) {
    update({ experience: resume.experience.filter((e) => e.id !== id) });
  }
  function addEducation() {
    update({ education: [...resume.education, { id: makeId(), degree: '', school: '', year: '' }] });
  }
  function removeEducation(id: string) {
    update({ education: resume.education.filter((e) => e.id !== id) });
  }

  async function downloadPdf() {
    try {
      setExporting(true);
      const html = resumeToHtml(resume);
      const { uri } = await Print.printToFileAsync({ html, base64: false });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: 'Your resume PDF' });
      }
    } catch {
      // swallow — a toast/snackbar could surface this, kept simple for now
    } finally {
      setExporting(false);
    }
  }

  if (!loaded) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator color={theme.accent} />
      </ThemedView>
    );
  }

  const score = scoreResume(resume);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <ThemedText type="subtitle">Resume editor</ThemedText>
          <Pressable
            onPress={downloadPdf}
            disabled={exporting}
            style={[styles.downloadBtn, { backgroundColor: theme.accent, opacity: exporting ? 0.6 : 1 }]}>
            {exporting ? (
              <ActivityIndicator color={theme.accentContrast} size="small" />
            ) : (
              <ThemedText type="smallBold" style={{ color: theme.accentContrast }}>
                Download PDF
              </ThemedText>
            )}
          </Pressable>
        </View>

        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
            {/* SCORE */}
            <View style={[styles.scoreCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={styles.scoreRow}>
                <View style={[styles.scoreRing, { borderColor: theme.accent }]}>
                  <ThemedText type="smallBold">{score.completion}%</ThemedText>
                </View>
                <View style={{ flex: 1 }}>
                  <ThemedText type="smallBold">Content quality: {score.quality}% ({score.qualityLabel})</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {score.categories.map((c) => `${c.name} ${c.quality}%`).join(' · ')}
                  </ThemedText>
                </View>
              </View>
              {score.tips.length > 0 && (
                <View style={styles.tipsList}>
                  {score.tips.map((t, i) => (
                    <ThemedText key={i} type="small" themeColor="textSecondary" style={styles.tip}>
                      • {t}
                    </ThemedText>
                  ))}
                </View>
              )}
            </View>

            {/* FORM */}
            <ThemedText type="smallBold" style={styles.sectionTitle}>
              Contact
            </ThemedText>
            <Field label="Full name" value={resume.name} onChangeText={(v) => update({ name: v })} placeholder="Jordan Lee" />
            <Field label="Job title" value={resume.title} onChangeText={(v) => update({ title: v })} placeholder="Product Designer" />
            <Field label="Email" value={resume.email} onChangeText={(v) => update({ email: v })} placeholder="jordan@email.com" keyboardType="email-address" />
            <Field label="Phone" value={resume.phone} onChangeText={(v) => update({ phone: v })} placeholder="(555) 555-5555" keyboardType="phone-pad" />

            <ThemedText type="smallBold" style={styles.sectionTitle}>
              Summary
            </ThemedText>
            <Field
              label="2–3 sentences about you"
              value={resume.summary}
              onChangeText={(v) => update({ summary: v })}
              placeholder="Product designer with 5 years of experience leading..."
              multiline
            />

            <View style={styles.sectionHeaderRow}>
              <ThemedText type="smallBold">Experience</ThemedText>
              <Pressable onPress={addExperience}>
                <ThemedText type="smallBold" style={{ color: theme.accent }}>
                  + Add role
                </ThemedText>
              </Pressable>
            </View>
            {resume.experience.map((e) => (
              <View key={e.id} style={[styles.entryCard, { borderColor: theme.border }]}>
                {resume.experience.length > 1 && (
                  <Pressable onPress={() => removeExperience(e.id)} style={styles.removeBtn}>
                    <ThemedText type="small" style={{ color: theme.danger }}>
                      Remove
                    </ThemedText>
                  </Pressable>
                )}
                <Field label="Role" value={e.role} onChangeText={(v) => updateExperience(e.id, { role: v })} placeholder="Senior Designer" />
                <Field label="Company" value={e.company} onChangeText={(v) => updateExperience(e.id, { company: v })} placeholder="Acme Inc." />
                <Field label="Dates" value={e.dates} onChangeText={(v) => updateExperience(e.id, { dates: v })} placeholder="2022 — Present" />
                <Field
                  label="Achievements (one per line)"
                  value={e.bullets}
                  onChangeText={(v) => updateExperience(e.id, { bullets: v })}
                  placeholder={'Reduced onboarding time by 30%\nLed a redesign used by 50k+ users'}
                  multiline
                />
              </View>
            ))}

            <View style={styles.sectionHeaderRow}>
              <ThemedText type="smallBold">Education</ThemedText>
              <Pressable onPress={addEducation}>
                <ThemedText type="smallBold" style={{ color: theme.accent }}>
                  + Add
                </ThemedText>
              </Pressable>
            </View>
            {resume.education.map((e) => (
              <View key={e.id} style={[styles.entryCard, { borderColor: theme.border }]}>
                {resume.education.length > 1 && (
                  <Pressable onPress={() => removeEducation(e.id)} style={styles.removeBtn}>
                    <ThemedText type="small" style={{ color: theme.danger }}>
                      Remove
                    </ThemedText>
                  </Pressable>
                )}
                <Field label="Degree" value={e.degree} onChangeText={(v) => updateEducation(e.id, { degree: v })} placeholder="B.A. Design" />
                <Field label="School" value={e.school} onChangeText={(v) => updateEducation(e.id, { school: v })} placeholder="State University" />
                <Field label="Year" value={e.year} onChangeText={(v) => updateEducation(e.id, { year: v })} placeholder="2021" />
              </View>
            ))}

            <ThemedText type="smallBold" style={styles.sectionTitle}>
              Skills
            </ThemedText>
            <Field
              label="Comma separated"
              value={resume.skillsText}
              onChangeText={(v) => update({ skillsText: v })}
              placeholder="Figma, Prototyping, User Research"
            />

            <ThemedText type="smallBold" style={styles.sectionTitle}>
              Accent color
            </ThemedText>
            <View style={styles.swatchRow}>
              {ACCENT_SWATCHES.map((c) => (
                <Pressable
                  key={c}
                  onPress={() => update({ accentColor: c })}
                  style={[
                    styles.swatch,
                    { backgroundColor: c },
                    resume.accentColor === c && { borderWidth: 3, borderColor: theme.text },
                  ]}
                />
              ))}
            </View>

            {/* PREVIEW */}
            <ThemedText type="small" themeColor="textFaint" style={styles.previewLabel}>
              This is exactly how your resume will look when exported
            </ThemedText>
            <ResumePreview resume={resume} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.two,
  },
  downloadBtn: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 8 },
  scrollContent: { paddingHorizontal: Spacing.four, paddingBottom: Spacing.six, gap: Spacing.one },
  scoreCard: { borderWidth: 1, borderRadius: 14, padding: Spacing.three, marginBottom: Spacing.three, gap: Spacing.two },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  scoreRing: { width: 44, height: 44, borderRadius: 22, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  tipsList: { gap: 2 },
  tip: { lineHeight: 18 },
  sectionTitle: { marginTop: Spacing.three, marginBottom: Spacing.one },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.three,
    marginBottom: Spacing.one,
  },
  field: { marginBottom: Spacing.two },
  label: { marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  inputMultiline: { minHeight: 80, textAlignVertical: 'top' },
  entryCard: { borderWidth: 1, borderRadius: 10, padding: Spacing.two, marginBottom: Spacing.two, position: 'relative' },
  removeBtn: { position: 'absolute', top: 10, right: 10, zIndex: 1 },
  swatchRow: { flexDirection: 'row', gap: Spacing.two, marginBottom: Spacing.two },
  swatch: { width: 32, height: 32, borderRadius: 8 },
  previewLabel: { textAlign: 'center', marginTop: Spacing.three, marginBottom: Spacing.two },
});
