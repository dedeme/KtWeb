import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as vmenu from  "../libdm/vmenu.js";
import * as model from  "../data/model.js";
import * as fns from  "../fns.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
   const {Models, bestModel} = await  client.send({
    prg: cts.appName,
    source: "MapsPg",
    rq: "models"
  });

   const Url =sys.$checkNull( ui.url());
  const mdOp =sys.$checkNull( arr.size(Url) > 1
    ? arr.find(Models,function( md)  {sys.$params(arguments.length, 1);  return sys.$eq(md[model.id] , Url[1]);})
    : [])
  ;
   const md =sys.$checkNull( !sys.asBool(mdOp) ? bestModel : mdOp[0]);

  const showV = [[]];

  

  
   function changeModel(mdId)  {sys.$params(arguments.length, 1); window.location.assign("?maps&" + mdId);};

  

  
   function mkMapTd()  {sys.$params(arguments.length, 0);  return Q("td")
    .style("width:100px;height:100px")
    .add(ui.img("wait.gif"))
  ;};

  
   function mkMapTb( Tds)  {sys.$params(arguments.length, 1);  return Q("table")
    .add(Q("tr")
      .adds(sys.$slice(Tds,null,arr.size(Tds)/2)))
    .add(Q("tr")
      .adds(sys.$slice(Tds,arr.size(Tds)/2,null)))
  ;};

  
   function mkfMap(period)  {sys.$params(arguments.length, 1);
     return async  function(i, td)  {sys.$params(arguments.length, 2);
      
      const {date,  Vals} = await  client.send({
        prg: cts.appName,
        source: "MapsPg",
        rq: "values",
        mdId: md[model.id],
        period:period,
        i:i
      });

      const steps =sys.$checkNull( cts.evalStepsV[0]);
      const max =sys.$checkNull( arr.reduce(Vals,Vals[0][1], function(r, V)  {sys.$params(arguments.length, 2);  return V[1] > r ? V[1] : r;}));
      const min =sys.$checkNull( arr.reduce(Vals,max, function(r, V)  {sys.$params(arguments.length, 2);  return V[1] < r && V[1] >  -1.0 ? V[1] : r;}));
      const df = max - min;

      
       function color(value)  {sys.$params(arguments.length, 1);
        if (value < 0)  return "rgb(190,190,190)";
        const red =sys.$checkNull( math.toInt((max - value) * 256 / df ));
        const blue =sys.$checkNull( math.toInt((value - min) * 256 / df ));
         return "rgb(" + red + ",80," + blue + ")";
      };

      const Trs = [];
      if (sys.$eq(arr.size(Vals) , steps)) {
        for (const V  of sys.$forObject( Vals))
          arr.push(Trs,Q("tr")
            .add(Q("td")
              .att(
                  "title",
                  model.paramsToStr(md,V[0]) + "\n" +
                    math.toIso(V[1] * cts.initialCapitalV[0], 0)
                )
              .style(
                  "padding:0px;" +
                  "background:" + color(V[1]) +
                  ";width:100px;height:5px;" +
                  "cursor:pointer"
                )
              .on("click", function(ev)  {sys.$params(arguments.length, 1);
                  window.location.assign("?card&" + md[model.id] + "&" + js.w(V[0]));}
                ))
          );
      } else {
        for (let r = 0;r < steps; ++r) {
          const Tds = [];
          for (let c = 0;c < steps; ++c) {
            const V =sys.$checkNull( Vals[r * steps + c]);
            arr.push(Tds,Q("td")
              .att(
                  "title",
                  model.paramsToStr(md,V[0]) + "\n" +
                    math.toIso(V[1] * cts.initialCapitalV[0], 0)
                )
              .style(
                  "padding:0px;" +
                  "background:" + color(V[1]) +
                  ";width:5px;height:5px;" +
                  "cursor:pointer"
                )
              .on("click", function(ev)  {sys.$params(arguments.length, 1);
                  window.location.assign("?card&" + md[model.id] + "&" + js.w(V[0]));}
                )
            );
          }
          arr.push(Trs,Q("tr")
            .adds(Tds)
          );
        }
      }

      td
        .removeAll()
        .style("width:100px;height:100px")
        .add(Q("div")
          .style("text-align:center")
          .text(time.toIso(time.fromStr(date)[0])))
        .add(Q("table")
          .klass("flat border")
          .adds(Trs))
      ;
    }
  ;};

  
  showV[0] = function()  {sys.$params(arguments.length, 0);
    const datesInPeriod =sys.$checkNull( cts.datesInPeriodV[0]);
    const Tds = [];
    for (const p  of sys.$forObject( cts.Periods)) {
      const Itds = [];
      for (let i = 0;i < datesInPeriod; ++i)
        arr.push(Itds,mkMapTd());
      arr.push(Tds,Itds);
    }

    const Ops = [
      vmenu.title(II("Models")),
      vmenu.separator()
    ];
    for (const  md  of sys.$forObject( Models))
      arr.push(Ops,vmenu.option(md[model.id], md[model.id], function()  {sys.$params(arguments.length, 0); changeModel(md[model.id]);}));
    const vmenuWg =sys.$checkNull( vmenu.mk(Ops, md[model.id]));

    wg
      .removeAll()
      .add(Q("table")
        .klass("main")
        .add(Q("tr")
          .add(Q("td")
            .style("vertical-align:top; width:5px")
            .add(vmenuWg))
          .add(Q("td")
            .add(Q("div")
              .klass("head")
              .text(md[model.name]))
            .add(Q("div").klass("separator"))
            .add(ui.hrule(II("Daily"), 50))
            .add(mkMapTb(Tds[0]))
            .add(ui.hrule(II("Weekly"), 50))
            .add(mkMapTb(Tds[1]))
            .add(ui.hrule(II("Monthly"), 50))
            .add(mkMapTb(Tds[2]))
        )))
    ;

     function mkPeriodMaps(i)  {sys.$params(arguments.length, 1);
      const lastIx = arr.size(cts.Periods) - 1;
      const period =sys.$checkNull( cts.Periods[i]);
      arr.eachSync(
        Tds[i],
        mkfMap(period),
        function() {sys.$params(arguments.length, 0); if (i < lastIx) mkPeriodMaps(i + 1);}
      );
    };

    mkPeriodMaps(0);
  };

  showV[0]();
};
