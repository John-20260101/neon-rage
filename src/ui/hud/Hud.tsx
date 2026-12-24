import type { BossVm, EnemyVm, HudVm } from '../../game/uiStore';
import { AVATAR, BOSS_IMG, ENEMY_IMG, bg } from '../media';

const UPGRADE_META = [
  { key: 'speed', label: '速', color: '#29e7ff', title: '移动速度' },
  { key: 'attack', label: '攻', color: '#ff5b6b', title: '攻击速度' },
  { key: 'defense', label: '防', color: '#57e389', title: '防御' }
] as const;

function Meter({ ratio, ghost, low }: { ratio: number; ghost?: number; low?: boolean }) {
  return (
    <div className="relative h-[max(6px,0.55cqw)] w-full overflow-hidden border border-white/20 bg-[#08060f]/85">
      {ghost !== undefined && (
        <i
          className="rank-bar absolute inset-0 origin-left bg-white/35"
          style={{ transform: `scaleX(${ghost})` }}
        />
      )}
      <i
        className={`rank-bar absolute inset-0 origin-left ${low ? 'bg-blood' : 'bg-gradient-to-r from-pink via-[#ff7a45] to-gold'}`}
        style={{ transform: `scaleX(${ratio})` }}
      />
    </div>
  );
}

function EnemyCard({ enemy }: { enemy: EnemyVm }) {
  return (
    <div
      className="flex items-center gap-[.55cqw] border border-white/10 bg-[#07050d]/70 px-[.5cqw] py-[.4cqw] backdrop-blur-[2px]"
      style={{ ['--accent' as string]: enemy.accent, borderColor: 'color-mix(in srgb, var(--accent) 45%, transparent)' }}
    >
      <div
        className="h-[3.1cqw] w-[2.6cqw] min-h-[26px] min-w-[22px] shrink-0 border border-white/20 bg-cover"
        style={bg(ENEMY_IMG[enemy.key] || ENEMY_IMG.punk)}
      />
      <div className="min-w-[9cqw]">
        <div className="flex items-baseline gap-[.4cqw] whitespace-nowrap">
          <span className="text-[max(7px,0.46cqw)] tracking-[.16em] text-white/45">TARGET</span>
          <b className="text-[max(8px,0.62cqw)] tracking-[.08em] text-[var(--accent)]">{enemy.label}</b>
        </div>
        <div className="mt-[.25cqw] flex items-center gap-[.45cqw]">
          <div className="flex-1">
            <Meter ratio={enemy.ratio} low={enemy.low} />
          </div>
          <span className={`text-[max(7px,0.52cqw)] tabular-nums ${enemy.low ? 'text-blood' : 'text-white/70'}`}>
            {enemy.hp} / {enemy.maxHp}
          </span>
        </div>
      </div>
    </div>
  );
}

function BossRow({ boss, second }: { boss: BossVm; second?: boolean }) {
  return (
    <div className="flex items-center gap-[.7cqw]">
      <div
        className="h-[3.6cqw] w-[3.6cqw] min-h-[30px] min-w-[30px] shrink-0 border border-white/25 bg-cover"
        style={bg(BOSS_IMG[boss.key] || BOSS_IMG.razor)}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-[1cqw]">
          <span className="text-[max(7px,0.5cqw)] tracking-[.2em] text-[#ff8f8f]">
            WARNING // {second ? 'BOSS 2' : 'BOSS'}
          </span>
          <b className="truncate text-[max(9px,0.78cqw)] tracking-[.06em] text-gold">{boss.label}</b>
        </div>
        <div className="mt-[.3cqw] flex items-center gap-[.6cqw]">
          <div className="flex-1">
            <Meter ratio={boss.ratio} low={boss.low} />
          </div>
          <span className={`w-[5.2cqw] text-right text-[max(7px,0.55cqw)] tabular-nums ${boss.low ? 'text-blood' : 'text-white/75'}`}>
            {boss.hp} / {boss.maxHp}
          </span>
        </div>
      </div>
    </div>
  );
}

