import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

function FeatureCard({
  title,
  badge,
  description,
  cta,
  onPress,
  accent,
}: {
  title: string;
  badge: string;
  description: string;
  cta: string;
  onPress: () => void;
  accent: string;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? 0.85 : 1 },
      ]}>
      <View style={[styles.badge, { backgroundColor: theme.chipBg }]}>
        <ThemedText type="small" style={{ color: accent, fontWeight: '700' }}>
          {badge}
        </ThemedText>
      </View>
      <ThemedText type="subtitle" style={styles.cardTitle}>
        {title}
      </ThemedText>
      <ThemedText type="default" themeColor="textSecondary" style={styles.cardDescription}>
        {description}
      </ThemedText>
      <ThemedText type="smallBold" style={{ color: accent }}>
        {cta} →
      </ThemedText>
    </Pressable>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const theme = useTheme();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={[styles.pill, { backgroundColor: theme.chipBg }]}>
            <ThemedText type="small" style={{ color: theme.accent, fontWeight: '600' }}>
              Free · No sign-up · Everything stays on your phone
            </ThemedText>
          </View>

          <ThemedText type="title" style={styles.heroTitle}>
            Build your resume, right on your phone
          </ThemedText>
          <ThemedText type="default" themeColor="textSecondary" style={styles.heroSubtitle}>
            Pick a template, fill it in, and export a polished PDF. Nothing to install, nothing to pay, nothing
            uploaded anywhere.
          </ThemedText>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <ThemedText type="title" style={styles.statNumber}>
                30+
              </ThemedText>
              <ThemedText type="small" themeColor="textFaint">
                Resume templates
              </ThemedText>
            </View>
            <View style={styles.stat}>
              <ThemedText type="title" style={styles.statNumber}>
                Free
              </ThemedText>
              <ThemedText type="small" themeColor="textFaint">
                While in early access
              </ThemedText>
            </View>
          </View>

          <FeatureCard
            title="Resume Builder"
            badge="30+ TEMPLATES · FREE"
            description="Browse templates across five styles, fill in your details, and watch a live preview update as you type."
            cta="Browse templates"
            accent={theme.accent}
            onPress={() => router.push('/templates')}
          />

          <FeatureCard
            title="MR.DRAFTORA Assistant"
            badge="LIVE CV TIPS · FREE"
            description="Ask about ATS keywords, cover letters, career gaps, or get your resume's content quality rated on the spot."
            cta="Open the assistant"
            accent={theme.accent}
            onPress={() => router.push('/assistant')}
          />

          <View style={styles.trustRow}>
            {[
              ['🔒', 'Private by design'],
              ['⚡', 'No sign-up required'],
              ['✓', 'Free during early access'],
            ].map(([icon, label]) => (
              <View key={label} style={[styles.trustItem, { borderColor: theme.border }]}>
                <ThemedText type="default">{icon}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary" style={styles.trustLabel}>
                  {label}
                </ThemedText>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.six,
    gap: Spacing.three,
  },
  pill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    marginBottom: Spacing.two,
  },
  heroTitle: { fontSize: 32, lineHeight: 38 },
  heroSubtitle: { marginTop: Spacing.two, lineHeight: 22 },
  statsRow: { flexDirection: 'row', gap: Spacing.five, marginTop: Spacing.three, marginBottom: Spacing.two },
  stat: { gap: 2 },
  statNumber: { fontSize: 24, lineHeight: 28 },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: Spacing.four,
    gap: Spacing.one,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 7,
    marginBottom: 4,
  },
  cardTitle: { fontSize: 19, lineHeight: 24 },
  cardDescription: { lineHeight: 20, marginBottom: Spacing.one },
  trustRow: { flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.two },
  trustItem: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    padding: Spacing.two,
    alignItems: 'center',
    gap: 4,
  },
  trustLabel: { textAlign: 'center' },
});
