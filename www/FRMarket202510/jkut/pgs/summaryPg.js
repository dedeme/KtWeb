import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as model from  "../data/model.js";
import * as irs from  "../data/irs.js";
import * as cts from  "../cts.js";
import * as fns from  "../fns.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
  
   const {Models,  Results} = await  client.send({
    prg: cts.appName,
    source: "SummaryPg",
    rq: "idata"
  });
   const Rs =sys.$checkNull( dic.toArr(Results));

  

  
   function goModel(md)  {sys.$params(arguments.length, 1); window.location.assign("?results&" + md);};

  
   async  function goInv(md, Pars)  {sys.$params(arguments.length, 2);
    window.location.assign("?card&" + md + "&" + js.w(Pars));};

  

  
   function mkTh(html)  {sys.$params(arguments.length, 1);  return Q("td")
    .klass("rhead")
    .add(Q("div")
      .klass("frame")
      .html(html))
  ;};

  arr.sort(Rs,function(E1, E2)  {sys.$params(arguments.length, 2);
     const rs1 =sys.$checkNull( E1[1]);
     const rs2 =sys.$checkNull( E2[1]);
     return rs1[irs.assets] > rs2[irs.assets];
  });

  const Rows =sys.$checkNull( arr.map(Rs,function(E)  {sys.$params(arguments.length, 1);
    const mdId =sys.$checkNull( E[0]);
     const md =sys.$checkNull( arr.find(Models,function( m)  {sys.$params(arguments.length, 1);  return sys.$eq(m[model.id] , mdId);})[0]);

     const rs =sys.$checkNull( E[1]);
     return Q("tr")
      .add(Q("td")
        .klass("lframe")
        .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); goModel(mdId);})
          .klass("link")
          .att("title", md[model.name])
          .text(E[0])))
      .add(Q("td")
        .klass("lframe")
        .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); goInv(mdId, rs[irs.Params]);})
          .klass("link")
          .att("title", "[" + arr.join(md[model.ParamNames], ", ") + "]")
          .text(model.paramsToStr(md,rs[irs.Params]))))
      .add(Q("td")
        .klass("rframe")
        .text(math.toIso(rs[irs.assets], 4)))
      .add(Q("td")
        .klass("rframe")
        .text(math.toIso(rs[irs.assets] * cts.initialCapitalV[0], 0)))
      .add(Q("td")
        .klass("rframe")
        .text(math.toIso(rs[irs.sales], 0)))
    ;
  }));

  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .text(II("Best Investors")))
    .add(Q("div")
      .klass("separator"))
    .add(Q("table")
      .att("align", "center")
      .klass("flat")
      .add(Q("tr")
        .add(Q("td"))
        .add(mkTh(II("Inv.")))
        .add(mkTh("Ratio"))
        .add(mkTh("€"))
        .add(mkTh(II("Sales"))))
      .adds(Rows))
  ;
};
