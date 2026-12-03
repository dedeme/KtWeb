import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as lineChart from  "../libdm/lineChart.js";
import * as upd from  "../data/upd.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);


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






export  function mk(wg,  Dates,  up)  {sys.$params(arguments.length, 3);
  const H =sys.$checkNull( up[upd.Historic]);
  const today =sys.$checkNull( arr.peek(Dates));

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

  
  const Lb0s = []; 
  const Val0s = []; 

  const month = sys.$slice(today,null,6);
  for (const [i, d]  of sys.$forObject2( Dates)) if (sys.$slice(d,null,6) >=  month) {
    arr.push(Lb0s,time.toIso(time.fromStr(d)[0]));
    arr.push(Val0s,H[i]);
  }
  const v00 =sys.$checkNull( Val0s[0]);
  for (const [i, v]  of sys.$forObject2( Val0s)) Val0s[i] = [v - v00];
  const finalV0 =sys.$checkNull( arr.peek(Val0s)[0]);
  const Att0s = [lineChart.mkLine(2, "#414141", false)];

  const Data0 =sys.$checkNull( lineChart.mkData(Lb0s, [Val0s], Att0s));
  Data0.round = 0;
  Data0.Labels = Lb0s;
  Data0.SetValues = [Val0s];
  Data0.SetAtts = Att0s;
  Data0.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
    if (sys.$eq(i , 0))  return false;
     return sys.$eq(i % 3 , 0);
  };
  Data0.drawLabel =sys.$checkNull( Data0.drawGrid);
  Data0.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb,null,2);};

  const back0 =sys.$checkNull( finalV0 > 0
    ? "#e9e9f2"
    : finalV0 < 0
      ? "#f2e9e9"
      : "#e9e9e9")
    ;

  const lastMonth =sys.$checkNull( Q("table")
    .att("align", "center")
    .add(Q("tr")
      .add(Q("td")
        .klass("frame0")
        .style("background-color:" + back0)
        .add(lineChart.mkWg(Chart, Data0)))
      .add(Q("td")
        .add(Q("table")
          .klass("frame")
          .style("border-collapse : collapse;")
          .add(mkTr("rgba(0, 0, 0)", finalV0))))))
  ;

  
  const Lb1s = []; 
  const Val1s = []; 

  const year = sys.$slice(today,null,4);

  for (const [i, d]  of sys.$forObject2( Dates)) if (sys.$slice(d,null,4) >=  year) {
    arr.push(Lb1s,time.toIso(time.fromStr(d)[0]));
    arr.push(Val1s,H[i]);
  }
  const v10 =sys.$checkNull( Val1s[0]);
  for (const [i, v]  of sys.$forObject2( Val1s)) Val1s[i] = [v - v10];
  const finalV1 =sys.$checkNull( arr.peek(Val1s)[0]);
  const Att1s = [lineChart.mkLine(2, "#414141", false)];

  const Data1 =sys.$checkNull( lineChart.mkData(Lb1s, [Val1s], Att1s));
  Data1.round = 0;
  Data1.Labels = Lb1s;
  Data1.SetValues = [Val1s];
  Data1.SetAtts = Att1s;
  Data1.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
    if (sys.$eq(i , 0))  return false;
     return sys.$neq(sys.$slice(Lb1s[i - 1],3,5) , sys.$slice(lb,3,5)) ? true : false;
  };
  Data1.drawLabel =sys.$checkNull( Data1.drawGrid);
  Data1.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb,3,5);};

  const back1 =sys.$checkNull( finalV1 > 0
    ? "#e9e9f2"
    : finalV1 < 0
      ? "#f2e9e9"
      : "#e9e9e9")
    ;

  const currentYear =sys.$checkNull( Q("table")
    .att("align", "center")
    .add(Q("tr")
      .add(Q("td")
        .klass("frame0")
        .style("background-color:" + back1)
        .add(lineChart.mkWg(Chart, Data1)))
      .add(Q("td")
        .add(Q("table")
          .klass("frame")
          .style("border-collapse : collapse;")
          .add(mkTr("rgba(0, 0, 0)", finalV1))))))
  ;

  
  const Lb2s = []; 
  const Val2s = []; 

  const year2 =sys.$checkNull( time.toStr(time.addDays(time.fromStr(today)[0],  -365)));
  for (const [i, d]  of sys.$forObject2( Dates)) if (d >= year2) {
    arr.push(Lb2s,time.toIso(time.fromStr(d)[0]));
    arr.push(Val2s,H[i]);
  }
  const v20 =sys.$checkNull( Val2s[0]);
  for (const [i, v]  of sys.$forObject2( Val2s)) Val2s[i] = [v - v20];
  const finalV2 =sys.$checkNull( arr.peek(Val2s)[0]);
  const Att2s = [lineChart.mkLine(2, "#414141", false)];

  const Data2 =sys.$checkNull( lineChart.mkData(Lb2s, [Val2s], Att2s));
  Data2.round = 0;
  Data2.Labels = Lb2s;
  Data2.SetValues = [Val2s];
  Data2.SetAtts = Att2s;
  Data2.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
    if (sys.$eq(i , 0))  return false;
     return sys.$neq(sys.$slice(Lb2s[i - 1],3,5) , sys.$slice(lb,3,5)) ? true : false;
  };
  Data2.drawLabel =sys.$checkNull( Data2.drawGrid);
  Data2.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb,3,5);};

  const back2 =sys.$checkNull( finalV2 > 0
    ? "#e9e9f2"
    : finalV2 < 0
      ? "#f2e9e9"
      : "#e9e9e9")
    ;

  const lastYear =sys.$checkNull( Q("table")
    .att("align", "center")
    .add(Q("tr")
      .add(Q("td")
        .klass("frame0")
        .style("background-color:" + back2)
        .add(lineChart.mkWg(Chart, Data2)))
      .add(Q("td")
        .add(Q("table")
          .klass("frame")
          .style("border-collapse : collapse;")
          .add(mkTr("rgba(0, 0, 0)", finalV2))))))
  ;

  
  const Lb3s = []; 
  const Val3s = []; 

  const prevMV = [""];
  for (const [i, d]  of sys.$forObject2( Dates)) {
    const m = sys.$slice(d,4,6);
    if (sys.$neq(prevMV[0] , m)) {
      prevMV[0] = m;
      arr.push(Lb3s,sys.$slice(time.toIso(time.fromStr(d)[0]),3,null));
      arr.push(Val3s,H[i]);
    }
  }
  if (arr.size(Lb3s) < 2) {
      arr.push(Lb3s,Dates[1]);
      arr.push(Val3s,H[1]);
  }
  const v30 =sys.$checkNull( Val3s[0]);
  for (const [i, v]  of sys.$forObject2( Val3s)) Val3s[i] = [v - v30];
  const finalV3 =sys.$checkNull( arr.peek(Val3s)[0]);
  const Att3s = [lineChart.mkLine(2, "#414141", false)];

  const Data3 =sys.$checkNull( lineChart.mkData(Lb3s, [Val3s], Att3s));
  Data3.round = 0;
  Data3.Labels = Lb3s;
  Data3.SetValues = [Val3s];
  Data3.SetAtts = Att3s;
  Data3.drawGrid = function(lb, i)  {sys.$params(arguments.length, 2);
    if (sys.$eq(i , 0))  return false;
     return sys.$neq(sys.$slice(Lb3s[i - 1], -2,null) , sys.$slice(lb, -2,null)) ? true : false;
  };
  Data3.drawLabel =sys.$checkNull( Data3.drawGrid);
  Data3.mapLabel = function(lb, i)  {sys.$params(arguments.length, 2);  return sys.$slice(lb, -2,null);};

  const back3 =sys.$checkNull( finalV3 > 0
    ? "#e9e9f2"
    : finalV3 < 0
      ? "#f2e9e9"
      : "#e9e9e9")
    ;

  const all =sys.$checkNull( Q("table")
    .att("align", "center")
    .add(Q("tr")
      .add(Q("td")
        .klass("frame0")
        .style("background-color:" + back3)
        .add(lineChart.mkWg(Chart, Data3)))
      .add(Q("td")
        .add(Q("table")
          .klass("frame")
          .style("border-collapse : collapse;")
          .add(mkTr("rgba(0, 0, 0)", finalV3))))))
  ;



  wg
    .removeAll()
    .add(Q("div").klass("head").html(II("Last Month")))
    .add(lastMonth)
    .add(Q("div").klass("head").html(II("Current Year")))
    .add(currentYear)
    .add(Q("div").klass("head").html(II("Last Year")))
    .add(lastYear)
    .add(Q("div").klass("head").html(II("All")))
    .add(all)
  ;
};
