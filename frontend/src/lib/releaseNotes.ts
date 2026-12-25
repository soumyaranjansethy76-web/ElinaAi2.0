/**
 * What changed in each version of the phone app, newest first. It ships inside the app, so
 * "What's new" works without internet. A test fails when the app's version has no notes here.
 */
export type Notes = { version: string; items: [title: string, text: string][] };

export const NOTES: Notes[] = [
  {
    version: '1.0.6',
    items: [
      ['Elena AI Assistant', 'Rebranded as Elena, a warm and intelligent female AI assistant tuned for Xiaomi Pad 7 (HyperOS / split-screen / aarch64).'],
      ['Female voice and persona', 'Defaults to a female voice and fixes the few-shot persona prompt so Elena always stays in character.'],
      ['Tablet and Android fixes', 'Dynamic Pilot overlay resizing on rotation, tablet camera fallback, Gemma download safety, native CORS streaming for OpenAI, and safe dialer/settings fallbacks.'],
      ['Your language', 'Elena answers in the language you speak, English or Hindi.'],
      ['Your own look', 'The neural orb is the default in Elena’s calm violet palette. Choose another in Settings, Look and theme.'],
      ['Updates from inside the app', 'Checks this repository’s GitHub releases for new APK builds.'],
    ],
  },
  {
    version: '1.0.4',
    items: [
      ['Pilot works inside apps', 'It taps, scrolls and writes, and asks before it posts, sends, buys or deletes.'],
      ['Answers without your PC', 'Weather, news and web search.'],
      ['Memory', 'Say “Remember that I park on level 3”. Later ask “Where did I park?”'],
      ['Timers, alarms and reminders', 'They also work when your clock app only takes alarms.'],
    ],
  },
  {
    version: '1.0.3',
    items: [['Instant commands', 'Alarms, timers, music, volume, flashlight, calls and opening apps, without an AI key.']],
  },
  {
    version: '1.0.2',
    items: [
      ['Pilot', 'Tap the crosshair and say what to do. Ultron taps and types for you.'],
      ['Safer keys', 'Your AI keys are encrypted on the phone.'],
    ],
  },
  {
    version: '1.0.1',
    items: [['Ultron on your phone', 'Talk, type or show it something with the camera. On its own, or linked to your PC.']],
  },
];

const SEEN = 'ultron.notes.seen';

/** The notes to show once after an update. A first install has nothing to compare, so it gets none. */
export function unseenNotes(version: string): Notes | null {
  const mine = version.split('-')[0];
  if (!mine || localStorage.getItem(SEEN) === mine) return null;
  const usedBefore = localStorage.getItem(SEEN) || localStorage.getItem('ultron.setup') || localStorage.getItem('ultron.settings');
  const notes = NOTES.find((n) => n.version === mine);
  if (usedBefore && notes) return notes;
  notesSeen(mine);
  return null;
}
export const notesSeen = (version: string) => localStorage.setItem(SEEN, version.split('-')[0]);
