import * as arr from '../../_js/arr.js';import * as bytes from '../../_js/bytes.js';import * as storage from '../../_js/storage.js';import * as sys from '../../_js/sys.js';import * as client from '../../_js/client.js';import * as b64 from '../../_js/b64.js';import * as ui from '../../_js/ui.js';import * as js from '../../_js/js.js';import * as iter from '../../_js/iter.js';import * as math from '../../_js/math.js';import * as str from '../../_js/str.js';import * as timer from '../../_js/timer.js';import * as domo from '../../_js/domo.js';import * as dic from '../../_js/dic.js';import * as cryp from '../../_js/cryp.js';import * as time from '../../_js/time.js';




import * as lineChart from  "../../libdm/lineChart.js";
import * as cts from  "../../cts.js";
import * as oppTbEntry from  "../../data/opp/oppTbEntry.js";
import * as i18n from  "../../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);


 function mkBigTd()  {sys.$params(arguments.length, 0);  return Q("td").style("font-size:large;text-align:right");};


 function dfFmt(n)  {sys.$params(arguments.length, 1);
  const color =sys.$checkNull( n < 0 ? "aa2800" : n > 0 ? "0041aa" : "000000");
   return "<font color='" + color + "'>" + math.toIso(n, 2) + "</font>";
};


 function mkTr(color, val)  {sys.$params(arguments.length, 2);  return Q("tr")
    .add(Q("td")
      .style("vertical-align:middle;width:5px")
      .add(ui.led(color, 6)))
    .add(Q("td")
      .style(
          "width: 80px;text-align:right;color:" +
          ( val > 0
              ? "rgba(0, 129, 255)"
              : val < 0
                ? "rgba(255, 40, 0)"
                : "rgba(0, 0, 0)"
          )
        )
      .text(math.toIso(val, 2)))
  ;};


 function mkIncrement(buys, sales, total)  {sys.$params(arguments.length, 3);  return Q("table")
    .klass("frame")
    .style("border-collapse : collapse;")
    .add(mkTr("rgba(255, 40, 0)", buys))
    .add(mkTr("rgba(0, 129, 255)", sales))
    .add(mkTr("rgba(0, 0, 0)", total))
  ;};


 function mkTr2(isMarket, val)  {sys.$params(arguments.length, 2);  return Q("tr")
    .add(Q("td")
      .style("vertical-align:middle;width:5px")
      .add(isMarket ? ui.img("mk").style("width:16px")
        : ui.img("fi")))
    .add(Q("td")
      .style(
          "width: 80px;text-align:right;color:" +
          ( val > 0
              ? "rgba(0, 129, 255)"
              : val < 0
                ? "rgba(255, 40, 0)"
                : "rgba(0, 0, 0)"
          )
        )
      .text(math.toIso(val, 2)))
  ;};



