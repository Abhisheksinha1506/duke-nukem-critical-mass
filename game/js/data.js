'use strict';
// Duke Nukem: Critical Mass — Fan Tribute.
// Evidence: DNCM 0.9.5219 [USA][Debug].nds (~116MB debug build) + 7
// tech-demo ROMs: DUKECM, 3D_SideScroll_Tech, Duke, Duke B, boss,
// Duke_nawia_0.199. Third-person run-and-gun action; Humvee sections;
// boss encounter prototyped. Invented tribute.
const DATA = (() => {
  const WORLD = { w: 480, h: 640 };
  const PLAYER = {
    x: 240, y: 560, speed: 175, radius: 11,
    hp: 100, armor: 50, maxHp: 100, maxArmor: 50,
    weapon: 'pistol',
    guns: {
      pistol:   { dmg: 10, rate: 6,  spread: 0.04, speed: 400, ammo: Infinity, name: 'Pistol' },
      shotgun:  { dmg: 7,  rate: 2.2,spread: 0.16, speed: 340, ammo: 40,      name: 'Shotgun', pellets: 6 },
      chaingun: { dmg: 5,  rate: 12, spread: 0.10, speed: 420, ammo: 200,     name: 'Chaingun' },
    },
    kickDmg: 20, kickRange: 40, kickCd: 0.5,
  };
  const ENEMIES = {
    trooper: { hp: 35, speed: 75,  dmg: 8,  score: 100, color: '#6d4c41', r: 10, range: 240, ranged: true },
    drone:   { hp: 20, speed: 110, dmg: 6,  score: 150, color: '#90a4ae', r: 8,  range: 200, ranged: true },
    brute:   { hp: 90, speed: 45,  dmg: 16, score: 300, color: '#4e342e', r: 14, range: 60,  ranged: false },
    boss:    { hp: 800, speed: 60, dmg: 18, score: 2500, color: '#b71c1c', r: 28, range: 999, ranged: true },
  };
  const MISSION = { waves: 5, waveGap: 2.2 };
  const POWERUPS = [
    { type: 'hp', label: 'MEDKIT', color: '#66bb6a' },
    { type: 'armor', label: 'ARMOR', color: '#42a5f5' },
    { type: 'ammo', label: 'AMMO', color: '#ffd54f' },
  ];
  return { WORLD, PLAYER, ENEMIES, MISSION, POWERUPS };
})();
if (typeof module !== 'undefined') module.exports = DATA;
