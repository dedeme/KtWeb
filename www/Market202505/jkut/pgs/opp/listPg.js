import * as arr from '../../_js/arr.js';import * as bytes from '../../_js/bytes.js';import * as storage from '../../_js/storage.js';import * as sys from '../../_js/sys.js';import * as client from '../../_js/client.js';import * as b64 from '../../_js/b64.js';import * as ui from '../../_js/ui.js';import * as js from '../../_js/js.js';import * as iter from '../../_js/iter.js';import * as math from '../../_js/math.js';import * as str from '../../_js/str.js';import * as timer from '../../_js/timer.js';import * as domo from '../../_js/domo.js';import * as dic from '../../_js/dic.js';import * as cryp from '../../_js/cryp.js';import * as time from '../../_js/time.js';


import * as cts from  "../../cts.js";
import * as oppRc from  "../../data/opp/oppRc.js";
import * as i18n from  "../../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);



export  async  function mk(wg)  {sys.$params(arguments.length, 1);
    const {Opps} = await  client.send({
    prg: cts.appName,
    module: "Opp",
    source: "ListPg",
    rq: "idata"
  });

  const showV = [[]];
  const byNickRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(false)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;
  const byProfitsRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(true)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;
  const oneListChk =sys.$checkNull( Q("input")
    .att("type", "checkbox")
    .checked(false)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;

  

  

  
   function mkOpt(wg, html)  {sys.$params(arguments.length, 2);  return Q("td")
    .add(Q("table")
      .add(Q("tr")
        .add(Q("td")
          .add(wg))
        .add(Q("td")
          .html(html))))
  ;};

   function th()  {sys.$params(arguments.length, 0);  return Q("td").klass("header").setStyle("text-align", "right");};



   function mkTable( Os)  {sys.$params(arguments.length, 1);
     return Q("table")
      .klass("border")
      .att("align", "center")
      .add(Q("tr")
        .add(th().setStyle("text-align", "left").text(II("Nick")))
        .add(th().text(II("Stocks")))
        .add(th().text(II("Price")))
        .add(th().text(II("Quote")))
        .add(th().text(II("Profits"))))
      .adds(arr.map(Os,function( e)  {sys.$params(arguments.length, 1);
           function td()  {sys.$params(arguments.length, 0);
             return Q("td")
              .klass("number")
              .style("color:" + (
                  oneListChk.isChecked()
                    ? e[oppRc.isBuy]
                      ? "#400000"
                      : "#000040"
                    : "#000000"
                ))
            ;
          };
           return Q("tr")
            .add(td().setStyle("text-align", "left").text(e[oppRc.nick]))
            .add(td().text(math.toIso(e[oppRc.stocks], 0)))
            .add(td().text(math.toIso(e[oppRc.price], 4)))
            .add(td().text(math.toIso(e[oppRc.qt], 4)))
            .add(td().text(math.toIso(e[oppRc.profits], 2)))
          ;
        }))
    ;
  };

  showV[0] = function()  {sys.$params(arguments.length, 0);
    arr.sort(Opps,byNickRd.isChecked()
      ? function( e1,  e2)  {sys.$params(arguments.length, 2);  return e1[oppRc.nick] < e2[oppRc.nick];}
      : function( e1,  e2)  {sys.$params(arguments.length, 2);  return e1[oppRc.profits] > e2[oppRc.profits];}
    );

    const TableDivs = []; 
    if (oneListChk.isChecked()) {
      arr.push(TableDivs,Q("div")
        .add(Q("div")
          .klass("head")
          .text(II("All Companies")))
        .add(mkTable(Opps))
      );
    } else {
      arr.push(TableDivs,Q("div")
        .add(Q("div")
          .klass("head")
          .text(II("Sold Companies")))
        .add(mkTable(arr.filter(Opps,function( e)  {sys.$params(arguments.length, 1);  return !sys.asBool(e[oppRc.isBuy]);})))
      );
      arr.push(TableDivs,Q("div")
        .add(Q("div")
          .klass("head")
          .text(II("Bought Companies")))
        .add(mkTable(arr.filter(Opps,function( e)  {sys.$params(arguments.length, 1);  return e[oppRc.isBuy];})))
      );
    }

    const menuWg =sys.$checkNull( Q("table")
      .att("align", "center")
      .add(Q("tr")
        .add(mkOpt(oneListChk, II("One List"))
        .klass("frame"))
        .add(Q("td")
          .klass("frame")
          .add(Q("table")
            .add(Q("tr")
              .add(Q("td")
                .att("colspan", 2)
                .style("text-align:center")
                .text(II("Order"))))
            .add(Q("tr")
              .add(mkOpt(byNickRd, II("By Nick")))
              .add(mkOpt(byProfitsRd, II("By Profits")))
            )))))
    ;

    wg
      .removeAll()
      .add(menuWg)
      .adds(TableDivs)
    ;
  };

  showV[0]();

};
