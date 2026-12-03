import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as vmenu from  "../libdm/vmenu.js";
import * as modalBox from  "../libdm/modalBox.js";
import * as lineChart from  "../libdm/lineChart.js";
import * as cardId from  "../data/cardId.js";
import * as card from  "../data/card.js";
import * as model from  "../data/model.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
   const Url =sys.$checkNull( ui.url());
  const [mdId, params] = arr.size(Url) < 3 
    ? ["", ""]                  
    : [Url[1], Url[2]]
  ;
   const {CardIds,  cd} = await  client.send({
    prg: cts.appName,
    source: "CardPg",
    rq: "idata",
    mdId:mdId,
    params:params
  });
  arr.sort(CardIds,function( c1,  c2)  {sys.$params(arguments.length, 2);  return sys.$slice(cardId.id(c1),null, -1) < sys.$slice(cardId.id(c2),null, -1);});

   const md =sys.$checkNull( cd[card.md]);
   const Params =sys.$checkNull( cd[card.Params]);

  const modalDiv =sys.$checkNull( Q("div"));
   const mBox =sys.$checkNull( modalBox.mk(modalDiv, true));

  const dailyAssetsDiv =sys.$checkNull( Q("div"));
  const dailyPosDiv =sys.$checkNull( Q("div"));
  const weeklyAssetsDiv =sys.$checkNull( Q("div"));
  const weeklyPosDiv =sys.$checkNull( Q("div"));
  const monthlyAssetsDiv =sys.$checkNull( Q("div"));
  const monthlyPosDiv =sys.$checkNull( Q("div"));

  

  
   function changeInv( cid)  {sys.$params(arguments.length, 1);
    window.location.assign(
      "?card&" + cid[cardId.mdId] +
      "&" + js.w(cid[cardId.Params])
    );};

  
   async  function removeInv(ev)  {sys.$params(arguments.length, 1);
    if (!sys.asBool(ui.confirm(II("Remove " + card.id(cd))))) return;
    await client.send({
      prg: cts.appName,
      source: "CardPg",
      rq: "remove",
      cdId: card.id(cd)
    });
    window.location.assign("?card");
  };

  
   function showPortfolio(ev)  {sys.$params(arguments.length, 1);
    const Trs = []; 
    const Pf =sys.$checkNull( cd[card.Portfolio]);
     const Nicks =sys.$checkNull( dic.keys(Pf));
    arr.sort(Nicks,function(n1, n2)  {sys.$params(arguments.length, 2);  return n1 < n2;});
    for (const nick  of sys.$forObject( Nicks)) {
      const Val =sys.$checkNull( Pf[nick]);
      arr.push(Trs,Q("tr")
        .add(Q("td")
          .klass("lframe")
          .text(nick))
        .add(Q("td")
          .klass("rframe")
          .text(math.toIso(Val[0], 0)))
        .add(Q("td")
          .klass("rframe")
          .text(math.toIso(Val[1], 4)))
      );
    }
    if (!sys.asBool(Trs))
      arr.push(Trs,Q("tr")
        .add(Q("td")
          .klass("cframe")
          .att("colspan", 3)
          .text(II("Without entries")))
      );

    modalDiv
      .removeAll()
      .add(Q("div")
        .klass("head")
        .text(II("Portfolio")))
      .add(Q("table")
        .klass("flat")
        .add(Q("tr")
          .add(Q("td")
            .klass("lhead")
            .text("Nick"))
          .add(Q("td")
            .klass("rhead")
            .text(II("Stocks")))
          .add(Q("td")
            .klass("rhead")
            .text(II("Price"))))
        .adds(Trs))
    ;
    modalBox.show(mBox,true);
  };

  
   function showJail(ev)  {sys.$params(arguments.length, 1);
    const Trs = []; 
    const J =sys.$checkNull( cd[card.Jail]);
     const Nicks =sys.$checkNull( dic.keys(J));
    arr.sort(Nicks,function(n1, n2)  {sys.$params(arguments.length, 2);  return n1 < n2;});
    for (const nick  of sys.$forObject( Nicks)) {
      const date =sys.$checkNull( J[nick]);
      arr.push(Trs,Q("tr")
        .add(Q("td")
          .klass("lframe")
          .text(nick))
        .add(Q("td")
          .klass("cframe")
          .text(time.toIso(time.fromStr(date)[0])))
      );
    }
    if (!sys.asBool(Trs))
      arr.push(Trs,Q("tr")
        .add(Q("td")
          .klass("cframe")
          .att("colspan", 2)
          .text(II("Without entries")))
      );

    modalDiv
      .removeAll()
      .add(Q("div")
        .klass("head")
        .text(II("Rebuys")))
      .add(Q("table")
        .klass("flat")
        .add(Q("tr")
          .add(Q("td")
            .klass("lhead")
            .text("Nick"))
          .add(Q("td")
            .klass("chead")
            .text(II("End"))))
        .adds(Trs))
    ;
    modalBox.show(mBox,true);
  };

  
   function showOrders(ev)  {sys.$params(arguments.length, 1);
    const TrsS = []; 
    const TrsB = []; 
    const Os =sys.$checkNull( cd[card.Orders]);
     const Nicks =sys.$checkNull( dic.keys(Os));
    arr.sort(Nicks,function(n1, n2)  {sys.$params(arguments.length, 2);  return n1 < n2;});
    for (const nick  of sys.$forObject( Nicks)) {
      if (Os[nick])
        arr.push(TrsS,Q("tr")
          .add(Q("td"))
          .add(Q("td")
            .text(nick))
        );
      else
        arr.push(TrsB,Q("tr")
          .add(Q("td"))
          .add(Q("td")
            .text(nick))
        );
    }
    if (!sys.asBool(TrsS))
      arr.push(TrsS,Q("tr")
        .add(Q("td")
          .att("colspan", 2)
          .text(II("Without entries")))
      );
    if (!sys.asBool(TrsB))
      arr.push(TrsB,Q("tr")
        .add(Q("td")
          .att("colspan", 2)
          .text(II("Without entries")))
      );

    modalDiv
      .removeAll()
      .add(Q("div")
        .klass("head")
        .text(II("Orders")))
      .add(Q("table")
        .klass("flat")
        .add(Q("tr")
          .add(Q("td")
            .klass("lhead")
            .att("colspan", 2)
            .text(II("Sales"))))
        .adds(TrsS)
        .add(Q("tr")
          .add(Q("td")
            .klass("lhead")
            .att("colspan", 2)
            .text(II("Buys"))))
        .adds(TrsB))
    ;
    modalBox.show(mBox,true);
  };

  

  
   function mkChart( Dates0,  Values, isCurrency)  {sys.$params(arguments.length, 3);
     const Dates =sys.$checkNull( arr.copy(Dates0));
    for (const [i, d]  of sys.$forObject2( Dates)) Dates[i] = sys.$slice(d,6,null) + "/" + sys.$slice(d,4,6) + "/" + sys.$slice(d,null,4);

    const Ch =sys.$checkNull( lineChart.mkExample());
    Ch.exArea.width = 330;
    Ch.exArea.height = 180;
    Ch.inPadding.left = 80;
    Ch.exArea.atts.background = "#ffffff";
    Ch.inAtts.background = "#e9e9e9";

    const Data =sys.$checkNull( lineChart.mkData(
      Dates,
      [Values],
      [lineChart.mkLine(1, "#000000", false)]
    ));
    Data.round = 0;
    Data.drawLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return false;};
    Data.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);  return false;};

    const valuesSumV = [0];
    const valuesNV = [0];
    for (const vOp  of sys.$forObject( Values)) if (!sys.asBool(!sys.asBool(vOp))) {
      valuesSumV[0] +=sys.$checkNull( vOp[0]);
      valuesNV[0] += 1;
    }
    const avg = valuesSumV[0] / valuesNV[0];
    const devV = [0];
    for (const vOp  of sys.$forObject( Values)) if (!sys.asBool(!sys.asBool(vOp)))
      devV[0] +=sys.$checkNull( Math.abs(vOp[0] - avg));
    const dev = devV[0] * 100/ (avg * (valuesNV[0] - 1));

     return Q("table")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td")
          .add(lineChart.mkWg(Ch, Data)))
        .add(Q("td")
          .add(Q("table")
            .klass("frame")
            .add(Q("tr")
              .add(Q("td")
                .style("text-align: right")
                .text(II("Average") + ":"))
              .add(Q("td")
                .klass("prer")
                .text(math.toIso(avg, 0) + (isCurrency ? "€" : ""))))
            .add(Q("tr")
              .add(Q("td")
                .style("text-align: right")
                .text(II("Dev.") + ":"))
              .add(Q("td")
                .klass("prer")
                .text(math.toIso(dev, 2) + "%"))))))
    ;
  };

  
   async  function mkAssetsChart(period)  {sys.$params(arguments.length, 1);
    const div =(   
      sys.$eq(period,cts.daily)? dailyAssetsDiv:
      sys.$eq(period,cts.weekly)? weeklyAssetsDiv:
       monthlyAssetsDiv
    );
    div
      .removeAll()
      .add(ui.img("wait.gif"))
    ;

    const {Dates, Values} = await  client.send({
      prg: cts.appName,
      source: "CardPg",
      rq: "assets",
      mdId: md[model.id],
      Params:Params,
      period:period
    });

    div
    .removeAll()
    .add(Q("table")
      .add(Q("tr").add(Q("td")
        .text(II("Assets"))))
      .add(Q("tr").add(Q("td")
        .add(mkChart(Dates, Values, true)))))
    ;
  };

  
   async  function mkPosChart(period, ofEveryone)  {sys.$params(arguments.length, 2);
    const div =(   
      sys.$eq(period,cts.daily)? dailyPosDiv:
      sys.$eq(period,cts.weekly)? weeklyPosDiv:
       monthlyPosDiv
    );
    div
      .removeAll()
      .add(ui.img("wait.gif"))
    ;

    const {Dates, Values} = await  client.send({
      prg: cts.appName,
      source: "CardPg",
      rq: "positions",
      mdId: md[model.id],
      Params:Params,
      period:period,
      ofEveryone:ofEveryone
    });

    div
    .removeAll()
    .add(Q("table")
      .add(Q("tr")
        .add(Q("td")
          .style("width:5px;white-space: nowrap;")
          .text(II("Positions") + " " + (ofEveryone
                ? II("of everyone")
                : II("of group")
              )))
        .add(Q("td")
          .style("text-align", "left")
          .add(ui.link(function(ev)   {sys.$params(arguments.length, 1);
                mkPosChart(cts.daily, !sys.asBool(ofEveryone));
                mkPosChart(cts.weekly, !sys.asBool(ofEveryone));
                mkPosChart(cts.monthly, !sys.asBool(ofEveryone));
              })
            .klass("link")
            .text("[" + (
                ofEveryone
                  ? II("of group")
                  : II("of everyone")
              ) + "]"))))
      .add(Q("tr")
        .add(Q("td")
          .att("colspan", 2)
          .add(mkChart(Dates, Values, false)))))
    ;
  };

  const Ops = [
    vmenu.title(II("Investors")),
    vmenu.separator()
  ];
  for (const  cdId  of sys.$forObject( CardIds))
    arr.push(Ops,vmenu.option(cardId.id(cdId), cardId.id(cdId), function()  {sys.$params(arguments.length, 0); changeInv(cdId);}));
  const vmenuWg =sys.$checkNull( vmenu.mk(Ops, card.id(cd)));

  wg
    .removeAll()
    .add(Q("table")
      .klass("main")
      .add(Q("tr")
        .add(Q("td")
          .style("width:10px;vertical-align:top")
          .add(vmenuWg))
        .add(Q("td")
          .style("vertical-align:top")

          .add(Q("div")
            .style("text-align: center")
            .add(Q("span").text("["))
            .add(Q("a")
              .att(
                "href",
                cts.urlMMarket + "?charts&" + md[model.id] + "&" + cd[card.paramsIx]
              )
              .text("MMarket"))
            .add(Q("span").text("]"))
            .add(ui.link(removeInv)
              .klass("link")
              .style("padding-left:10px")
              .att("title", II("Remove investor"))
              .add(ui.img("delete").style("vertical-align:top"))))
          .add(Q("hr"))

          .add(Q("table")
            .att("align", "center")
            .klass("flat")
            .add(Q("tr")
              .add(Q("td")
                .klass("chead")
                .text(II("Model")))
              .adds(arr.map(md[model.ParamNames], function(n)  {sys.$params(arguments.length, 1);  return Q("td")
                  .klass("rhead")
                  .text(n)
                ;}))
              .add(Q("td")
                .klass("chead")
                .text(II("Assets"))))
            .add(Q("tr")
              .add(Q("td")
                .klass("cframe")
                .text(md[model.name]))
              .adds(iter.map(
                iter.$range(0,arr.size(Params)),
                function(i)  {sys.$params(arguments.length, 1);  return Q("td")
                  .klass("rframe")
                  .text(model.paramToStr(md,i, Params[i]))
                ;}))
              .add(Q("td")
                .klass("rframe")
                .text(math.toIso(cd[card.assets], 2)))))
          .add(Q("div").klass("separator2"))

          .add(Q("table")
            .att("align", "center")
            .klass("flat")
            .add(Q("tr")
              .add(Q("td")
                .klass("chead")
                .text(II("Mk. Cash")))
              .add(Q("td")
                .klass("chead")
                .text(II("Withdr.")))
              .add(Q("td")
                .klass("chead")
                .text(II("Tt. Cash")))
              .add(Q("td")
                .klass("chead")
                .text(II("Days")))
              .add(Q("td")
                .klass("chead")
                .text(II("Sales")))
              .add(Q("td")
                .klass("chead")
                .text(II("Sales / Year"))))
            .add(Q("tr")
              .add(Q("td")
                .klass("rframe")
                .text(math.toIso(cd[card.cash] - cd[card.withdrawals], 2)))
              .add(Q("td")
                .klass("rframe")
                .text(math.toIso(cd[card.withdrawals], 2)))
              .add(Q("td")
                .klass("rframe")
                .text(math.toIso(cd[card.cash], 2)))
              .add(Q("td")
                .klass("rframe")
                .text(math.toIso(cd[card.days], 0)))
              .add(Q("td")
                .klass("rframe")
                .text(math.toIso(cd[card.sales], 0)))
              .add(Q("td")
                .klass("rframe")
                .text(math.toIso(math.toInt(cd[card.sales] * cts.ydaysV[0] /
                  cd[card.days]), 0)))))
          .add(Q("div").klass("separator2"))

          .add(Q("table")
            .att("align", "center")
            .add(Q("tr")
              .add(Q("td")
                .add(ui.link(showPortfolio)
                  .klass("link")
                  .text(II("Portfolio"))))
              .add(Q("td")
                .add(ui.link(showJail)
                  .klass("link")
                  .text(II("Rebuys"))))
              .add(Q("td")
                .add(ui.link(showOrders)
                  .klass("link")
                  .text(II("Orders"))))
            ))

          .add(ui.hrule(II("Daily"), 50))
          .add(Q("table")
            .att("align", "center")
            .add(Q("tr")
              .add(Q("td")
                .add(dailyAssetsDiv))
              .add(Q("td")
                .add(dailyPosDiv))))

          .add(ui.hrule(II("Weekly"), 50))
          .add(Q("table")
            .att("align", "center")
            .add(Q("tr")
              .add(Q("td")
                .add(weeklyAssetsDiv))
              .add(Q("td")
                .add(weeklyPosDiv))))

          .add(ui.hrule(II("Monthly"), 50))
          .add(Q("table")
            .att("align", "center")
            .add(Q("tr")
              .add(Q("td")
                .add(monthlyAssetsDiv))
              .add(Q("td")
                .add(monthlyPosDiv))))

    )))

    .add(modalBox.mkWg(mBox))
  ;

  mkAssetsChart(cts.daily);
  mkPosChart(cts.daily, false);
  mkAssetsChart(cts.weekly);
  mkPosChart(cts.weekly, false);
  mkAssetsChart(cts.monthly);
  mkPosChart(cts.monthly, false);
};
