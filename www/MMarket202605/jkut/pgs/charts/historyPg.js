import * as arr from '../../_js/arr.js';import * as bytes from '../../_js/bytes.js';import * as storage from '../../_js/storage.js';import * as sys from '../../_js/sys.js';import * as client from '../../_js/client.js';import * as b64 from '../../_js/b64.js';import * as ui from '../../_js/ui.js';import * as js from '../../_js/js.js';import * as iter from '../../_js/iter.js';import * as math from '../../_js/math.js';import * as str from '../../_js/str.js';import * as timer from '../../_js/timer.js';import * as domo from '../../_js/domo.js';import * as dic from '../../_js/dic.js';import * as cryp from '../../_js/cryp.js';import * as time from '../../_js/time.js';




import * as lineChart from  "../../libdm/lineChart.js";
import * as cts from  "../../cts.js";
import * as global from  "../../global.js";
import * as i18n from  "../../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);


const [cAvg, cLast] =[0, 1];


const [sPts, sReal, sRef, sAcc, sProf, sOrder] =[0, 1, 2, 3, 4, 5];


export  function mk(wg, mdId, inv)   {sys.$params(arguments.length, 3);

  const showV = [[]];

  const avgRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "period")
    .checked(true)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;
  const lastRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "period")
    .checked(false)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;

  const ptsRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(true)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;
  const realRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(false)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;
  const refRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(false)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;
  const accRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(false)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;
  const profRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(false)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;
  const orderRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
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

  
  
  
  
   async  function mkChart(period, calculus, source)  {sys.$params(arguments.length, 3);
    
    
     const {Dates,  Values, sales} = await  client.send({
      prg: cts.appName,
      source: "HistoryPg",
      rq: "chartData",
      mdId:mdId,
      period:period,
      inv:inv,
      calculus:calculus,
      dataSource: source
    });
    if (sys.$eq(source , sPts)) {
      for (const [i, V]  of sys.$forObject2( Values))
        Values[i] =sys.$checkNull( !sys.asBool(V) ? [] : [V[0] * 1000]);
    } else if (sys.$neq(source , sOrder)) {
      for (const [i, V]  of sys.$forObject2( Values))
        Values[i] =sys.$checkNull( !sys.asBool(V) ? [] : [V[0] * global.initialCapitalV]);
    }

    for (const [i, d]  of sys.$forObject2( Dates)) Dates[i] = sys.$slice(d,6,null) + "/" + sys.$slice(d,4,6) + "/" + sys.$slice(d,null,4);

    const Ch =sys.$checkNull( lineChart.mkExample());
    Ch.exArea.width = 400;
    Ch.exArea.height = 200;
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
                .att("colspan", 2)
                .add(Q("div")
                  .klass("head")
                  .text(II("Averages")))))
            .add(Q("tr")
              .add(Q("td")
                .style("text-align: right")
                .text(II("Values") + ":"))
              .add(Q("td")
                .klass("prer")
                .text(math.toIso(avg, 0))))
            .add(Q("tr")
              .add(Q("td")
                .style("text-align: right")
                .text(II("Sales(2)") + ":"))
              .add(Q("td")
                .klass("prer")
                .text(math.toIso(sales, 0)))))
          .add(Q("br"))
          .add(Q("table")
            .klass("frame")
            .att("align", "center")
            .add(Q("tr")
              .add(Q("td")
                .att("colspan", 2)
                .add(Q("div")
                  .klass("head")
                  .text(II("Deviation")))))
            .add(Q("tr")
              .add(Q("td")
                .style("text-align: right")
                .text(II("%") + ":"))
              .add(Q("td")
                .klass("prer")
                .text(math.toIso(dev, 2)))))))
    ;
  };

  
  showV[0] = async  function()  {sys.$params(arguments.length, 0);
    const calculus =sys.$checkNull( avgRd.isChecked()
      ? cAvg
      : cLast)
    ;
    const source =sys.$checkNull( ptsRd.isChecked()
      ? sPts
      : realRd.isChecked()
        ? sReal
        : refRd.isChecked()
          ? sRef
          : accRd.isChecked()
            ? sAcc
            : profRd.isChecked()
              ? sProf
              : sOrder)
    ;

    const menuWg =sys.$checkNull( Q("table")
      .klass("main")
      .add(Q("tr")
        .add(Q("td")
          .klass("frame")
          .style("align:left")
          .add(Q("table")
            .add(Q("tr")
              .add(mkOpt(avgRd, II("Average")))
              .add(mkOpt(lastRd, II("Last")))
            )))
         .add(Q("td"))
         .add(Q("td")
          .klass("frame")
          .style("align:right")
          .add(Q("table")
            .add(Q("tr")
              .add(mkOpt(ptsRd, II("Points")))
              .add(mkOpt(realRd, II("Real")))
              .add(mkOpt(refRd, II("Ref.")))
              .add(mkOpt(accRd, II("Acc.")))
              .add(mkOpt(profRd, II("Prf.")))
              .add(Q("td").klass("frame3"))
              .add(mkOpt(orderRd, II("Order")))
            )))))
    ;

    wg
      .removeAll()
      .add(Q("hr"))
      .add(menuWg)
      .add(ui.hrule(II("Daily"), 50))
      .add(await  mkChart("daily", calculus, source))
      .add(ui.hrule(II("Weekly"), 50))
      .add(await  mkChart("weekly", calculus, source))
      .add(ui.hrule(II("Monthly"), 50))
      .add(await  mkChart("monthly", calculus, source))
    ;
  };

  showV[0]();
};
