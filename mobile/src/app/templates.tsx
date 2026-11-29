import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { CATEGORIES, Category, Template, TEMPLATES } from '@/data/templates';
import { useTheme } from '@/hooks/use-theme';
import { loadResume, saveResume } from '@/lib/storage';

const ALL = 'All' as const;

function TemplateCard({ item, onPress }: { item: Template; onPress: () => void }) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? 0.8 : 1 },
      ]}>
      <View style={[styles.thumb, { backgroundColor: theme.backgroundSelected }]}>
        <View style={[styles.catBadge, { backgroundColor: item.accent }]}>
          <ThemedText type="small" style={styles.catBadgeText}>
            {item.category}
          </ThemedText>
        </View>
        <View style={[styles.thumbLine, { width: '55%', backgroundColor: item.accent, height: 8 }]} />
        <View style={[styles.thumbLine, { width: '35%', height: 5 }]} />
        <View style={{ height: 10 }} />
        <View style={[styles.thumbLine, { width: '85%', height: 4 }]} />
        <View style={[styles.thumbLine, { width: '70%', height: 4 }]} />
      </View>
      <ThemedText type="smallBold" style={styles.cardName} numberOfLines={1}>
        {item.name}
      </ThemedText>
    </Pressable>
  );
}

export default function TemplatesScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [category, setCategory] = useState<Category | typeof ALL>(ALL);
  const [preview, setPreview] = useState<Template | null>(null);

  const filtered = useMemo(
    () => (category === ALL ? TEMPLATES : TEMPLATES.filter((t) => t.category === category)),
    [category],
  );

  async function applyTemplate(t: Template) {
    const current = await loadResume();
    await saveResume({ ...current, accentColor: t.accent, category: t.category, layout: 'classic' });
    setPreview(null);
    router.push('/editor');
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <ThemedText type="subtitle">Resume templates</ThemedText>
          <ThemedText type="default" themeColor="textSecondary">
            30 free templates — pick one and start filling it in
          </ThemedText>
        </View>

        <FlatList
          horizontal
          data={[ALL, ...CATEGORIES]}
          keyExtractor={(c) => c}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
          renderItem={({ item: c }) => {
            const active = c === category;
            return (
              <Pressable
                onPress={() => setCategory(c)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? theme.accent : theme.chipBg,
                    borderColor: active ? theme.accent : theme.border,
                  },
                ]}>
                <ThemedText type="small" style={{ color: active ? theme.accentContrast : theme.textSecondary, fontWeight: '600' }}>
                  {c}
                </ThemedText>
              </Pressable>
            );
          }}
        />

        <FlatList
          data={filtered}
          keyExtractor={(t) => t.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.gridContent}
          renderItem={({ item }) => <TemplateCard item={item} onPress={() => setPreview(item)} />}
        />

        <Modal visible={!!preview} transparent animationType="fade" onRequestClose={() => setPreview(null)}>
          <Pressable style={styles.modalBackdrop} onPress={() => setPreview(null)}>
            <Pressable style={[styles.modalCard, { backgroundColor: theme.surface }]} onPress={() => {}}>
              {preview && (
                <>
                  <View style={[styles.modalThumb, { backgroundColor: theme.backgroundSelected }]}>
                    <View style={[styles.catBadge, { backgroundColor: preview.accent }]}>
                      <ThemedText type="small" style={styles.catBadgeText}>
                        {preview.category}
                      </ThemedText>
                    </View>
                    <View style={[styles.thumbLine, { width: '55%', backgroundColor: preview.accent, height: 12 }]} />
                    <View style={[styles.thumbLine, { width: '35%', height: 7 }]} />
                    <View style={{ height: 16 }} />
                    <View style={[styles.thumbLine, { width: '85%', height: 6 }]} />
                    <View style={[styles.thumbLine, { width: '70%', height: 6 }]} />
                  </View>
                  <View style={styles.modalBody}>
                    <ThemedText type="subtitle">{preview.name}</ThemedText>
                    <ThemedText type="default" themeColor="textSecondary" style={{ marginBottom: Spacing.three }}>
                      {preview.category} style
                    </ThemedText>
                    <View style={styles.modalActions}>
                      <Pressable
                        onPress={() => setPreview(null)}
                        style={[styles.modalBtn, { backgroundColor: theme.chipBg }]}>
                        <ThemedText type="smallBold" themeColor="textSecondary">
                          Close
                        </ThemedText>
                      </Pressable>
                      <Pressable
                        onPress={() => applyTemplate(preview)}
                        style={[styles.modalBtn, { backgroundColor: theme.accent, flex: 1 }]}>
                        <ThemedText type="smallBold" style={{ color: theme.accentContrast, textAlign: 'center' }}>
                          Use this template
                        </ThemedText>
                      </Pressable>
                    </View>
                  </View>
                </>
              )}
            </Pressable>
          </Pressable>
        </Modal>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: { paddingHorizontal: Spacing.four, paddingTop: Spacing.two, gap: 4 },
  chipsRow: { paddingHorizontal: Spacing.four, paddingVertical: Spacing.three, gap: Spacing.one },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, borderWidth: 1, marginRight: Spacing.one },
  gridContent: { paddingHorizontal: Spacing.three, paddingBottom: Spacing.six, gap: Spacing.two },
  row: { gap: Spacing.two },
  card: { flex: 1, borderWidth: 1, borderRadius: 12, overflow: 'hidden', marginBottom: Spacing.two },
  thumb: { height: 110, padding: 12, position: 'relative' },
  catBadge: { position: 'absolute', top: 7, left: 7, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5 },
  catBadgeText: { color: '#FFFFFF', fontSize: 9, fontWeight: '700', textTransform: 'uppercase' },
  thumbLine: { height: 4, backgroundColor: '#D0D5DD', borderRadius: 2, marginBottom: 5, marginTop: 20 },
  cardName: { padding: 10 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(16,24,40,0.55)', alignItems: 'center', justifyContent: 'center', padding: Spacing.four },
  modalCard: { width: '100%', maxWidth: 420, borderRadius: 16, overflow: 'hidden' },
  modalThumb: { height: 220, padding: 28, position: 'relative' },
  modalBody: { padding: Spacing.four },
  modalActions: { flexDirection: 'row', gap: Spacing.two },
  modalBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
});
