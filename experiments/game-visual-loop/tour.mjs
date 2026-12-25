import {play} from './player.mjs';
import {writeFileSync} from 'node:fs';
const n=process.argv[2];const r=await play(n,[{keys:[],ms:2500},...Array.from({length:8},()=>({keys:['ArrowUp'],ms:7000}))]);
r.steps.forEach((s,i)=>{writeFileSync(`tour-${i}.jpg`,s.shot);console.log(n,i,s.text.slice(0,130))});
