import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as ann from  "../data/ann.js";




export const [tAnn, tMod, tNew]=[0, 1, 2];












export function mk (id,type,annId,date,nick,isSale,stocks,cash,fees) { sys.$params(arguments.length, 9); return [ id, type, annId, date, nick, isSale, stocks, cash, fees];}export const id = 0;export const type = 1;export const annId = 2;export const date = 3;export const nick = 4;export const isSale = 5;export const stocks = 6;export const cash = 7;export const fees = 8;



export  function fromAnn( a)  {sys.$params(arguments.length, 1);  return mk( 
    -1, tAnn, a[ann.id], time.toStr(a[ann.date]), a[ann.nick], a[ann.isSale],
    a[ann.stocks], a[ann.cash], Math.abs(a[ann.cash] - (a[ann.stocks] * a[ann.price]))
  );};
