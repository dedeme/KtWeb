import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as rpSale from  "../data/irpf/rpSale.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const II =sys.$checkNull( i18n.tlt);








export function mk (nick,date,profits,ok,cause) { sys.$params(arguments.length, 5); return [ nick, date, profits, ok, cause];}export const nick = 0;export const date = 1;export const profits = 2;export const ok = 3;export const cause = 4;




export  function fromSale(nick,  sale)  {sys.$params(arguments.length, 2);
   return mk(
    nick, time.toStr(sale[rpSale.date]), sale[rpSale.value] - sale[rpSale.acquisition],
    cts.wrong, II("No checked")
  );};



export  function eq(ok1, ok2)  {sys.$params(arguments.length, 2); 
  return sys.$eq(ok1[nick] , ok2[nick]) &&
  sys.$eq(ok1[date] , ok2[date]) &&
  math.eq(ok1[profits], ok2[profits], 2)
;};



export  function mkId(ok)  {sys.$params(arguments.length, 1);  return js.w([ok[nick], ok[date], ok[profits]]);};
