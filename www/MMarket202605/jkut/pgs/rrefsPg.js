import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as lineChart from  "../libdm/lineChart.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const imodel = "APRX";
const Iparams = [0.25, 0.0175];

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
    const {Cos} = await  client.send({
    prg: cts.appName,
    source: "RrefsPg",
    rq: "cos"
  });
  arr.sort(Cos,function(c1, c2)  {sys.$params(arguments.length, 2);  return c1 < c2;});

  const TdMMs = []; 
  const TdMs = []; 
  const TdFRMs = []; 
  const Trs = []; 
  for (let i = 0;i < arr.size(Cos); ++i) {
    const tdMM =sys.$checkNull( Q("td").style("text-align:center").add(ui.img("wait.gif")));
    const tdM =sys.$checkNull( Q("td").style("text-align:center").add(ui.img("wait.gif")));
    const tdFRM =sys.$checkNull( Q("td").style("text-align:center").add(ui.img("wait.gif")));
    arr.push(TdMMs,tdMM);
    arr.push(TdMs,tdM);
    arr.push(TdFRMs,tdFRM);
    arr.push(Trs,Q("tr").adds([tdMM, tdM, tdFRM]));
  }

  const note = '"' + II("To change model modify") + "\\npgs/rrefsPg.jkut\"";
  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .html(imodel + "[" +
        arr.join(arr.map(Iparams, function(n)  {sys.$params(arguments.length, 1);  return "" + n;}), ", ") +
        "]" +
        "<sup><span style='cursor:pointer' onClick='alert(" +
          note +
        ");'>*</span></sup>"
      ))
    .add(Q("table")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td")
          .add(ui.hrule("MMarket", 20)))
        .add(Q("td")
          .add(ui.hrule("Market", 20)))
        .add(Q("td")
          .add(ui.hrule("FRMarket", 20))))
      .adds(Trs))
  ;

  for (let i = 0;i < arr.size(Cos); ++i) {
    const nick =sys.$checkNull( Cos[i]);
    await updateCo(nick, TdMMs[i], TdMs[i], TdFRMs[i]);
  }
};


 async  function updateCo(nick, tdMM, tdM, tdFRM)  {sys.$params(arguments.length, 4);
   const {Dates,  Closes, 
   RefMMs,  RefMs, refFRM} = 
    await  client.send({
      prg: cts.appName,
      source: "RrefsPg",
      rq: "update",
      imodel:imodel,
      Iparams:Iparams,
      nick:nick
    });
   const RefFRMs =sys.$checkNull( arr.copy(Closes));
  RefFRMs[arr.size(RefFRMs) - 1] = refFRM;

  mkTd(tdMM, nick, Dates, Closes, RefMMs);
  mkTd(tdM, nick, Dates, Closes, RefMs);
  mkTd(tdFRM, nick, Dates, Closes, RefFRMs);
};



 function mkTd(td, nick, Dates,  Closes,  Refs)  {sys.$params(arguments.length, 5);
  const Labels =sys.$checkNull( arr.map(Dates, function(d)  {sys.$params(arguments.length, 1);  return time.toIso(time.fromStr(d)[0]);}));
  const RefsUp =sys.$checkNull( arr.fromIter(iter.map(
    iter.$range(0,arr.size(Closes)),
    function(i)  {sys.$params(arguments.length, 1);
      const q =sys.$checkNull( Closes[i]);
      const r =sys.$checkNull( Refs[i]);
       return r > q ? [r] : [];
    }
  )));
  for (const [i, r]  of sys.$forObject2( sys.$slice(RefsUp,null, -1))) {
    const r1 =sys.$checkNull( RefsUp[i + 1]);
    if (!sys.asBool(!sys.asBool(r)) && !sys.asBool(!sys.asBool(r1)) && r[0] < r1[0]) RefsUp[i] = [];
  }
  const RefsDown =sys.$checkNull( arr.fromIter(iter.map(
    iter.$range(0,arr.size(Closes)),
    function(i)  {sys.$params(arguments.length, 1);
      const q =sys.$checkNull( Closes[i]);
      const r =sys.$checkNull( Refs[i]);
       return r < q ? [r] : [];
    }
  )));
  for (const [i, r]  of sys.$forObject2( sys.$slice(RefsDown,null, -1))) {
    const r1 =sys.$checkNull( RefsDown[i + 1]);
    if (!sys.asBool(!sys.asBool(r)) && !sys.asBool(!sys.asBool(r1)) && r[0] > r1[0]) RefsDown[i] = [];
  }

  const Ch =sys.$checkNull( lineChart.mkExample());
  Ch.exArea.width = 300;
  Ch.exArea.height = 150;
  Ch.exArea.atts.background = "#ffffff";
  Ch.inAtts.background = "#e9e9e9";

  const Data =sys.$checkNull( lineChart.mkData(
    Labels,
    [ RefsUp,
      RefsDown,
      arr.map(Closes, function(q)  {sys.$params(arguments.length, 1);  return [q];})],
    [ lineChart.mkLine(1, "#4060a0", false),
      lineChart.mkLine(1, "#a06040", false),
      lineChart.mkLine(1, "#000000", false)
    ]
  ));

  Data.maxMinRound = function(mx, mn)  {sys.$params(arguments.length, 2);  return mx > 10 ? 0 :  -1;};
  const PrevLabel = [sys.$slice(Labels[0],3,5)];
  Data.drawLabel = function(l, i)  {sys.$params(arguments.length, 2);
    if (sys.$eq(i , 0))  return false;
    const l2 = sys.$slice(l,3,5);
    if (sys.$neq(l2 , PrevLabel[0]) && (sys.$eq(l2 , "01") || sys.$eq(l2 , "05") || sys.$eq(l2 , "09"))) {
      PrevLabel[0] = sys.$slice(l,3,5);
       return true;
    }
     return false;
  };
  Data.mapLabel = function(l, n)  {sys.$params(arguments.length, 2);  return sys.$slice(l,3,5);};
  Data.drawGrid = function(l, i)  {sys.$params(arguments.length, 2);  return false;};


  td
    .removeAll()
      .add(Q("table")
        .add(Q("tr")
          .add(Q("td")
            .style("text-align:left")
            .text(nick))
          .add(Q("td")
            .style("text-align:right")
            .text(math.toIso(arr.peek(Refs), 4))))
          .add(Q("tr")
            .add(Q("td")
              .att("colspan", 2)
              .add(lineChart.mkWg(Ch, Data)))))
  ;
};
