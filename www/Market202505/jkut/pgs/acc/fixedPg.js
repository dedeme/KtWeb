import * as arr from '../../_js/arr.js';import * as bytes from '../../_js/bytes.js';import * as storage from '../../_js/storage.js';import * as sys from '../../_js/sys.js';import * as client from '../../_js/client.js';import * as b64 from '../../_js/b64.js';import * as ui from '../../_js/ui.js';import * as js from '../../_js/js.js';import * as iter from '../../_js/iter.js';import * as math from '../../_js/math.js';import * as str from '../../_js/str.js';import * as timer from '../../_js/timer.js';import * as domo from '../../_js/domo.js';import * as dic from '../../_js/dic.js';import * as cryp from '../../_js/cryp.js';import * as time from '../../_js/time.js';




import * as menu from  "../../libdm/menu.js";
import * as ann from  "../../data/acc/ann.js";
import * as opr from  "../../data/acc/opr.js";
import * as cts from  "../../cts.js";
import * as i18n from  "../../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);



function mkEntry (id,date,nominal,buy,expiration,sale,days,profits,ratio) { sys.$params(arguments.length, 9); return [ id, date, nominal, buy, expiration, sale, days, profits, ratio];}const id = 0;const date = 1;const nominal = 2;const buy = 3;const expiration = 4;const sale = 5;const days = 6;const profits = 7;const ratio = 8;




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
  const {fxEquity,
   Vals, 
   Anns, 
   Auctions} 
  = await  client.send({
    prg: cts.appName,
    module: "Acc",
    source: "FixedPg",
    rq: "idata"
  });
  arr.sort(Vals,function(E1, E2)  {sys.$params(arguments.length, 2);  return E1[1] < E2[1];});
   const As =sys.$checkNull( arr.map(Anns,function(a)  {sys.$params(arguments.length, 1);  return ann.fromJs(a);}));
  arr.sort(As,function( a1,  a2)  {sys.$params(arguments.length, 2);  return a1[ann.date] < a2[ann.date];});
  arr.sort(Auctions,function(E1, E2)  {sys.$params(arguments.length, 2);  return E1[0] < E2[0];});

  const Years = [];
  for (const  a  of sys.$forObject( As)) {
    const dy = sys.$slice(a[ann.date],null,4);
    if (!sys.asBool(arr.any(Years,function(y)  {sys.$params(arguments.length, 1);  return sys.$eq(y , dy);}))) arr.push(Years,dy);
  }
  const currentYear = "" + time.year(time.now());
  if (!sys.asBool(Years)) arr.push(Years,currentYear);

  const selYearV = ["alive"];

  const showV = [[]];

  

  
   function changeList(year)  {sys.$params(arguments.length, 1);
    selYearV[0] = year;
    showV[0]();
  };

  

  
  showV[0] = function()  {sys.$params(arguments.length, 0);
    const now =sys.$checkNull( time.now());

    const Lops = [
      menu.toption("all", II("All"), function()  {sys.$params(arguments.length, 0); changeList("all");}),
      menu.separator(),
      menu.toption("alive", II("Alive"), function()  {sys.$params(arguments.length, 0); changeList("alive");}),
      menu.separator2()
    ];
    for (const y  of sys.$forObject( arr.reverse(Years))) {
      arr.push(Lops,menu.toption(y, y, function()  {sys.$params(arguments.length, 0); changeList(y);}));
      arr.push(Lops,menu.separator());
    }
    arr.pop(Lops);
    const Rops = [
      menu.toption("auctions", II("Auctions"), function()  {sys.$params(arguments.length, 0); changeList("auctions");})
    ];
    const menuWg =sys.$checkNull( menu.mk(Lops, Rops, selYearV[0]));

    

    if (sys.$eq(selYearV[0] , "auctions")) {
      const nowS =sys.$checkNull( time.toStr(now));
      const Rows = [];
      for (const E  of sys.$forObject( arr.filter(Auctions,function(E)  {sys.$params(arguments.length, 1);  return E[1] >= nowS;})))
        arr.push(Rows,Q("tr")
          .add(Q("td").klass("borderWhite")
            .style("text-align:center;width:120px")
            .text(time.toIso(time.fromStr(E[0])[0])))
          .add(Q("td").klass("borderWhite")
            .style("text-align:center;width:120px")
            .text(time.toIso(time.fromStr(E[1])[0])))
          .add(Q("td").klass("borderWhite")
            .style("text-align:center;width:120px")
            .text(time.toIso(time.fromStr(E[2])[0])))
        );

      wg
        .removeAll()
        .add(menuWg)
        .add(Q("table")
          .att("align", "center")
          .klass("home")
          .add(Q("tr")
            .add(Q("td")
              .klass("rlabel")
              .add(Q("span")
                .html(II("Fixed Incomes Equity") + ":")))
            .add(Q("td")
              .klass("number")
              .add(Q("span").html(math.toIso(fxEquity, 0))))))
        .add(Q("div").klass("separator"))
        .add(Q("table")
          .klass("border")
          .att("align", "center")
          .add(Q("tr")
            .add(Q("td").klass("head").html(II("Auction")))
            .add(Q("td").klass("head").html(II("Issuance")))
            .add(Q("td").klass("head").html(II("Expiration"))))
          .adds(Rows))
      ;
      return;
    }

    

    const modelY =sys.$checkNull( sys.$eq(selYearV[0] , "all")
      ? 0
      : sys.$eq(selYearV[0] , "alive")
        ? time.year(now)
        : math.toInt(selYearV[0]))
    ;
    const Model = []; 
    for (const  a  of sys.$forObject( As)) {
      const adate =sys.$checkNull( time.fromStr(a[ann.date])[0]);
      const aY =sys.$checkNull( time.year(adate));
      const ok =(   
        sys.$eq(selYearV[0],"all")|| sys.$eq(selYearV[0],"alive")? true:
         false
      );

       const op =sys.$checkNull( a[ann.op]);
      switch (opr.type(op)) {
        case opr.ofxT: case opr.osfxT:{ {
          if (!sys.asBool(ok) && sys.$neq(aY , modelY)) continue;

          const oid =sys.$checkNull( str.split(opr.id(op), "|")[0]);
          const nom =sys.$checkNull( opr.nominal(op));
          const price =sys.$checkNull( opr.price(op));
          const exp =sys.$checkNull( time.fromStr(str.split(opr.id(op), "|")[1])[0]);
          const ds =sys.$checkNull( time.dfDays(exp, adate));
          const profs = nom - price;
          const rt = (profs / price) * (365 / ds);
          arr.push(Model,mkEntry(
            oid, adate, nom, price, exp,  -1, ds, profs, rt
          ));
        }break;}
        case opr.cfxT:{ {
          const oid =sys.$checkNull( opr.id(op));
          const eOp =sys.$checkNull( arr.find(Model,function(e)  {sys.$params(arguments.length, 1);  return sys.$eq(e[id] , oid);}));
          if (!sys.asBool(eOp)) continue;
          const e =sys.$checkNull( eOp[0]);
          e[sale] =sys.$checkNull( opr.price(op));
          e[profits] = e[sale] - e[buy];
          e[ratio] = (e[profits] / e[buy]) * (365 / e[days]);
        }break;}
      }
    }

    if (sys.$eq(selYearV[0] , "alive")) {
      arr.filterIn(Model,function(e)  {sys.$params(arguments.length, 1);  return e[sale] < 0;});
      arr.sort(Model,function(e1, e2)  {sys.$params(arguments.length, 2);  return e1[expiration] < e2[expiration];});
    } else {
      arr.reverseIn(Model);
    }

    const nomSumV = [0];
    const buySumV = [0];
    const ponSumV = [0];
    const profsSumV = [0];
    const ratioSumV = [0];
    for (const e  of sys.$forObject( Model)) {
      nomSumV[0] +=sys.$checkNull( e[nominal]);
      buySumV[0] +=sys.$checkNull( e[buy]);
      profsSumV[0] +=sys.$checkNull( e[profits]);
      const mul = e[buy] * e[days];
      ponSumV[0] += mul;
      ratioSumV[0] += mul * e[ratio];
    }

    const QRows = [];
    if (!sys.asBool(Vals)) {
      arr.push(QRows,Q("tr")
        .add(Q("td")
          .klass("frame")
          .att("colspan", 5)
          .style("text-align: center")
          .text(II("Without Data")))
      );
    } else {
      const sumV = [0];
      for (const e  of sys.$forObject( Vals)) {
        sumV[0] += e[3] - e[2];
        arr.push(QRows,Q("tr")
          .add(Q("td").klass("head").text(e[0]))
          .add(Q("td").klass("borderWhite").style("text-align:center")
            .text(time.toIso(time.fromStr(e[1])[0])))
          .add(Q("td").klass("number").text(math.toIso(e[2], 2)))
          .add(Q("td").klass("number").text(math.toIso(e[3], 2)))
          .add(Q("td").klass("number").text(math.toIso(e[3] - e[2], 2)))
        );
      }
      arr.push(QRows,Q("tr")
        .add(Q("td"))
        .add(Q("td"))
        .add(Q("td"))
        .add(Q("td"))
        .add(Q("td").klass("numberSum").text(math.toIso(sumV[0], 2)))
      );
    }

    const Rows = [];
    if (!sys.asBool(Model)) {
      arr.push(Rows,Q("tr")
        .add(Q("td")
          .klass("frame")
          .att("colspan", 9)
          .style("text-align: center")
          .text(II("Without Data")))
      );
    } else {
      const ratioAvg = ratioSumV[0] / ponSumV[0];

      for (const e  of sys.$forObject( Model)) {
        arr.push(Rows,Q("tr")
          .add(Q("td").klass("head").text(e[id]))
          .add(Q("td").klass("borderWhite").style("text-align:center")
            .text(time.toIso(e[date])))
          .add(Q("td").klass("number").text(math.toIso(e[nominal], 0)))
          .add(Q("td").klass("number").text(math.toIso(e[buy], 2)))
          .add(Q("td").klass("borderWhite").style("text-align:center")
            .text(time.toIso(e[expiration])))
          .add(Q("td").klass("number")
            .style("opacity:" + (e[sale] < 0 ? "0.4" : "1"))
            .text(e[sale] < 0
                ? i18n.fmt(
                    II("In %0d"),
                    ["" + (time.dfDays(e[expiration], now))]
                  )
                : math.toIso(e[sale], 2)
              ))
          .add(Q("td").klass("number2").text(math.toIso(e[days], 0)))
          .add(Q("td").klass("number").text(math.toIso(e[profits], 2)))
          .add(Q("td").klass("number2").text(math.toIso(e[ratio] * 100, 2)))
        );
      }
      arr.push(Rows,Q("tr")
        .add(Q("td").att("colspan", 2))
        .add(Q("td").klass("numberSum").text(math.toIso(nomSumV[0], 0)))
        .add(Q("td").klass("numberSum").text(math.toIso(buySumV[0], 2)))
        .add(Q("td").att("colspan", 3))
        .add(Q("td").klass("numberSum").text(math.toIso(profsSumV[0], 2)))
        .add(Q("td").klass("number2Sum").text(math.toIso(ratioAvg * 100, 2)))
      );
    }

    wg
      .removeAll()
      .add(menuWg)
      .add(Q("table")
        .att("align", "center")
        .klass("home")
        .add(Q("tr")
          .add(Q("td")
            .klass("rlabel")
            .add(Q("span")
              .html(II("Fixed Incomes Equity") + ":")))
          .add(Q("td")
            .klass("number")
            .add(Q("span").html(math.toIso(fxEquity, 0))))))
      .add(Q("div").klass("separator"))
      .add(Q("table")
        .klass("border")
        .att("align", "center")
        .add(Q("tr")
          .add(Q("td").klass("head").html("Id"))
          .add(Q("td").klass("head").html(II("Expiration")))
          .add(Q("td").klass("head").html(II("Price")))
          .add(Q("td").klass("head").html(II("Quote")))
          .add(Q("td").klass("head").html(II("Profits"))))
        .adds(QRows))
      .add(Q("div").klass("separator"))
      .add(Q("table")
        .klass("border")
        .att("align", "center")
        .add(Q("tr")
          .add(Q("td").klass("head").html("Id"))
          .add(Q("td").klass("head").html(II("Date")))
          .add(Q("td").klass("head").html(II("Nominal")))
          .add(Q("td").klass("head").html(II("Open")))
          .add(Q("td").klass("head").html(II("Expiration")))
          .add(Q("td").klass("head").html(II("CloseN")))
          .add(Q("td").klass("head").html(II("Days")))
          .add(Q("td").klass("head").html(II("Profits")))
          .add(Q("td").klass("head").html("%")))
        .adds(Rows))
    ;

    

    if (sys.$neq(selYearV[0] , "all") && sys.$neq(selYearV[0] , "alive")) {
      const year =sys.$checkNull( selYearV[0]);
      const Ams =sys.$checkNull( arr.filter(As,function( a)  {sys.$params(arguments.length, 1);
         return sys.$eq(sys.$slice(a[ann.date],null,4) , year) && sys.$eq(opr.type(a[ann.op]) , opr.cfxT);}
      ));
      const Rows = [];
      const subSum = [0];
      const amSum = [0];
      for (const  a  of sys.$forObject( Ams)) {
        const id =sys.$checkNull( opr.id(a[ann.op]));
        const len =sys.$checkNull( str.len(id));
        const subAOp =sys.$checkNull( arr.find(As,function( a)  {sys.$params(arguments.length, 1); return (   
          sys.$eq(opr.type(a[ann.op]),opr.ofxT)|| sys.$eq(opr.type(a[ann.op]),opr.osfxT) ? sys.$eq(sys.$slice(opr.id(a[ann.op]),null,len) , id):
           false
        );}));
        if (!sys.asBool(subAOp)) throw new Error( ("Subscription of " + id + " not found"));
         const subA =sys.$checkNull( subAOp[0]);
        const subPrice =sys.$checkNull( math.round(opr.price(subA[ann.op]), 2));
        const amPrice =sys.$checkNull( math.round(opr.price(a[ann.op]), 2));
        const prof = amPrice - subPrice;
        subSum[0] += subPrice;
        amSum[0] += amPrice;

        arr.push(Rows,Q("tr")
          .add(Q("td").klass("head").text(id))
          .add(Q("td").klass("borderWhite").style("text-align:center")
            .text(time.toIso(time.fromStr(subA[ann.date])[0])))
          .add(Q("td").klass("number").text(math.toIso(subPrice, 2)))
          .add(Q("td").klass("borderWhite").style("text-align:center")
            .text(time.toIso(time.fromStr(a[ann.date])[0])))
          .add(Q("td").klass("number").text(math.toIso(amPrice, 2)))
          .add(Q("td").klass("number").text(math.toIso(prof, 2)))
        );
      }
      const prof = amSum[0] - subSum[0];
      arr.push(Rows,Q("tr")
        .add(Q("td"))
        .add(Q("td"))
        .add(Q("td").klass("numberSum").text(math.toIso(subSum[0], 2)))
        .add(Q("td"))
        .add(Q("td").klass("numberSum").text(math.toIso(amSum[0], 2)))
        .add(Q("td").klass("numberSum").text(math.toIso(prof, 2)))
      );
      wg
        .add(Q("div").klass("separator"))
        .add(Q("div").klass("head").text(II("Treasure")))
      .add(Q("table")
        .klass("border")
        .att("align", "center")
        .add(Q("tr")
          .add(Q("td").klass("head").html("Id"))
          .add(Q("td").klass("head").html(II("Date")))
          .add(Q("td").klass("head").html(II("Price")))
          .add(Q("td").klass("head").html(II("Date")))
          .add(Q("td").klass("head").html(II("Amount")))
          .add(Q("td").klass("head").html(II("Profits"))))
        .adds(Rows))
      ;
    }

  };

  showV[0]();
};
