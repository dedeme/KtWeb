import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as topRs from  "../data/topRs.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
  
    const {Invs} = await  client.send({
    prg: cts.appName,
    source: "TopsPg",
    rq: "idata"
  });
  arr.sort(Invs,function( i1,  i2)  {sys.$params(arguments.length, 2);  return i1[topRs.cPos] < i2[topRs.cPos];});

  

  
   function mkTh(html)  {sys.$params(arguments.length, 1);  return Q("td")
    .klass("rhead")
    .add(Q("div")
      .klass("frame")
      .html(html))
  ;};

  

  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .text(II("Investors Top")))
    .add(Q("div")
      .klass("separator"))
    .add(Q("table")
      .att("align", "center")
      .klass("flat")
      .add(Q("tr")
        .add(Q("td")
          .att("colspan", 5)
          .klass("chead")
          .text(II("Current")))
        .add(Q("td"))
        .add(Q("td")
          .att("colspan", 3)
          .klass("chead")
          .text(II("Best Result"))))
      .add(Q("tr")
        .add(mkTh(II("Pos.")))
        .add(mkTh(II("Inv.")))
        .add(mkTh("Ratio"))
        .add(mkTh("€"))
        .add(mkTh(II("Sales")))
        .add(mkTh(""))
        .add(mkTh(II("Pos.")))
        .add(mkTh("Ratio"))
        .add(mkTh("€")))
      .adds(arr.map(Invs,function( inv)  {sys.$params(arguments.length, 1);
           return Q("tr")
            .add(Q("td")
              .klass("rframe")
              .text(math.toIso(inv[topRs.cPos], 0)))
            .add(Q("td")
              .klass("lframe")
              .add(Q("a")
              .att("href", "?card&" + str.replace(inv[topRs.id], "[", "&["))
              .text(inv[topRs.id])))
            .add(Q("td")
              .klass("rframe")
              .text(math.toIso(inv[topRs.cAssets], 4)))
            .add(Q("td")
              .klass("rframe")
              .text(math.toIso(inv[topRs.cAssets] * cts.initialCapitalV[0], 0)))
            .add(Q("td")
              .klass("rframe")
              .text(math.toIso(inv[topRs.sales], 0)))
            .add(Q("td")
              .klass("rframe"))
            .add(Q("td")
              .klass("rframe")
              .text(math.toIso(inv[topRs.tPos], 0)))
            .add(Q("td")
              .klass("rframe")
              .text(math.toIso(inv[topRs.tAssets], 4)))
            .add(Q("td")
              .klass("rframe")
              .text(math.toIso(inv[topRs.tAssets] * cts.initialCapitalV[0], 0)))
          ;
        }))
    )
  ;
};
