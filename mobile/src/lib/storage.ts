import AsyncStorage from '@react-native-async-storage/async-storage';

import { emptyResume, ResumeData } from '@/data/resume';

const RESUME_KEY = 'draftora_resume_v1';
const CHAT_KEY = 'draftora_chat_history_v1';

export type ChatMessage = { fromBot: boolean; text: string };

export async function loadResume(): Promise<ResumeData> {
  try {
    const raw = await AsyncStorage.getItem(RESUME_KEY);
    if (!raw) return emptyResume();
    const parsed = JSON.parse(raw);
    return { ...emptyResume(), ...parsed };
  } catch {
    return emptyResume();
  }
}

export async function saveResume(resume: ResumeData): Promise<void> {
  try {
    await AsyncStorage.setItem(RESUME_KEY, JSON.stringify(resume));
  } catch {
    // ignore — this is a nice-to-have persistence layer, not a hard requirement
  }
}

export async function loadChatHistory(): Promise<ChatMessage[] | null> {
  try {
    const raw = await AsyncStorage.getItem(CHAT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function saveChatHistory(messages: ChatMessage[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CHAT_KEY, JSON.stringify(messages));
  } catch {
    // ignore
  }
}

export async function clearChatHistory(): Promise<void> {
  try {
    await AsyncStorage.removeItem(CHAT_KEY);
  } catch {
    // ignore
  }
}
