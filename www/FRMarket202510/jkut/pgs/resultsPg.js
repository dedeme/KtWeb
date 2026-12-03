import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as vmenu from  "../libdm/vmenu.js";
import * as model from  "../data/model.js";
import * as irs from  "../data/irs.js";
import * as cts from  "../cts.js";
import * as fns from  "../fns.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);


const all = "*all*";




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
  
   const {Models,  Results, bestModel} = await  client.send({
    prg: cts.appName,
    source: "ResultsPg",
    rq: "idata"
  });
   const MdIds =sys.$checkNull( dic.keys(Results));
  arr.sort(MdIds,function(m1, m2)  {sys.$params(arguments.length, 2);  return m1 < m2;});

  const modelV = [bestModel];
   const Url =sys.$checkNull( ui.url());
  if (arr.size(Url) > 1) {
    const md =sys.$checkNull( Url[1]);
    if (arr.any(MdIds,function(m)  {sys.$params(arguments.length, 1);  return sys.$eq(md , m);})) modelV[0] = md;
    else modelV[0] = all;
  }

  

  
   function changeModel(mdId)  {sys.$params(arguments.length, 1);
    window.location.assign("?results&" + mdId);};

  
   function goInv(md, Pars)  {sys.$params(arguments.length, 2);
    window.location.assign("?card&" + md + "&" + js.w(Pars));};

  

  
   function mkTh(html)  {sys.$params(arguments.length, 1);  return Q("td")
    .klass("rhead")
    .add(Q("div")
      .klass("frame")
      .html(html))
  ;};

  const Ops = [
    vmenu.title(II("Models")),
    vmenu.separator(),
    vmenu.option(all, II("All"), function()  {sys.$params(arguments.length, 0); changeModel(all);}),
    vmenu.separator()
  ];
  for (const md  of sys.$forObject( MdIds))
    arr.push(Ops,vmenu.option(md, md, function()  {sys.$params(arguments.length, 0); changeModel(md);}));
  const vmenuWg =sys.$checkNull( vmenu.mk(Ops, modelV[0]));

  const mdId =sys.$checkNull( modelV[0]);
  const mdOp =sys.$checkNull( arr.find(Models,function( md)  {sys.$params(arguments.length, 1);  return sys.$eq(md[model.id] , mdId);}));
  
   const Rs =sys.$checkNull( sys.$eq(mdId , all)
    ? function()  {sys.$params(arguments.length, 0);
         const Sizes =sys.$checkNull( arr.map(MdIds,function(mdId)  {sys.$params(arguments.length, 1);  return arr.size(Results[mdId]);}));
         const Ixs =sys.$checkNull( arr.map(MdIds,function(mdId)  {sys.$params(arguments.length, 1);  return 0;}));

        const R = []; 
        while (true) {
          const mdIxOp = []; 
          const rsOp = []; 
          const ixOp = []; 
          for (const [i, mdId]  of sys.$forObject2( MdIds)) {
            if (Ixs[i] >= Sizes[i]) continue;
            if (!sys.asBool(rsOp)){
              arr.push(mdIxOp,i);
              arr.push(ixOp,Ixs[i]);
              arr.push(rsOp,Results[mdId][ixOp[0]]);
            } else {
               const rs =sys.$checkNull( rsOp[0]);
              const ix =sys.$checkNull( Ixs[i]);
               const newRs =sys.$checkNull( Results[mdId][ix]);
              if (newRs[irs.assets] > rs[irs.assets]) {
                mdIxOp[0] = i;
                ixOp[0] = ix;
                rsOp[0] = newRs;
              }
            }
          }
          if (!sys.asBool(mdIxOp)) break;
          const mdIx =sys.$checkNull( mdIxOp[0]);
          Ixs[mdIx] += 1;
          const mdId =sys.$checkNull( MdIds[mdIx]);
          arr.push(R,[mdId, Results[mdId][ixOp[0]]]);
        }
         return R;
      }()
    : arr.map(Results[mdId], function(rs)  {sys.$params(arguments.length, 1);  return [mdId, rs];}))
  ;

  const Rows = [];
  for (const [i, rs]  of sys.$forObject2( Rs)) {
    const mdId =sys.$checkNull( rs[0]);
     const md =sys.$checkNull( arr.find(Models,function(md)  {sys.$params(arguments.length, 1);  return sys.$eq(md[model.id] , mdId);})[0]);
     const iv =sys.$checkNull( rs[1]);
    arr.push(Rows,Q("tr")
      .add(Q("td").klass("rframe").style("opacity:0.4").text(i + 1))
      .add(Q("td").klass("chead"))
      .add(Q("td").klass("lframe")
        .add(Q("span").klass("link").style("cursor:pointer")
          .text(mdId))
        .add(Q("span").klass("link").style("cursor:pointer")
          .text(model.paramsToStr(md,iv[irs.Params])))
        .att("title", "[" + arr.join(md[model.ParamNames], ", ") + "]")
        .on("click", function(ev)  {sys.$params(arguments.length, 1); goInv(mdId, iv[irs.Params]);}))
      .add(Q("td").klass("chead"))
      .add(Q("td").klass("rframe")
        .text(math.toIso(iv[irs.assets], 4)))
      .add(Q("td").klass("rframe")
        .text(math.toIso(iv[irs.assets] * cts.initialCapitalV[0], 0)))
      .add(Q("td").klass("rframe")
        .text(math.toIso(iv[irs.sales], 0)))
    );
  }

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

          .add(Q("div")
            .klass("head")
            .text(sys.$eq(mdId , all) ? II("All The Investors") : mdOp[0][model.name]))
          .add(Q("div")
            .klass("separator"))
          .add(Q("table")
            .att("align", "center")
            .klass("flat")
            .add(Q("tr")
              .add(Q("td").klass("chead").text(II("N.")))
              .add(Q("td").klass("chead"))
              .add(Q("td").klass("chead").text(II("Investor")))
              .add(Q("td").klass("chead"))
              .add(mkTh("Ratio"))
              .add(mkTh("€"))
              .add(mkTh(II("Sales"))))
            .adds(Rows)))))
  ;
};
