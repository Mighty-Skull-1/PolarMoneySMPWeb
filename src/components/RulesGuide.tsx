import React, { useState } from 'react';
import type { BannedItem } from '../types/tournament';
import { BANNED_ACTIONS, BANNED_ITEMS_BY_RULE, BANNED_MODS } from '../data/banned';
import { Ban, Compass, Gift, Target, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react';

// Shown until the server sends its live list (matches the main server's list).
const DEFAULT_BANNED: BannedItem[] = [
  { name: 'Ender Pearl', reason: 'Ender Pearls are disabled for competitive tournament balance', alternative: 'None / Standard Movement' },
  { name: 'Wind Charge', reason: 'Wind Charges are disabled for competitive tournament balance', alternative: 'None / Standard Movement' },
  { name: 'Trident', reason: 'Not allowed in the tournament', alternative: '' },
  { name: 'Mace', reason: 'Not allowed in the tournament', alternative: '' },
  { name: 'Spears', reason: 'Not allowed in the tournament', alternative: '' },
  { name: 'Enchanted Golden Apple', reason: 'Not allowed in the tournament', alternative: '' },
];

interface ServerRule {
  title: string;
  detail?: string;
  /** Green "allowed" card: something players might assume is banned but isn't. */
  allowed?: boolean;
}

// Keep in sync with the "Server Rules" list in public/guide.html.
const SERVER_RULES: ServerRule[] = [
  { title: 'No unfair advantages', detail: "No health indicators, player glow or outline mods, player trackers, minimaps, world maps, replay mods, Freecam, X-ray packs, X-ray mods or hacked clients. If you're unsure whether a mod is allowed, ask an admin before you launch your game with it. Using a mod that isn't approved gets a fine." },
  { title: 'No stream sniping', detail: 'Stream sniping is strictly not allowed. Take this rule seriously. Suspected cases may be reviewed.' },
  { title: 'No TNT traps', detail: 'TNT traps are not allowed. Use common sense in PvP. No loopholing or exploiting game mechanics.' },
  { title: 'No targeting teams', detail: "You can't go after one other team on purpose. Don't try to loophole this rule." },
  { title: 'No cross-teaming', detail: 'Working together with other teams is not allowed.' },
  { title: 'No draining', detail: 'Draining is not allowed, but web draining is.' },
  { title: 'Naked kills: once only', detail: "You can kill someone with no gear, but after that you can't kill them again until they're geared." },
  { title: 'No ice or sponges' },
  { title: 'No debuffs' },
  { title: 'No spectral arrows' },
  { title: 'No Thorns' },
  { title: 'No Punch I or Punch II' },
  { title: 'No spawn camping after a raid', detail: "If you raid someone's base and they respawn there, you can't wait out their timer just to kill them again." },
  { title: 'No high FOV to find bases or players', detail: "Don't turn your FOV up to spot bases or players." },
  { title: 'No F3 + A' },
  { title: 'No F3 pie chart', detail: 'Using the F3 debug pie chart to find chests, bases or anything else is not allowed.' },
  { title: '50-minute grace period', detail: 'You get 50 minutes of grace from the first time you log on, and again every time you die.' },
  { title: 'Lava is allowed', allowed: true },
  { title: 'AFK killing is allowed', allowed: true },
  { title: 'Base griefing and stealing are allowed', detail: "You can grief and steal from other players' bases.", allowed: true },
];

interface RulesGuideProps {
  /** Live list from the server (/banneditems). Undefined until the server sends it. */
  banned?: BannedItem[];
}

export const RulesGuide: React.FC<RulesGuideProps> = ({ banned }) => {
  const bannedList = banned ?? DEFAULT_BANNED;
  // Rule-based bans that the server's own list doesn't already show.
  const liveNames = new Set(bannedList.map((b) => b.name.toLowerCase()));
  const extraBans = BANNED_ITEMS_BY_RULE.filter((b) => !b.items?.every((i) => liveNames.has(i.toLowerCase())));
  const [activeTab, setActiveTab] = useState<'rules' | 'banned' | 'events' | 'currencies'>('rules');

  return (
    <div className="mt-12 bg-slate-900/60 rounded-2xl border border-slate-800 p-6 shadow-xl backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" /> TOURNAMENT HANDBOOK & MECHANICS
          </h2>
          <p className="text-xs text-slate-400">
            Season 2 rules, economy and events for Polar Money SMP ·{' '}
            <a href="./guide.html" className="text-amber-400 hover:text-amber-300 font-semibold">
              Read the full tournament guide →
            </a>
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-950/80 rounded-xl border border-slate-800 w-fit">
          <button
            onClick={() => setActiveTab('rules')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'rules'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Server Rules
          </button>
          <button
            onClick={() => setActiveTab('currencies')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'currencies'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Currencies & Economy
          </button>
          <button
            onClick={() => setActiveTab('banned')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'banned'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            What&apos;s Banned
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'events'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Live Events
          </button>
        </div>
      </div>

      {/* Server rules */}
      {activeTab === 'rules' && (
        <div>
          <div className="mb-4 p-4 rounded-xl bg-rose-950/30 border border-rose-900/50 text-sm text-rose-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 mt-0.5 flex-none text-rose-400" />
            <span><strong>Breaking a rule = a fine.</strong> Fines take a portion of your team&apos;s money, so one person breaking the rules costs the whole team. Please follow all the rules.</span>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {SERVER_RULES.map((rule, i) => (
              <li
                key={rule.title}
                className={`flex gap-3 p-4 rounded-xl border ${
                  rule.allowed ? 'bg-emerald-950/20 border-emerald-900/40' : 'bg-slate-950/60 border-slate-800'
                }`}
              >
                <span
                  className={`flex-none w-7 h-7 rounded-lg text-sm font-black flex items-center justify-center ${
                    rule.allowed ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'
                  }`}
                >
                  {i + 1}
                </span>
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    {rule.title}
                    {rule.allowed && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300">ALLOWED</span>
                    )}
                  </h4>
                  {rule.detail && <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{rule.detail}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Tab 1: Currencies */}
      {activeTab === 'currencies' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-amber-400 text-sm">🎒 Draft: Item Bidding</h4>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-500/10 text-sky-300">New in Season 2</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              Captains spend their Draft Credits by right-clicking bid items in their hotbar (+5, +10 or +25). There is no bid timer: the auctioneer calls SOLD. Captains are S tier; everyone else is drafted from tiers A, B, C and D (one per tier, per team).
            </p>
            <div className="text-[11px] text-slate-400 bg-slate-900 p-2 rounded border border-slate-800">
              Season 1 used typed /bid commands and 30-second auctions.
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-emerald-400 text-sm">💰 Game Credits</h4>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300">Primary Economy</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              Earned from player kills (S 30, A 25, B 20, C 15, D 10), capturing Capture Points, placing in Bingo and placing in the Team Deathmatch. Determines the final team standings on the leaderboard!
            </p>
            <div className="text-[11px] text-slate-400 font-mono bg-slate-900 p-2 rounded border border-slate-800">
              Command: /leaderboard (Ranks squads by Game Credits)
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: everything that's banned. Items at the top of the list come live from the server (/banneditems). */}
      {activeTab === 'banned' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-900/50 text-sm text-rose-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 mt-0.5 flex-none text-rose-400" />
            <span>
              <strong>The server checks your mods when you join.</strong> If it finds a banned one, you get kicked until you remove it. Renaming the file doesn&apos;t hide it. Using a banned mod also gets your team a fine.
            </span>
          </div>

          <section>
            <h3 className="font-black text-white text-sm mb-3">🖥️ Mods and texture packs</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {BANNED_MODS.map((mod) => (
                <li key={mod.name} className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 flex gap-2.5">
                  <Ban className="w-4 h-4 mt-0.5 flex-none text-rose-400" />
                  <div>
                    <h4 className="font-bold text-rose-300 text-sm">{mod.name}</h4>
                    {mod.detail && <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{mod.detail}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-slate-200 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 mt-0.5 flex-none text-emerald-400" />
              <span>Not sure if your mod is allowed? <strong>Ask an admin before you join.</strong></span>
            </p>
          </section>

          <section>
            <h3 className="font-black text-white text-sm mb-3">🎒 Items, enchants and effects</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {bannedList.map((item) => (
                <li key={item.name} className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 flex gap-2.5">
                  <Ban className="w-4 h-4 mt-0.5 flex-none text-rose-400" />
                  <div>
                    <h4 className="font-bold text-rose-300 text-sm">{item.name}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{item.reason || 'Not allowed in the tournament.'}</p>
                    {item.alternative && (
                      <p className="text-[11px] text-slate-400 mt-1">
                        <span className="font-semibold text-slate-300">Use instead:</span> {item.alternative}
                      </p>
                    )}
                  </div>
                </li>
              ))}
              {extraBans.map((item) => (
                <li key={item.name} className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 flex items-center gap-2.5">
                  <Ban className="w-4 h-4 flex-none text-rose-400" />
                  <h4 className="font-bold text-rose-300 text-sm">{item.name}</h4>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-black text-white text-sm mb-3">⚔️ Things you can&apos;t do</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
              {BANNED_ACTIONS.map((action) => (
                <li key={action.name} className="flex items-start gap-2 text-sm text-slate-200">
                  <Ban className="w-3.5 h-3.5 mt-1 flex-none text-rose-400" />
                  <span>
                    {action.name}
                    {action.detail && <span className="text-slate-400"> ({action.detail.replace(/\.$/, '')})</span>}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-slate-400">The full rules, with what each one means, are in the Server Rules tab.</p>
          </section>
        </div>
      )}

      {/* Tab 3: Events */}
      {activeTab === 'events' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-sky-300" />
              <h4 className="font-bold text-white text-sm">Capture Points</h4>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300">NEW</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              There are 8 points around the map and 5 open each day, 2 at a time. Each zone is a <strong>16 x 16</strong> square. The team with the <strong>most players inside</strong> holds the point, and whoever holds it when the <strong>12-minute</strong> timer ends captures it for <strong>+75 credits</strong>. The timer only goes up: if another team takes over, it carries on from where it was. More teammates inside makes it faster (2 players take 8 minutes, 3 take 6, 5 or more take 4). If it&apos;s tied at the end, it goes to overtime.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="flex items-center gap-2 mb-2">
              <Gift className="w-4 h-4 text-slate-500" />
              <h4 className="font-bold text-slate-300 text-sm">Removed for Season 2</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-300">King of the Hill</strong>, <strong className="text-slate-300">Proximity Airdrops</strong> and the <strong className="text-slate-300">tracker compass</strong> are gone this season.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="flex items-center gap-2 mb-2">
              <Compass className="w-4 h-4 text-blue-400" />
              <h4 className="font-bold text-white text-sm">5x5 Lockout Bingo</h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              A 5x5 board of survival tasks, revealed to everyone at the same moment when bingo starts. It's lockout: the first team to complete a task claims the square and nobody else can get it. Items you had before bingo started don't count. When bingo ends, most squares wins: <strong>+150 / +120 / +100 / +50</strong> for 1st to 4th.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <h4 className="font-bold text-white text-sm">Final Fight: Team Deathmatch</h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              The last event of the tournament: every team fights. Die and you are out of the deathmatch (you spectate until it ends, then you are back in the game). When everyone on your team is out, your team is out: first team out finishes 4th, the last team standing wins. Placings: <strong>1st +125</strong>, <strong>2nd +100</strong>, <strong>3rd +75</strong>, <strong>4th +50</strong>. Every kill is worth <strong>+20 more</strong> than usual, and every 4 minutes a <strong>bounty tier</strong> glows and is worth another <strong>+20</strong>. Fight whoever you want, but <strong>no focusing one team the whole deathmatch</strong> (fine). Logging out counts as being knocked out. When it ends, the team with the most Game Credits on the leaderboard wins Polar Money SMP Season 2!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
