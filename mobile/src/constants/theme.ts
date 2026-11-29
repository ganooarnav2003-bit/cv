/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#101828',
    background: '#EAF1FB',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#F2F4F7',
    textSecondary: '#475467',
    textFaint: '#98A2B3',
    border: '#E4E7EC',
    accent: '#15803D',
    accentLight: '#22C55E',
    accentContrast: '#FFFFFF',
    chipBg: '#F2F4F7',
    surface: '#FFFFFF',
    danger: '#DC2626',
  },
  dark: {
    text: '#34D399',
    background: '#070D09',
    backgroundElement: '#0F1712',
    backgroundSelected: '#13241A',
    textSecondary: '#10B981',
    textFaint: '#047857',
    border: '#1E2E22',
    accent: '#22C55E',
    accentLight: '#4ADE80',
    accentContrast: '#04130B',
    chipBg: '#132019',
    surface: '#0F1712',
    danger: '#F87171',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
