import { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import {
  CAPABILITIES_LIST,
  CHIPS,
  GREETING,
  isAcknowledgement,
  isCapabilityQuestion,
  isGreeting,
  isNo,
  isRatingRequest,
  isScopeQuestion,
  isYes,
  matchAnswer,
  matchDegreeProfile,
} from '@/data/knowledgeBase';
import { scoreResume } from '@/data/resume';
import { useTheme } from '@/hooks/use-theme';
import { ChatMessage, clearChatHistory, loadChatHistory, loadResume, saveChatHistory } from '@/lib/storage';

function typingDelayMs(): number {
  return 420 + Math.random() * 380;
}

function rateCvQualityMessage(resumeScore: ReturnType<typeof scoreResume> | null): string {
  if (!resumeScore) {
    return "I can rate your resume's content quality once you've started filling it in on the Editor tab — open it there and ask me again.";
  }
  const sorted = [...resumeScore.categories].sort((a, b) => b.quality - a.quality);
  const strongest = sorted[0];
  const weakest = sorted[sorted.length - 1];
  let msg = `Here's my read on your resume's content quality right now:\n\n`;
  msg += `• Completion: ${resumeScore.completion}%\n`;
  msg += `• Content quality: ${resumeScore.quality}% (${resumeScore.qualityLabel})`;
  if (strongest) msg += `\n• Strongest section: ${strongest.name} (${strongest.quality}%)`;
  if (weakest && weakest.name !== strongest?.name) msg += `\n• Needs the most work: ${weakest.name} (${weakest.quality}%)`;
  msg += '\n\n';
  if (resumeScore.quality >= 85) msg += 'Overall this reads excellent — specific, quantified, and well-organized. Minor polish at most from here.';
  else if (resumeScore.quality >= 70) msg += 'Overall this is good, solid content. Tightening your weakest section with more specific wording or numbers would push it into excellent territory.';
  else if (resumeScore.quality >= 50) msg += "There's a decent foundation here, but it still reads generic in places — focus on your weakest section first and add measurable outcomes wherever you can.";
  else msg += 'This needs real work before it\'s ready to send — start with your weakest section, add specific numbers and outcomes, and avoid vague duty statements.';
  if (resumeScore.tips.length > 0) {
    msg += '\n\nSuggestions to improve it:\n' + resumeScore.tips.map((t, i) => `${i + 1}. ${t}`).join('\n');
  } else {
    msg += '\n\nNo specific fixes needed right now — every section is already reading well.';
  }
  return msg;
}

export default function AssistantScreen() {
  const theme = useTheme();
  const [messages, setMessages] = useState<ChatMessage[]>([{ fromBot: true, text: GREETING }]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    loadChatHistory().then((stored) => {
      if (stored) setMessages(stored);
    });
  }, []);

  function persist(next: ChatMessage[]) {
    setMessages(next);
    saveChatHistory(next);
  }

  function scrollToEnd() {
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 60);
  }

  async function answerFor(trimmed: string): Promise<string> {
    if (isRatingRequest(trimmed)) {
      const resume = await loadResume();
      const hasContent = !!(resume.name || resume.summary || resume.experience.some((e) => e.bullets));
      return rateCvQualityMessage(hasContent ? scoreResume(resume) : null);
    }
    if (isGreeting(trimmed)) {
      return "Hey! Ask me anything about your resume — layout, wording, cover letters, LinkedIn, career gaps, or get your content quality rated. What do you need help with?";
    }
    if (isScopeQuestion(trimmed)) {
      return `That's right — I'm MR.DRAFTORA, and I focus specifically on CVs, resumes, and job applications so I can give you the most useful help in that area. Here's everything I can do for you:\n${CAPABILITIES_LIST}`;
    }
    if (isCapabilityQuestion(trimmed)) {
      return `Happy to help! Here's what I can do for you:\n${CAPABILITIES_LIST}\nJust ask, and I'll do my best to help.`;
    }
    if (isYes(trimmed)) {
      return 'Sure — what kind of help do you need? For example: layout and design, wording for a section, a cover letter, or rating your resume\'s content quality.';
    }
    if (isNo(trimmed)) {
      return 'Hope you got your solution! Feel free to come back anytime you need more help.';
    }
    if (isAcknowledgement(trimmed)) {
      return "You're welcome! If you need anything else, just let me know.";
    }
    const degreeAnswer = matchDegreeProfile(trimmed);
    if (degreeAnswer) return degreeAnswer;
    return matchAnswer(trimmed);
  }

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    const withUser = [...messages, { fromBot: false, text: trimmed }];
    persist(withUser);
    setDraft('');
    setTyping(true);
    scrollToEnd();
    setTimeout(async () => {
      const answer = await answerFor(trimmed);
      persist([...withUser, { fromBot: true, text: answer }]);
      setTyping(false);
      scrollToEnd();
    }, typingDelayMs());
  }

  async function askChip(label: string, query: string) {
    if (typing) return;
    const withUser = [...messages, { fromBot: false, text: label }];
    persist(withUser);
    setTyping(true);
    scrollToEnd();
    setTimeout(async () => {
      const degreeAnswer = matchDegreeProfile(query);
      const answer = degreeAnswer ?? matchAnswer(query);
      persist([...withUser, { fromBot: true, text: answer }]);
      setTyping(false);
      scrollToEnd();
    }, typingDelayMs());
  }

  function clear() {
    const reset: ChatMessage[] = [{ fromBot: true, text: GREETING }];
    setMessages(reset);
    clearChatHistory();
  }

  const showChips = messages.length <= 1 && !typing;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <ThemedText type="subtitle">MR.DRAFTORA</ThemedText>
          <Pressable onPress={clear}>
            <ThemedText type="smallBold" themeColor="textSecondary">
              Clear
            </ThemedText>
          </Pressable>
        </View>

        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={(_, i) => String(i)}
            contentContainerStyle={styles.messages}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.bubble,
                  item.fromBot
                    ? { alignSelf: 'flex-start', backgroundColor: theme.surface, borderColor: theme.border, borderWidth: 1 }
                    : { alignSelf: 'flex-end', backgroundColor: theme.accent },
                ]}>
                <ThemedText type="small" style={item.fromBot ? undefined : { color: theme.accentContrast }}>
                  {item.text}
                </ThemedText>
              </View>
            )}
            ListFooterComponent={
              <>
                {typing && (
                  <View style={[styles.bubble, { alignSelf: 'flex-start', backgroundColor: theme.surface, borderColor: theme.border, borderWidth: 1 }]}>
                    <ThemedText type="small" themeColor="textFaint">
                      typing…
                    </ThemedText>
                  </View>
                )}
                {showChips && (
                  <View style={styles.chipsWrap}>
                    {CHIPS.map((c) => (
                      <Pressable
                        key={c.query}
                        onPress={() => askChip(c.label, c.query)}
                        style={[styles.chip, { backgroundColor: theme.chipBg }]}>
                        <ThemedText type="small" style={{ color: theme.accent, fontWeight: '600' }}>
                          {c.label}
                        </ThemedText>
                      </Pressable>
                    ))}
                  </View>
                )}
              </>
            }
          />

          <View style={[styles.inputRow, { borderTopColor: theme.border, backgroundColor: theme.surface }]}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder="Type your question..."
              placeholderTextColor={theme.textFaint}
              onSubmitEditing={() => send(draft)}
              style={[styles.input, { color: theme.text, backgroundColor: theme.chipBg }]}
            />
            <Pressable onPress={() => send(draft)} style={[styles.sendBtn, { backgroundColor: theme.accent }]}>
              <ThemedText type="smallBold" style={{ color: theme.accentContrast }}>
                Send
              </ThemedText>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.two,
  },
  messages: { paddingHorizontal: Spacing.three, paddingBottom: Spacing.three, gap: Spacing.two },
  bubble: { maxWidth: '85%', borderRadius: 14, paddingHorizontal: 13, paddingVertical: 10 },
  chipsWrap: { gap: Spacing.one, marginTop: Spacing.one },
  chip: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: 999, alignSelf: 'flex-start' },
  inputRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    padding: Spacing.two,
    borderTopWidth: 1,
    alignItems: 'center',
  },
  input: { flex: 1, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14 },
  sendBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 999 },
});
