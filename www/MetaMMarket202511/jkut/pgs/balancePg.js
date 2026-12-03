import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as upd from  "../data/upd.js";
import * as pfEntry from  "../data/pfEntry.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);


 function fcolor(value)  {sys.$params(arguments.length, 1); 
    return "<font color='#" +
    (value < 0 ? "aa2800" : "0041aa") +
    "'>" +
    math.toIso(value, 2) +
    "</font>"
  ;};





export  function mk(wg,  up)  {sys.$params(arguments.length, 2);
   const Pf =sys.$checkNull( up[upd.Portfolio]);
  arr.sort(Pf,function( e1,  e2)  {sys.$params(arguments.length, 2);  return e1[pfEntry.co] < e2[pfEntry.co];});

  const profits = arr.peek(up[upd.Historic]) - up[upd.Historic][0];
  const pfCost =sys.$checkNull( arr.reduce(Pf,0, function(r,  e)  {sys.$params(arguments.length, 2);
     return r + math.round(e[pfEntry.stocks] * e[pfEntry.price], 2);}
  ));
  const pfValue =sys.$checkNull( arr.reduce(Pf,0, function(r,  e)  {sys.$params(arguments.length, 2);
     return r + math.round(e[pfEntry.stocks] * e[pfEntry.close], 2);}
  ));

  

  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .html(II("Summary")))
    .add(Q("table")
      .att("align", "center")
      .klass("home")
      .add(Q("tr")
        .add(Q("td")
          .klass("rlabel")
          .add(Q("span")
            .html(II("Profits") + ":")))
        .add(Q("td")
          .klass("number")
          .add(Q("span")
            .html(fcolor(profits)))))
      .add(Q("tr")
        .add(Q("td")
          .klass("rlabel")
          .add(Q("span")
            .html(II("Withdrawals") + ":")))
        .add(Q("td")
          .klass("number")
          .add(Q("span")
            .html(math.toIso(up[upd.withdrawals], 2)))))
      .add(Q("tr")
        .add(Q("td")
          .klass("rlabel")
          .add(Q("span")
            .html(II("Cash") + ":")))
        .add(Q("td")
          .klass("number")
          .add(Q("span")
            .html(math.toIso(up[upd.cash], 2))))))

    .add(Q("div")
      .klass("head")
      .html(II("Stocks")))
    .add(Q("table")
      .att("align", "center")
      .klass("home")
      .add(Q("tr")
        .add(Q("td").klass("head")
          .add(Q("span").html("Co.")))
        .add(Q("td").klass("head")
          .add(Q("span").html("Nm.")))
        .add(Q("td").klass("head")
          .add(Q("span").html(II("Price"))))
        .add(Q("td").klass("head")
          .add(Q("span").html(II("Cost"))))
        .add(Q("td").klass("head")
          .add(Q("span").html(II("Value"))))
        .add(Q("td").klass("head")
          .add(Q("span").html(II("Profits")))))
      .adds(!sys.asBool(Pf)
        ? [ Q("tr")
              .add(Q("td")
                .att("colspan", 6)
                .klass("frame")
                .style("text-align:center")
                .text(II("Without Data")))
          ]
        : arr.concat([
          [
            Q("tr")
              .add(Q("td")
                .att("colspan", 6)
                .html("<hr>"))
          ], arr.map(Pf,function( e)  {sys.$params(arguments.length, 1);  return Q("tr")
            .add(Q("td")
              .klass("nick")
              .html(e[pfEntry.co]))
            .add(Q("td")
              .klass("number2")
              .html(math.toIso(e[pfEntry.stocks], 0)))
            .add(Q("td")
              .klass("number")
              .html(math.toIso(e[pfEntry.price], 4)))
            .add(Q("td")
              .klass("number")
              .html(math.toIso(e[pfEntry.stocks] * e[pfEntry.price], 2)))
            .add(Q("td")
              .klass("number")
              .html(math.toIso(e[pfEntry.stocks] * e[pfEntry.close], 2)))
            .add(Q("td")
              .klass("number")
              .html(fcolor(
                  math.round(e[pfEntry.stocks] * e[pfEntry.close], 2) -
                  math.round(e[pfEntry.stocks] * e[pfEntry.price], 2)
                )))
          ;}), [
            Q("tr")
              .add(Q("td")
                .att("colspan", 6)
                .html("<hr>"))
          ], [
            Q("tr")
              .add(Q("td")
                .klass("nick")
                .att("colspan", 3)
                .style("text-align:right")
                .html(II("Sum") + ":&nbsp;"))
              .add(Q("td")
                .klass("number")
                .style("font-style:italic")
                .html(math.toIso(pfCost, 2)))
              .add(Q("td")
                .klass("number")
                .style("font-style:italic")
                .html(math.toIso(pfValue, 2)))
              .add(Q("td")
                .klass("number")
                .style("font-style:italic")
                .html(fcolor(pfValue - pfCost)))
         ]
        ])))
  ;
};
