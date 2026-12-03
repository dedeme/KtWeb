import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as lineChart from  "../libdm/lineChart.js";
import * as withoutOperationsWg from  "../wgs/withoutOperationsWg.js";
import * as profitsWg from  "../wgs/profitsWg.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);



const [tMonth, tYear, tLastYear, tAll] =[0, 1, 2, 3];








export  async  function mk(wg, type, nInputs, inv)  {sys.$params(arguments.length, 4);

  
  const {creationDate, profits, profitsPerc,
  
  Month, Year, LastYear, All}
  = await  client.send({
    prg: cts.appName,
    source: "ChartsPg",
    rq: "idata",
    type:type,
    nInputs:nInputs,
    inv:inv
  });

  if (!sys.asBool(Month)) {
    withoutOperationsWg.mk(wg);
    return;
  }

  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .text(II("Profits")))
    .add(profitsWg.mk(creationDate, profits, profitsPerc))
    .add(Q("div")
      .klass("head")
      .text(II("Last Month")))
    .add(mkChart(tMonth, Month))
    .add(Q("div")
      .klass("head")
      .text(II("Current Year")))
    .add(mkChart(tYear, Year))
    .add(Q("div")
      .klass("head")
      .text(II("Last Year")))
    .add(mkChart(tLastYear, LastYear))
    .add(Q("div")
      .klass("head")
      .text(II("All")))
    .add(mkChart(tAll, All))
  ;
};


 function mkChart(type, Data)  {sys.$params(arguments.length, 2);
  const Dates = [];
  const Vals = [];
  for (const P  of sys.$forObject( Data)) {
    arr.push(Dates,P[0]);
    arr.push(Vals,P[1]);
  }
  if (sys.$neq(Data , tAll)) {
    const v0 =sys.$checkNull( Vals[0]);
    for (const [i, v]  of sys.$forObject2( Vals)) Vals[i] = v - v0;
  }
  const profits =sys.$checkNull( arr.peek(Vals));

  const Chart =sys.$checkNull( lineChart.mkExample());
  Chart.exArea.width = 600;
  Chart.exArea.height = 200;
  Chart.exArea.atts.border.width = 0;
  Chart.inPadding.top = 10;
  Chart.inPadding.right = 10;
  Chart.inPadding.bottom = 20;
  Chart.inPadding.left = 85;
  Chart.chartPadding.top = 4;
  Chart.chartPadding.right = 2;
  Chart.chartPadding.bottom = 4;
  Chart.chartPadding.left = 2;

  const back =sys.$checkNull( profits > 0
    ? "#e9e9f2"
    : profits < 0
      ? "#f2e9e9"
      : "#e9e9e9")
    ;
  Chart.exArea.atts.background = back;

  const Lbs =sys.$checkNull( arr.map(Dates,function(d)  {sys.$params(arguments.length, 1);  return time.toIso(time.fromStr(d)[0]);}));
  const ChData =sys.$checkNull( lineChart.mkData(
    Lbs,
    [arr.map(Vals,function(v)  {sys.$params(arguments.length, 1);  return [v];})],
    [lineChart.mkLine(2, "#414141", false)]
  ));
  ChData.round = 0;
  switch (type) {
    case tMonth:{ {
      ChData.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
        if (sys.$eq(i , 0))  return false;
         return sys.$eq(i % 3 , 0);
      };
      ChData.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb,null,2);};
    }break;}
    case tYear:{ {
      ChData.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
        if (sys.$eq(i , 0))  return false;
         return sys.$neq(sys.$slice(Lbs[i - 1],3,5) , sys.$slice(lb,3,5)) ? true : false;
      };
      ChData.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb,3,5);};
    }break;}
    case tLastYear:{ {
      ChData.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
        if (sys.$eq(i , 0))  return false;
         return sys.$neq(sys.$slice(Lbs[i - 1],3,5) , sys.$slice(lb,3,5)) ? true : false;
      };
      ChData.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb,3,5);};
    }break;}
    case tAll:{ {
      ChData.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
        if (sys.$eq(i , 0))  return false;
         return sys.$neq(sys.$slice(Lbs[i - 1], -2,null) , sys.$slice(lb, -2,null)) ? true : false;
      };
      ChData.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb, -2,null);};
    }break;}
  }
  ChData.drawLabel =sys.$checkNull( ChData.drawGrid);

  const profitsWg =sys.$checkNull( Q("table")
    .klass("frame")
    .style("border-collapse : collapse;")
    .add(Q("tr")
      .add(Q("td")
        .style("vertical-align:middle;width:5px")
        .add(ui.led("rgba(0, 0, 0)", 6)))
      .add(Q("td")
        .style(
            "width: 80px;text-align:right;color:" +
            ( profits > 0
                ? "rgba(0, 129, 255)"
                : profits < 0
                  ? "rgba(255, 40, 0)"
                  : "rgba(0, 0, 0)"
            )
          )
        .text(math.toIso(profits, 2)))))
  ;


   return Q("div")
    .add(Q("table")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td")
          .klass("frame")
          .style("background-color:" + back)
          .add(lineChart.mkWg(Chart, ChData)))
        .add(Q("td")
          .add(profitsWg))))
  ;
};
