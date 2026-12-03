import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as vmenu from  "../libdm/vmenu.js";
import * as model from  "../data/model.js";
import * as rankE from  "../data/rankE.js";
import * as ranks from  "../data/ranks.js";
import * as barWg from  "../wgs/barWg.js";
import * as fns from  "../fns.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
   const {Models, bestModel} = await  client.send({
    prg: cts.appName,
    source: "RanksPg",
    rq: "models"
  });

   const Url =sys.$checkNull( ui.url());
  const mdOp =sys.$checkNull( arr.size(Url) > 1
    ? arr.find(Models,function( md)  {sys.$params(arguments.length, 1);  return sys.$eq(md[model.id] , Url[1]);})
    : [])
  ;
   const md =sys.$checkNull( !sys.asBool(mdOp) ? bestModel : mdOp[0]);

    const {rks} = await  client.send({
    prg: cts.appName,
    source: "RanksPg",
    rq: "ranks",
    mdId: md[model.id]
  });

  const showV = [[]];
  const dailyRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(true)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;
  const weeklyRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(false)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;
  const monthlyRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(false)
    .on("change", function(e)  {sys.$params(arguments.length, 1); showV[0]();}))
  ;

  

  
   function changeModel(mdId)  {sys.$params(arguments.length, 1); window.location.assign("?ranks&" + mdId);};

  

  
   function mkOpt(wg, html)  {sys.$params(arguments.length, 2);  return Q("td")
    .add(Q("table")
      .add(Q("tr")
        .add(Q("td")
          .add(wg))
        .add(Q("td")
          .html(html))))
  ;};

  
   function mkTh(html)  {sys.$params(arguments.length, 1);  return Q("td")
    .klass("rhead")
    .add(Q("div")
      .klass("frame")
      .html(html))
  ;};

  
   function mkRow(bar, pos,  e)  {sys.$params(arguments.length, 3);
    const parTds = [
      Q("td")
        .klass("rframe")
        .text((model.paramToStr(md,0, e[rankE.Params][0])))
    ];
    if (arr.size(e[rankE.Params]) > 1)
      arr.push(parTds,Q("td")
        .klass("rframe")
        .text(model.paramToStr(md,1, e[rankE.Params][1]))
      );

     return Q("tr")
      .add(Q("td")
        .add(Q("a")
          .att("href", "?card&" + md[model.id] + "&" + js.w(e[rankE.Params]))
          .add(ui.img("see"))))
      .adds(parTds)
      .add(Q("td").klass("chead"))
      .add(Q("td").klass("rframe").text(pos))
      .add(Q("td").klass("rframe").text(math.toIso(arr.peek(e[rankE.History]), 4)))
      .add(Q("td").klass("rframe").text(
          math.toIso(arr.peek(e[rankE.History]) * cts.initialCapitalV[0], 0))
        )
      .add(Q("td").klass("chead"))
      .add(Q("td").
        add(barWg.mkWg(bar)))
    ;
  };

  
  showV[0] = function()  {sys.$params(arguments.length, 0);
    const menuWg =sys.$checkNull( Q("table")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td")
          .klass("frame")
          .add(Q("table")
            .add(Q("tr")
              .add(mkOpt(dailyRd, II("Daily")))
              .add(mkOpt(weeklyRd, II("Weekly")))
              .add(mkOpt(monthlyRd, II("Monthly")))
            )))))
    ;

    const Ops = [
      vmenu.title(II("Models")),
      vmenu.separator()
    ];
    for (const  md  of sys.$forObject( Models))
      arr.push(Ops,vmenu.option(md[model.id], md[model.id], function()  {sys.$params(arguments.length, 0); changeModel(md[model.id]);}));
    const vmenuWg =sys.$checkNull( vmenu.mk(Ops, md[model.id]));

     const RowData =sys.$checkNull( dailyRd.isChecked()
      ? rks[ranks.Daily]
      : weeklyRd.isChecked()
        ? rks[ranks.Weekly]
        : rks[ranks.Monthly])
    ;

    const historicSize =sys.$checkNull( arr.size(RowData[0][rankE.History]));
    const Maxs =sys.$checkNull( arr.mk(historicSize, 0));
    const Mins =sys.$checkNull( arr.mk(historicSize, 1000000));
    for (const  e  of sys.$forObject( RowData)) for (const [i, pon]  of sys.$forObject2( e[rankE.History])) {
      if (Maxs[i] < pon) Maxs[i] = pon;
      if (Mins[i] > pon) Mins[i] = pon;
    }

    const Bars = []; 
    for (const  e  of sys.$forObject( RowData)) {
      const Ratios =sys.$checkNull( arr.mk(historicSize, 0));
      for (const [i, pon]  of sys.$forObject2( e[rankE.History])) {
        const mx =sys.$checkNull( Maxs[i]);
        const mn =sys.$checkNull( Mins[i]);
        Ratios[i] =sys.$checkNull( sys.$eq(mx , mn) ? 1 : (pon - mn) / (mx - mn));
      }
      arr.push(Bars,barWg.mk(300, 2, Ratios, "#c0c080", "#ffffff"));
    }

    const headTds = [
      Q("td").klass("chead"),
      mkTh(II("N.")),
      mkTh("Ratio"),
      mkTh("€"),
      Q("td").klass("chead"),
      Q("td")
    ];
    if (arr.size(md[model.ParamNames]) > 1)
      arr.unshift(headTds,Q("td").klass("chead").text(md[model.ParamNames][1]));
    arr.unshift(headTds,Q("td").klass("chead").text(md[model.ParamNames][0]));
    arr.unshift(headTds,Q("td"));

    const Rows = [];
    for (const [i, e]  of sys.$forObject2( RowData))
      arr.push(Rows,mkRow(Bars[i], i + 1, e));

    wg
      .removeAll()
      .add(Q("table")
        .klass("main")
        .add(Q("tr")
          .add(Q("td")
            .style("vertical-align:top; width:5px")
            .add(vmenuWg))
          .add(Q("td")
            .style("vertical-align:top")
            .add(menuWg)
            .add(Q("hr"))
            .add(Q("div")
              .klass("head")
              .text(md[model.name]))
            .add(Q("div").klass("separator"))
            .add(Q("div").klass("separator"))
            .add(Q("table")
              .att("align", "center")
              .klass("flat")
              .add(Q("tr")
                .adds(headTds))
              .adds(Rows)
            ))))
    ;

    for (const  b  of sys.$forObject( Bars)) barWg.animation(b);
  };

  showV[0]();
};
