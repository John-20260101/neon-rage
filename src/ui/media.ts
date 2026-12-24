/** Static image maps for the React UI (files live under public/images). */

export const AVATAR: Record<string, string> = {
  rex: 'images/avatar-rex.png',
  luna: 'images/avatar-luna.png',
  bruno: 'images/avatar-bruno.png'
};

export const BOSS_IMG: Record<string, string> = {
  razor: 'images/bosses/razor.webp',
  titan: 'images/bosses/titan.webp',
  vector: 'images/bosses/vector.webp',
  raven: 'images/bosses/raven.webp',
  nyx: 'images/bosses/nyx.webp',
  house: 'images/bosses/house.webp',
  vprime: 'images/bosses/vprime.webp',
  rex: AVATAR.rex,
  luna: AVATAR.luna,
  bruno: AVATAR.bruno
};

export const ENEMY_IMG: Record<string, string> = {
  punk: 'images/enemies/punk.webp',
  blade: 'images/enemies/blade.webp',
  brute: 'images/enemies/brute.webp',
  kicker: 'images/enemies/kicker.webp',
  boxer: 'images/enemies/boxer.webp',
  whip: 'images/enemies/whip.webp',
  gunner: 'images/enemies/gunner.webp',
  siren: 'images/enemies/siren.webp',
  viper: 'images/enemies/viper.webp',
  wrecker: 'images/enemies/wrecker.webp'
};

export const CHAR_CARD_BG: Record<string, string> = {
  rex: 'images/char-rex.webp',
  luna: 'images/char-luna.webp',
  bruno: 'images/char-bruno.webp'
};

export const DIFFICULTY_BG: Record<string, string> = {
  easy: 'images/difficulty-easy.webp',
  normal: 'images/difficulty-normal.webp',
  hard: 'images/difficulty-hard.webp'
};

export const STAGE_CARD_BG: Record<string, string> = {
  '01': 'images/stages/01-dockside.webp',
  '02': 'images/stages/02-line07.webp',
  '03': 'images/stages/03-v-roof.webp',
  '04': 'images/stages/04-neon-garden.webp',
  '05': 'images/stages/05-the-house.webp',
  '06': 'images/stages/06-v-core.webp'
};

export const ENDING_BG: Record<string, string> = {
  rex: 'images/endings/rex.webp',
  luna: 'images/endings/luna.webp',
  bruno: 'images/endings/bruno.webp'
};

export const bg = (url: string) => ({ backgroundImage: `url("${url}")` });
