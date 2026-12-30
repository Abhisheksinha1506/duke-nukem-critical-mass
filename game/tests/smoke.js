'use strict';
global.DATA = require('../js/data.js');
const D = global.DATA;
const SIM = require('../js/sim.js');
let pass=0,fail=0;
const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('FAIL:',m)}};
const s=SIM.create();
ok(s.phase==='title','title');
SIM.start(s);ok(s.phase==='play','start');
ok(s.s.player.armor===50,'armor system (Duke-style)');
const NOP={up:false,down:false,left:false,right:false,fire:false,mouseFire:false,weaponKey:false,kick:false,aimX:240,aimY:100};
for(let i=0;i<300;i++)SIM.step(s,NOP,1/60);
ok(s.s.enemies.length>0,'wave 1 spawns');
const x0=s.s.player.x;
for(let i=0;i<30;i++)SIM.step(s,{...NOP,right:true},1/60);
ok(s.s.player.x>x0,'player moves');
// weapon cycle pistol->shotgun
s.s.player.weapon='pistol';
SIM.step(s,{...NOP,weaponKey:true},1/60);
ok(s.s.player.weapon==='shotgun','weapon cycle');
// shotgun pellets + ammo
const a0=s.s.player.ammo.shotgun;
for(let i=0;i<60;i++)SIM.step(s,{...NOP,fire:true,aimX:s.s.player.x,aimY:s.s.player.y-100},1/60);
ok(s.s.player.ammo.shotgun<a0,'shotgun consumes ammo');
// kick damages nearby enemy
s.s.player.kickCd=0;
s.s.enemies=[{type:'trooper',x:s.s.player.x,y:s.s.player.y-30,hp:100,maxHp:100,fireCd:99,weave:0,hitT:0,dead:false,strafe:1,r:10}];
const ehp=s.s.enemies[0].hp;
SIM.step(s,{...NOP,kick:true,aimX:s.s.player.x,aimY:s.s.player.y-30},1/60);
ok(s.s.enemies[0].hp<ehp||s.s.enemies[0].dead,'kick damages enemy');
// armor absorbs before hp
const s2=SIM.create();SIM.start(s2);
s2.s.player.iframes=0;s2.s.player.armor=50;s2.s.player.hp=100;
s2.s.bullets.push({x:s2.s.player.x,y:s2.s.player.y,vx:0,vy:0,life:1,dmg:30,friendly:false});
SIM.step(s2,NOP,1/60);
ok(s2.s.player.hp===100&&s2.s.player.armor===20,'armor absorbs damage first');
// full run -> win (god mode)
const s3=SIM.create();SIM.start(s3);
let guard=0;
while(s3.phase!=='win'&&s3.phase!=='lose'&&guard++<300000){
  s3.s.player.hp=1e9;s3.s.player.armor=50;s3.s.player.iframes=0;
  s3.s.player.weapon='chaingun';s3.s.player.ammo.chaingun=99999;
  const t=s3.s.enemies[0];
  SIM.step(s3,{...NOP,fire:true,aimX:t?t.x:240,aimY:t?t.y:300},1/60);
}
ok(s3.phase==='win','5 waves incl boss -> win');
// death
const s4=SIM.create();SIM.start(s4);
s4.s.player.ifrimes=0;s4.s.player.iframes=0;s4.s.player.armor=0;
for(let i=0;i<4000&&s4.phase==='play';i++){
  s4.s.enemies=[{type:'brute',x:s4.s.player.x,y:s4.s.player.y-5,hp:99999,maxHp:99999,fireCd:99,weave:0,hitT:0,dead:false,strafe:1,r:14}];
  SIM.step(s4,NOP,1/60);
}
ok(s4.phase==='lose','lethal -> lose');
// page shell: canvas plus every script, in dependency order
const fs=require('fs'),path=require('path');
const page=path.join(__dirname,'..','index.html');
const html=fs.existsSync(page)?fs.readFileSync(page,'utf8'):'';
ok(/<canvas id="game" width="480" height="640">/.test(html),'index.html has the game canvas');
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
ok(scripts.join()==='js/data.js,js/sim.js,js/render.js,js/game.js','index.html loads scripts in order');
console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail?1:0);
