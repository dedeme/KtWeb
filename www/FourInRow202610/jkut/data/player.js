import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';






export const Tps = ["(machine0)", "(machine1)", "(machine2)"];










export function mk (mid,type,tm,trainings,points,draws,qerror) { sys.$params(arguments.length, 7); return [ mid, type, tm, trainings, points, draws, qerror];}export const mid = 0;export const type = 1;export const tm = 2;export const trainings = 3;export const points = 4;export const draws = 5;export const qerror = 6;



export  function typeToStr(p)  {sys.$params(arguments.length, 1); return (  
    sys.$eq(p[type],Tps[0])? "·":
    sys.$eq(p[type],Tps[1])? "-":

     "*"
  );};
