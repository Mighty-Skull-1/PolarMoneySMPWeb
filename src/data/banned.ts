/**
 * Everything that's banned in Season 2, apart from the live item list the server sends (/banneditems).
 * Keep in sync with "What's Banned" in public/guide.html and the PolarModGuard config on the server.
 */
export interface BannedEntry {
  name: string;
  detail?: string;
  /** Item names (as the server sends them). If all of these are in the live list, this entry is hidden so nothing shows twice. */
  items?: string[];
}

/** Client mods, texture packs and clients. */
export const BANNED_MODS: BannedEntry[] = [
  { name: 'Minimaps', detail: "Xaero's Minimap, JourneyMap, VoxelMap and any other minimap." },
  { name: 'World maps', detail: "Xaero's World Map and any other map mod." },
  { name: 'Health indicators', detail: "Anything that shows another player's health. Jade and WTHIT count too." },
  { name: 'Player glow and outlines', detail: 'OuterLayerGlow, Player Highlighter, Entity Outliner, or any mod or pack that makes players glow or stand out.' },
  { name: 'Player trackers', detail: 'Anything that shows where other players are or who is nearby.' },
  { name: 'Replay mods', detail: 'Replay Mod, Flashback and any other mod that records the game to watch back with a free camera.' },
  { name: 'Freecam', detail: 'Any mod that moves your camera away from your player.' },
  { name: 'X-ray mods and packs', detail: 'Any mod or texture pack that lets you see through blocks.' },
  { name: 'Hacked clients', detail: 'All of them.' },
];

/** Items, enchants and effects banned by the rules, on top of the server's live list. */
export const BANNED_ITEMS_BY_RULE: BannedEntry[] = [
  { name: 'Ice and sponges', items: ['Ice', 'Sponge'] },
  { name: 'Spectral arrows', items: ['Spectral Arrow'] },
  { name: 'Debuffs' },
  { name: 'Thorns' },
  { name: 'Punch I and Punch II' },
];

/** Things you can't do in game. */
export const BANNED_ACTIONS: BannedEntry[] = [
  { name: 'F3 pie chart' },
  { name: 'F3 + A' },
  { name: 'High FOV to find bases or players' },
  { name: 'Stream sniping' },
  { name: 'Cross-teaming' },
  { name: 'Targeting one team on purpose' },
  { name: 'TNT traps' },
  { name: 'Draining', detail: 'Web draining is fine.' },
  { name: 'Spawn camping after a raid' },
  { name: 'Killing someone with no gear more than once' },
];
