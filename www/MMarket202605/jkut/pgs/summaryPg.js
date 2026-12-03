import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as evE from  "../data/evE.js";
import * as upRs from  "../data/upRs.js";
import * as smmEntry from  "../data/smmEntry.js";
import * as smmRc from  "../data/smmRc.js";
import * as global from  "../global.js";
import * as fns from  "../fns.js";
import * as cts from  "../cts.js";
import * as model from  "../data/model.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
    const {Summary} = await  client.send({
    prg: cts.appName,
    source: "SummaryPg",
    rq: "idata"
  });

  const TbData = []; 
  for (const  e  of sys.$forObject( Summary))
    arr.push(TbData,smmEntry.mk(
      e[smmRc.mdId], e[smmRc.avg],  -1, e[smmRc.last],  -1, e[smmRc.daily],  -1, e[smmRc.weekly],  -1, e[smmRc.monthly]
    ));

  arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
     return e1[smmEntry.pointsLastVal] > e2[smmEntry.pointsLastVal];}
  );
  for ( const [i, e]  of sys.$forObject2( TbData)) e[smmEntry.pointsLastPs] = i + 1;

  arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
     return e1[smmEntry.dailyVal] < e2[smmEntry.dailyVal];}
  );
  for ( const [i, e]  of sys.$forObject2( TbData)) e[smmEntry.dailyPs] = i + 1;

  arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
     return e1[smmEntry.weeklyVal] < e2[smmEntry.weeklyVal];}
  );
  for ( const [i, e]  of sys.$forObject2( TbData)) e[smmEntry.weeklyPs] = i + 1;

  arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
     return e1[smmEntry.monthlyVal] < e2[smmEntry.monthlyVal];}
  );
  for ( const [i, e]  of sys.$forObject2( TbData)) e[smmEntry.monthlyPs] = i + 1;

  arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
     return e1[smmEntry.pointsAv] > e2[smmEntry.pointsAv];}
  );

  const headUpTds = [
    Q("td"),
    Q("td").klass("chead"),
    Q("td").klass("chead").att("colspan", 4).text(II("Points")),
    Q("td").klass("chead"),
    Q("td").klass("chead").att("colspan", 8).text(II("Deviations"))
  ];
  const headDownTds = [
    Q("td"),
    Q("td").klass("chead"),
    Q("td").klass("rhead").text(II("Average")).style("width:60px"),
    Q("td").klass("chead"),
    Q("td").klass("rhead").text(II("N.")).style("width:20px"),
    Q("td").klass("rhead").text(II("Last")).style("width:60px"),
    Q("td").klass("chead"),

    Q("td").klass("rhead").text(II("N.")).style("width:20px"),
    Q("td").klass("rhead").text(II("Daily")).style("width:60px"),
    Q("td").klass("chead"),
    Q("td").klass("rhead").text(II("N.")).style("width:20px"),
    Q("td").klass("rhead").text(II("Weekly")).style("width:60px"),
    Q("td").klass("chead"),
    Q("td").klass("rhead").text(II("N.")).style("width:20px"),
    Q("td").klass("rhead").text(II("Monthly")).style("width:60px")
  ];

  const Rows =sys.$checkNull( arr.map(TbData,function( e)  {sys.$params(arguments.length, 1);  return Q("tr")
    .add(Q("td").klass("lframe").html(
        "<a href='?results&" + e[smmEntry.mdId] + "'>" + e[smmEntry.mdId] + "</a>"
      ))
    .add(Q("td").klass("chead"))
    .add(Q("td").klass("rframe").text(fns.nfmt(e[smmEntry.pointsAv], 4)))
    .add(Q("td").klass("chead"))
    .add(Q("td").klass("rframe").text(fns.nfmt(e[smmEntry.pointsLastPs], 0)))
    .add(Q("td").klass("rframe").text(fns.nfmt(e[smmEntry.pointsLastVal], 4)))
    .add(Q("td").klass("chead"))
    .add(Q("td").klass("rframe").text(fns.nfmt(e[smmEntry.dailyPs], 0)))
    .add(Q("td").klass("rframe").text(fns.nfmt(e[smmEntry.dailyVal], 4)))
    .add(Q("td").klass("chead"))
    .add(Q("td").klass("rframe").text(fns.nfmt(e[smmEntry.weeklyPs], 0)))
    .add(Q("td").klass("rframe").text(fns.nfmt(e[smmEntry.weeklyVal], 4)))
    .add(Q("td").klass("chead"))
    .add(Q("td").klass("rframe").text(fns.nfmt(e[smmEntry.monthlyPs], 0)))
    .add(Q("td").klass("rframe").text(fns.nfmt(e[smmEntry.monthlyVal], 4)))
  ;}));

  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .text(II("Summary")))
    .add(Q("table")
      .att("align", "center")
      .klass("flat")
      .add(Q("tr")
        .adds(headUpTds))
      .add(Q("tr")
        .adds(headDownTds))
      .adds(Rows)
    )
  ;
};
