import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as vmenu from  "../libdm/vmenu.js";
import * as model from  "../data/model.js";
import * as evE from  "../data/evE.js";
import * as upRs from  "../data/upRs.js";
import * as rankE from  "../data/rankE.js";
import * as ranks from  "../data/ranks.js";
import * as barWg from  "../wgs/barWg.js";
import * as fns from  "../fns.js";
import * as global from  "../global.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);



export const [oAverage, oLast] =[0, 1];




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
   const Url =sys.$checkNull( ui.url());
  const mdV = [
    arr.size(Url) > 1 && fns.existsModel(Url[1])
      ? fns.getModel(Url[1])
      : fns.getModel(cts.mainModel)
  ];
   const md =sys.$checkNull( mdV[0]);

  
    const {rks} = await  client.send({
    prg: cts.appName,
    source: "RanksPg",
    rq: "idata",
    mdId: md[model.id]
  });

  const orderV = [oAverage];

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

  
   function changeOrder(order)  {sys.$params(arguments.length, 1);
    orderV[0] = order;
    showV[0]();
  };

  

  
   function mkOpt(wg, html)  {sys.$params(arguments.length, 2);  return Q("td")
    .add(Q("table")
      .add(Q("tr")
        .add(Q("td")
          .add(wg))
        .add(Q("td")
          .html(html))))
  ;};

  
   function mkTh(id, html)  {sys.$params(arguments.length, 2);  return Q("td")
    .klass("rhead")
    .add(sys.$eq(orderV[0] , id)
      ? Q("div")
          .klass("frame")
          .html(html)
      : ui.link(function(e)  {sys.$params(arguments.length, 1); changeOrder(id);})
          .klass("link")
          .html(html))
  ;};

  
   function mkRow(bar,  e)  {sys.$params(arguments.length, 2);
     const md =sys.$checkNull( mdV[0]);

    const parTds = [
      Q("td")
        .klass("rframe")
        .text(fns.pfmt1(md[model.ParamTypes][0], fns.ixToParams(md, e[rankE.pIx])[0]))
    ];
    if (arr.size(md[model.ParamTypes]) > 1)
      arr.push(parTds,Q("td")
        .klass("rframe")
        .text(fns.pfmt1(md[model.ParamTypes][1], fns.ixToParams(md, e[rankE.pIx])[1]))
      );

     return Q("tr")
      .add(Q("td")
        .add(Q("a")
          .att("href", "?charts&" + md[model.id] + "&" + e[rankE.pIx])
          .add(ui.img("see"))))
      .adds(parTds)
      .add(Q("td").klass("chead"))
      .add(Q("td").klass("rframe").text(e[rankE.pAvg] + 1))
      .add(Q("td").klass("rframe").text(fns.nfmt(e[rankE.avg] * 1000, 0)))
      .add(Q("td").klass("chead"))
      .add(Q("td").klass("rframe").text(e[rankE.pLast] + 1))
      .add(Q("td").klass("rframe").text(fns.nfmt(e[rankE.last] * 1000, 0)))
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

     const md =sys.$checkNull( mdV[0]);

    const Ops = [
      vmenu.title(II("Models")),
      vmenu.separator()
    ];
    for (const  md  of sys.$forObject( global.Models))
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

    arr.sort(RowData,function( e1,  e2)  {sys.$params(arguments.length, 2); return (  
      sys.$eq(orderV[0],oAverage)? e1[rankE.pAvg] < e2[rankE.pAvg]:
       e1[rankE.pLast] < e2[rankE.pLast]
    );});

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

    const headTds0 = [
      Q("td").att("colspan", arr.size(md[model.ParamNames]) + 1),
      Q("td").klass("chead"),
      Q("td").att("colspan", 2).klass("chead").text(II("Average")),
      Q("td").klass("chead"),
      Q("td").att("colspan", 2).klass("chead").text(II("Last")),
      Q("td").klass("chead"),
      Q("td")
    ];

    const headTds = [
      Q("td").klass("chead"),
      mkTh(oAverage, II("N.")),
      Q("td").klass("chead").text(II("Points")),
      Q("td").klass("chead"),
      mkTh(oLast, II("N.")),
      Q("td").klass("chead").text(II("Points")),
      Q("td").klass("chead"),
      Q("td")
    ];
    if (arr.size(md[model.ParamNames]) > 1)
      arr.unshift(headTds,Q("td").klass("chead").text(md[model.ParamNames][1]));
    arr.unshift(headTds,Q("td").klass("chead").text(md[model.ParamNames][0]));
    arr.unshift(headTds,Q("td"));

    const Rows = [];
    for (const [i, e]  of sys.$forObject2( RowData))
      arr.push(Rows,mkRow(Bars[i], e));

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
                .adds(headTds0))
              .add(Q("tr")
                .adds(headTds))
              .adds(Rows)
            ))))
    ;

    for (const  b  of sys.$forObject( Bars)) barWg.animation(b);
  };

  showV[0]();
};
