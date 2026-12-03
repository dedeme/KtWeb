import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as historic from  "../data/historic.js";
import * as withoutOperationsWg from  "../wgs/withoutOperationsWg.js";
import * as profitsWg from  "../wgs/profitsWg.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);







export  async  function mk(wg, type, nInputs, inv)  {sys.$params(arguments.length, 4);

  
  const {creationDate, profits, profitsPerc,
  
   Historic}
  = await  client.send({
    prg: cts.appName,
    source: "HistoricPg",
    rq: "idata",
    type:type,
    nInputs:nInputs,
    inv:inv
  });

  if (!sys.asBool(Historic)) {
    withoutOperationsWg.mk(wg);
    return;
  }

  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .text(II("Profits")))
    .add(profitsWg.mk(creationDate, profits, profitsPerc))

    .add(Q("div").klass("separator"))

    .add(Q("table")
      .att("align", "center")
      .klass("border flat")
      .add(Q("tr")
        .add(Q("td")
          .klass("chead")
          .text(II("B/S")))
        .add(Q("td")
          .klass("chead")
          .text(II("Date")))
        .add(Q("td")
          .klass("lhead")
          .text(II("Co.")))
        .add(Q("td")
          .klass("rhead")
          .text(II("Stocks")))
        .add(Q("td")
          .klass("rhead")
          .text(II("Price")))
        .add(Q("td")
          .klass("rhead")
          .text(II("Total")))
        .add(Q("td")
          .klass("rhead"))
        .add(Q("td")
          .klass("rhead")
          .text(II("Profits")))
        .add(Q("td")
          .klass("rhead")
          .html(II("Profits<br>%")))
        .add(Q("td")
          .klass("rhead")
          .html(II("Profits<br>%-year"))))
      .adds(arr.map(Historic,function( e)  {sys.$params(arguments.length, 1);
           function td(klass)  {sys.$params(arguments.length, 1);
             return Q("td")
              .klass(klass)
              .style("background:" + (e[historic.isSale] ? "#f0f0f9" : "#f9f0f0"))
            ;};

           return Q("tr")
            .add(td("cframe")
              .text(e[historic.isSale]
                ? II("(S)ale")
                : II("(B)uy")))
            .add(td("cframe")
              .text(time.toIso(time.fromStr(e[historic.date])[0])))
            .add(td("lframe")
              .text(e[historic.nick]))
            .add(td("rframe")
              .text(math.toIso(e[historic.stocks], 0)))
            .add(td("rframe")
              .text(math.toIso(e[historic.price], 2)))
            .add(td("rframe")
              .text(math.toIso(e[historic.total], 2)))
            .add(td("rframe"))
            .add(td("rframe")
              .text(math.toIso(e[historic.profits], 2)))
            .add(td("rframe")
              .text(math.toIso(e[historic.profitsRatio] * 100, 2)))
            .add(td("rframe")
              .text(math.toIso(e[historic.profitsYearRatio] * 100, 2)))
          ;
        })))
  ;
};