export  async  function mk(wg)  {sys.$params(arguments.length, 1);
    const {AllEs} = await  client.send({
    prg: cts.appName,
    module: "Opp",
    source: "ChartsPg",
    rq: "idata"
  });
  if (arr.size(AllEs) < 2) {
    wg
      .removeAll()
      .add(Q("table")
        .att("align", "center")
        .klass("frame")
        .add(Q("tr")
          .add(Q("td")
            .text(i18n.fmt(
                II("Table has not enaugh data (%0 records)"),
                "" + arr.size(AllEs)
              )))))
    ;
    return;
  }

   const e =sys.$checkNull( arr.peek(AllEs));
   const e1 =sys.$checkNull( AllEs[arr.size(AllEs) - 2]);
   const now =sys.$checkNull( time.fromStr(e[oppTbEntry.date])[0]);
  const summary =sys.$checkNull( Q("table")
    .att("align", "center")
    .klass("frame")
    .add(Q("tr")
      .add(Q("td")
        .att("rowspan", 2)
        .style("font-size:large;vertical-align:top")
        .text(time.toIso(now) + " :"))
      .add(mkBigTd()
        .text(" [ "))
      .add(mkBigTd()
        .html("<font color='aa2800'>" + math.toIso(e[oppTbEntry.buys], 2) + "</font>"))
      .add(mkBigTd()
        .text(" | "))
      .add(mkBigTd()
        .html("<font color='0041aa'>" + math.toIso(e[oppTbEntry.sales], 2) + "</font>"))
      .add(mkBigTd()
        .text(" | "))
      .add(mkBigTd()
        .html(
          "<font color='000000'>" +
          math.toIso(e[oppTbEntry.buys] + e[oppTbEntry.sales], 2) +
          "</font>"))
      .add(mkBigTd()
        .text(" ]")))
    .add(Q("tr")
      .add(mkBigTd()
        .text(" [ "))
      .add(mkBigTd()
        .html(dfFmt(e[oppTbEntry.buys] - e1[oppTbEntry.buys])))
      .add(mkBigTd()
        .text(" | "))
      .add(mkBigTd()
        .html(dfFmt(e[oppTbEntry.sales] - e1[oppTbEntry.sales])))
      .add(mkBigTd()
        .text(" | "))
      .add(mkBigTd()
        .html(dfFmt(e[oppTbEntry.buys] - e1[oppTbEntry.buys] + e[oppTbEntry.sales] - e1[oppTbEntry.sales])))
      .add(mkBigTd()
        .text(" ]"))))
    ;

  const year1 =sys.$checkNull( time.toStr(time.addDays(now, -365)));
   const LastYearEntries =sys.$checkNull(
    arr.dropWhile(AllEs,function( e)  {sys.$params(arguments.length, 1);  return e[oppTbEntry.date] < year1;}));
  const month6 =sys.$checkNull( time.toStr(time.addDays(now, -182)));
   const Month6Entries =sys.$checkNull(
    arr.dropWhile(LastYearEntries,function( e)  {sys.$params(arguments.length, 1);  return e[oppTbEntry.date] < month6;}));
  const month3 =sys.$checkNull( time.toStr(time.addDays(now, -91)));
   const Month3Entries =sys.$checkNull(
    arr.dropWhile(Month6Entries,function( e)  {sys.$params(arguments.length, 1);  return e[oppTbEntry.date] < month3;}));
  const month1 =sys.$checkNull( time.toStr(time.addDays(now, -30)));
   const Month1Entries =sys.$checkNull(
    arr.dropWhile(Month3Entries,function( e)  {sys.$params(arguments.length, 1);  return e[oppTbEntry.date] < month1;}));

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

  

   const ef0 =sys.$checkNull( Month1Entries[0]);
   const el0 =sys.$checkNull( arr.peek(Month1Entries));
  const buys0 = el0[oppTbEntry.buys] - ef0[oppTbEntry.buys];
  const sales0 = el0[oppTbEntry.sales] - ef0[oppTbEntry.sales];
  const total0 = el0[oppTbEntry.buys] - ef0[oppTbEntry.buys] + el0[oppTbEntry.sales] - ef0[oppTbEntry.sales];

  const back0 =sys.$checkNull( total0 > 0
    ? "#e9e9f2"
    : total0 < 0
      ? "#f2e9e9"
      : "#e9e9e9")
    ;
  Chart.exArea.atts.background = back0;

  const Lb0s = [];
  const Val0s = [[], [], []];
  for (const  e  of sys.$forObject( Month1Entries)) {
    arr.push(Lb0s,time.toIso(time.fromStr(e[oppTbEntry.date])[0]));
    arr.push(Val0s[0], [e[oppTbEntry.sales]]);
    arr.push(Val0s[1], [e[oppTbEntry.buys] + e[oppTbEntry.sales]]);
    arr.push(Val0s[2], [e[oppTbEntry.buys]]);
  }
  const Att0s = [
    lineChart.mkLine(2, "#0041aa", false),
    lineChart.mkLine(2, "#414141", false),
    lineChart.mkLine(2, "#aa4100", false)
  ];
  const Data0 =sys.$checkNull( lineChart.mkData(Lb0s, Val0s, Att0s));
  Data0.round = 0;
  Data0.Labels = Lb0s;
  Data0.SetValues = [Val0s[0], Val0s[1], Val0s[2]];
  Data0.SetAtts = Att0s;
  Data0.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
    if (sys.$eq(i , 0))  return false;
     return sys.$eq(i % 3 , 0);
  };
  Data0.drawLabel =sys.$checkNull( Data0.drawGrid);
  Data0.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb,null,2);};

  const lastMonth =sys.$checkNull( Q("table")
    .att("align", "center")
    .add(Q("tr")
      .add(Q("td")
        .klass("frame0")
        .style("background-color:" + back0)
        .add(lineChart.mkWg(Chart, Data0)))
      .add(Q("td")
        .add(mkIncrement(buys0, sales0, total0)))))
  ;

  

   const ef1 =sys.$checkNull( Month3Entries[0]);
   const el1 =sys.$checkNull( arr.peek(Month3Entries));
  const buys1 = el1[oppTbEntry.buys] - ef1[oppTbEntry.buys];
  const sales1 = el1[oppTbEntry.sales] - ef1[oppTbEntry.sales];
  const total1 = el1[oppTbEntry.buys] - ef1[oppTbEntry.buys] + el1[oppTbEntry.sales] - ef1[oppTbEntry.sales];

  Chart.chartPadding.top = 2;
  Chart.chartPadding.bottom = 2;
  const back1 =sys.$checkNull( total1 > 0
    ? "#e9e9f2"
    : total1 < 0
      ? "#f2e9e9"
      : "#e9e9e9")
    ;
  Chart.exArea.atts.background = back1;

  const Lb1s = [];
  const Val1s = [[], [], []];
  for (const  e  of sys.$forObject( Month3Entries)) {
    arr.push(Lb1s,time.toIso(time.fromStr(e[oppTbEntry.date])[0]));
    arr.push(Val1s[0], [e[oppTbEntry.sales]]);
    arr.push(Val1s[1], [e[oppTbEntry.buys] + e[oppTbEntry.sales]]);
    arr.push(Val1s[2], [e[oppTbEntry.buys]]);
  }
  const Att1s = [
    lineChart.mkLine(1.5, "#0041aa", false),
    lineChart.mkLine(1.5, "#414141", false),
    lineChart.mkLine(1.5, "#aa4100", false)
  ];
  const Data1 =sys.$checkNull( lineChart.mkData(Lb1s, Val1s, Att1s));
  Data1.round = 0;
  Data1.Labels = Lb1s;
  Data1.SetValues = [Val1s[0], Val1s[1], Val1s[2]];
  Data1.SetAtts = Att1s;
  Data1.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
    if (sys.$eq(i , 0))  return false;
     return sys.$eq(i % 5 , 0);
  };
  Data1.drawLabel =sys.$checkNull( Data1.drawGrid);
  Data1.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb,null,2) + "/" + sys.$slice(lb,3,5);};

  const last3months =sys.$checkNull( Q("table")
    .att("align", "center")
    .add(Q("tr")
      .add(Q("td")
        .klass("frame0")
        .style("background-color:" + back1)
        .add(lineChart.mkWg(Chart, Data1)))
      .add(Q("td")
        .add(mkIncrement(buys1, sales1, total1)))))
  ;

  

   const ef2 =sys.$checkNull( Month6Entries[0]);
   const el2 =sys.$checkNull( arr.peek(Month6Entries));
  const buys2 = el2[oppTbEntry.buys] - ef2[oppTbEntry.buys];
  const sales2 = el2[oppTbEntry.sales] - ef2[oppTbEntry.sales];
  const total2 = el2[oppTbEntry.buys] - ef2[oppTbEntry.buys] + el2[oppTbEntry.sales] - ef2[oppTbEntry.sales];

  const back2 =sys.$checkNull( total2 > 0
    ? "#e9e9f2"
    : total2 < 0
      ? "#f2e9e9"
      : "#e9e9e9")
    ;
  Chart.exArea.atts.background = back2;

  const Lb2s = [];
  const Val2s = [[], [], []];
  for (const  e  of sys.$forObject( Month6Entries)) {
    arr.push(Lb2s,time.toIso(time.fromStr(e[oppTbEntry.date])[0]));
    arr.push(Val2s[0], [e[oppTbEntry.sales]]);
    arr.push(Val2s[1], [e[oppTbEntry.buys] + e[oppTbEntry.sales]]);
    arr.push(Val2s[2], [e[oppTbEntry.buys]]);
  }
  const Att2s = [
    lineChart.mkLine(1.5, "#0041aa", false),
    lineChart.mkLine(1.5, "#414141", false),
    lineChart.mkLine(1.5, "#aa4100", false)
  ];
  const Data2 =sys.$checkNull( lineChart.mkData(Lb2s, Val2s, Att2s));
  Data2.round = 0;
  Data2.Labels = Lb2s;
  Data2.SetValues = [Val2s[0], Val2s[1], Val2s[2]];
  Data2.SetAtts = Att2s;
  Data2.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
    if (sys.$eq(i , 0))  return false;
     return sys.$eq(i % 10 , 0);
  };
  Data2.drawLabel =sys.$checkNull( Data2.drawGrid);
  Data2.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb,null,2) + "/" + sys.$slice(lb,3,5);};

  const last6months =sys.$checkNull( Q("table")
    .att("align", "center")
    .add(Q("tr")
      .add(Q("td")
        .klass("frame0")
        .style("background-color:" + back2)
        .add(lineChart.mkWg(Chart, Data2)))
      .add(Q("td")
        .add(mkIncrement(buys2, sales2, total2)))))
  ;

  

   const ef3 =sys.$checkNull( LastYearEntries[0]);
   const el3 =sys.$checkNull( arr.peek(LastYearEntries));
  const buys3 = el3[oppTbEntry.buys] - ef3[oppTbEntry.buys];
  const sales3 = el3[oppTbEntry.sales] - ef3[oppTbEntry.sales];
  const total3 = el3[oppTbEntry.buys] - ef3[oppTbEntry.buys] + el3[oppTbEntry.sales] - ef3[oppTbEntry.sales];

  const back3 =sys.$checkNull( total3 > 0
    ? "#e9e9f2"
    : total3 < 0
      ? "#f2e9e9"
      : "#e9e9e9")
    ;
  Chart.exArea.atts.background = back3;

  const Lb3s = [];
  const Val3s = [[], [], []];
  for (const  e  of sys.$forObject( LastYearEntries)) {
    arr.push(Lb3s,time.toIso(time.fromStr(e[oppTbEntry.date])[0]));
    arr.push(Val3s[0], [e[oppTbEntry.sales]]);
    arr.push(Val3s[1], [e[oppTbEntry.buys] + e[oppTbEntry.sales]]);
    arr.push(Val3s[2], [e[oppTbEntry.buys]]);
  }
  const Att3s = [
    lineChart.mkLine(1.5, "#0041aa", false),
    lineChart.mkLine(1.5, "#414141", false),
    lineChart.mkLine(1.5, "#aa4100", false)
  ];
  const Data3 =sys.$checkNull( lineChart.mkData(Lb3s, Val3s, Att3s));
  Data3.round = 0;
  Data3.Labels = Lb3s;
  Data3.SetValues = [Val3s[0], Val3s[1], Val3s[2]];
  Data3.SetAtts = Att3s;
  Data3.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
    if (sys.$eq(i , 0))  return false;
     return sys.$neq(sys.$slice(Lb3s[i - 1],3,5) , sys.$slice(lb,3,5)) ? true : false;
  };
  Data3.drawLabel =sys.$checkNull( Data3.drawGrid);
  Data3.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb,3,5);};

  const lastYear =sys.$checkNull( Q("table")
    .att("align", "center")
    .add(Q("tr")
      .add(Q("td")
        .klass("frame0")
        .style("background-color:" + back3)
        .add(lineChart.mkWg(Chart, Data3)))
      .add(Q("td")
        .add(mkIncrement(buys3, sales3, total3)))))
  ;

  wg
    .removeAll()
    .add(summary)
    .add(Q("div").klass("head").html(II("Last Month")))
    .add(lastMonth)
    .add(Q("div").klass("head").html(II("Last 3 Months")))
    .add(last3months)
    .add(Q("div").klass("head").html(II("Last 6 Months")))
    .add(last6months)
    .add(Q("div").klass("head").html(II("Last Year")))
    .add(lastYear)
  ;
};