export function BossBars({ bosses }: { bosses: BossVm[] }) {
  if (!bosses.length) return null;
  return (
    <div className="pointer-events-none absolute left-1/2 top-[6.2cqw] z-[16] flex w-[54%] -translate-x-1/2 flex-col gap-[.7cqw]">
      {bosses.map((b, i) => (
        <BossRow key={b.label + i} boss={b} second={i === 1} />
      ))}
    </div>
  );
}

export function Hud({ hud }: { hud: HudVm }) {
  const upg = hud.upgrades;
  return (
    <div
      className="hud-shadow pointer-events-none absolute inset-x-0 top-0 z-[15] grid grid-cols-[1fr_auto_1fr_auto] items-start gap-[1.4cqw] px-[1.6cqw] pb-[2.4cqw] pt-[1.25cqw]"
      style={{ background: 'linear-gradient(to bottom, rgba(4,2,10,.86), rgba(4,2,10,.38) 65%, transparent)' }}
    >
      <div className="flex min-w-0 items-center gap-[.7cqw]">
        <div
          className="h-[max(40px,4.3cqw)] w-[max(32px,3.45cqw)] shrink-0 border border-gold/50 bg-cover"
          style={bg(AVATAR[hud.charKey] || AVATAR.rex)}
          aria-label={`${hud.name} 头像`}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-[.6cqw]">
            <b className="text-[max(10px,0.8cqw)] tracking-[.14em]">{hud.name}</b>
            <span className="text-[max(10px,0.9cqw)] font-bold text-gold">×{hud.lives}</span>
          </div>
          <div className="mt-[.25cqw] w-[min(30cqw,420px)]">
            <Meter ratio={hud.ratio} ghost={hud.ghostRatio} low={hud.low} />
          </div>
          <div className="mt-[.3cqw] flex items-center gap-[1cqw] text-[max(8px,0.6cqw)]">
            <span className={hud.weapon === 'FISTS' ? 'text-white/55' : 'text-cyan'}>{hud.weapon}</span>
            <span className="text-white/50">必杀 -{hud.specialCost} HP</span>
          </div>
          <div className="mt-[.2cqw] text-[max(8px,0.58cqw)] text-gold/90">◈ 超必杀 ×{hud.overdrive}</div>
          {upg && (
            <div className="mt-[.45cqw] flex flex-wrap gap-x-[.9cqw] gap-y-[.25cqw]">
              {UPGRADE_META.map((m) => {
                const u = upg[m.key];
                const text = u.level >= u.max ? `Lv.${u.level} MAX` : `Lv.${u.level} ${u.progress}/${u.max}`;
                return (
                  <span key={m.key} className="inline-flex items-center gap-[.3cqw] text-[max(8px,0.58cqw)]" title={m.title}>
                    <i className="inline-block h-[1.1cqw] w-[1.1cqw] min-h-[9px] min-w-[9px] rounded-[2px]" style={{ background: m.color }} />
                    <span style={{ color: m.color }}>{m.label} {text}</span>
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="hidden flex-col items-center gap-[.2cqw] pt-[.2cqw] text-center min-[520px]:flex">
        <span className="text-[max(8px,0.62cqw)] tracking-[.2em] text-white/55">{hud.stageLabel}</span>
        <span className="text-[max(10px,0.8cqw)] font-bold tracking-[.08em] text-gold">{hud.goal}</span>
      </div>

      <div className="flex flex-col items-end gap-[.35cqw] text-right">
        <div className="flex items-baseline gap-[.6cqw]">
          <span className="text-[max(7px,0.5cqw)] tracking-[.2em] text-white/45">SCORE</span>
          <b className="text-[max(11px,0.95cqw)] tabular-nums tracking-[.1em]">{hud.score}</b>
        </div>
        <div className="flex items-baseline gap-[.6cqw]">
          <span className="text-[max(7px,0.5cqw)] tracking-[.2em] text-white/45">COMBO</span>
          <b className={`text-[max(12px,1.1cqw)] italic ${hud.comboHot ? 'text-gold' : hud.combo > 0 ? 'text-white' : 'text-white/35'}`}>
            ×{hud.combo}
          </b>
        </div>
      </div>

      <div className="hidden self-start min-[760px]:block">{hud.enemy && <EnemyCard enemy={hud.enemy} />}</div>
    </div>
  );
}
