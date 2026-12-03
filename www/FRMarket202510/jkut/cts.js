import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';




const Q =sys.$checkNull( ui.q);



export const appName = "FRMarket";


export const version = "202510";


export const foot =sys.$checkNull( Q("table")
  .klass("main")
  .add(Q("tr")
    .add(Q("td")
      .add(Q("hr"))))
  .add(Q("tr")
    .add(Q("td")
      .style("text-align: right;color:#808080;font-size:x-small;")
      .html(str.fmt("- © ºDeme. %v (%v) -", [appName, version])))))
;



export const {daily, weekly, monthly} ={"daily":"daily", "weekly":"weekly", "monthly":"monthly"};


export const Periods = [daily, weekly, monthly];


export const datesInPeriodV = [1];


export const initialCapitalV = [1];


export const evalStepsV = [1];


export const ydaysV = [1];



export const urlMMarket = "http://localhost:8008/MMarket/index.html";
