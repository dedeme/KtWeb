import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as model from  "../data/model.js";















export function mk (md,Params,paramsIx,assets,cash,withdrawals,Portfolio,Jail,days,sales,Orders) { sys.$params(arguments.length, 11); return [ md, Params, paramsIx, assets,
    cash, withdrawals, Portfolio, Jail, days, sales, Orders];}export const md = 0;export const Params = 1;export const paramsIx = 2;export const assets = 3;export const cash = 4;export const withdrawals = 5;export const Portfolio = 6;export const Jail = 7;export const days = 8;export const sales = 9;export const Orders = 10;



export  function id(i)  {sys.$params(arguments.length, 1);  return i[md][model.id] + js.w(i[Params]);};
