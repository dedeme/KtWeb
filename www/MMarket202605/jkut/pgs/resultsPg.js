import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as vmenu from  "../libdm/vmenu.js";
import * as modalBox from  "../libdm/modalBox.js";
import * as evE from  "../data/evE.js";
import * as upRs from  "../data/upRs.js";
import * as rsEntry from  "../data/rsEntry.js";
import * as global from  "../global.js";
import * as fns from  "../fns.js";
import * as cts from  "../cts.js";
import * as model from  "../data/model.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);



export const [oInv, oPAvg, oPLast, oSales, oVAvg, oVLast] =[0, 1, 2, 3, 4, 5];



export const [cpReal, cpRef, cpAcc, cpProf, cpRfProf] =[0, 1, 2, 3, 4];

 const waitBox =sys.$checkNull( modalBox.mk(
  Q("div")
    .add(ui.img("wait2.gif").klass("frame").style("background:#d0d1da"))
  , false
));




export  function mk(wg)  {sys.$params(arguments.length, 1);
   const Url =sys.$checkNull( ui.url());
  const md =sys.$checkNull( arr.size(Url) > 1 && fns.existsModel(Url[1])
      ? fns.getModel(Url[1])
      : fns.getModel(cts.mainModel))
  ;
  mk2(wg, [md], oPAvg, cpReal, false, false);
};

 async  function mk2(wg, mdOp, order, comparisonValue, isPercent, isYearly)  {sys.$params(arguments.length, 6);
  const initCp =sys.$checkNull( global.initialCapitalV[0]);
   function setToYear( r)  {sys.$params(arguments.length, 1);
    const mul = 260 / global.historicQuotesV[0];
     function toYear(n)  {sys.$params(arguments.length, 1);  return 1 + (n - 1) * mul;};
    r[upRs.sales] *= mul;
    r[upRs.real] =sys.$checkNull( toYear(r[upRs.real]));
    r[upRs.acc] =sys.$checkNull( toYear(r[upRs.acc]));
    r[upRs.ref] =sys.$checkNull( toYear(r[upRs.ref]));
    r[upRs.prof] =sys.$checkNull( toYear(r[upRs.prof]));
    r[upRs.rfProf] =sys.$checkNull( toYear(r[upRs.rfProf]));
    r[upRs.pon] =sys.$checkNull( toYear(r[upRs.pon]));
  };

  const mdId =sys.$checkNull( !sys.asBool(mdOp) ? "all" : mdOp[0][model.id]);

  const TbData = []; 
  const Models =sys.$checkNull( !sys.asBool(mdOp) ? global.Models : [mdOp[0]]);
  for (const  md  of sys.$forObject( Models)) {
    
      const {MdEvals} = await  client.send({
      prg: cts.appName,
      source: "ResultsPg",
      rq: "idata",
      mdId: md[model.id]
    });
    for ( const [i, e]  of sys.$forObject2( MdEvals)) {
       const a =sys.$checkNull( e[evE.avg]);
       const l =sys.$checkNull( e[evE.last]);
      if (isYearly) {
        setToYear(a);
        setToYear(l);
      }
      arr.push(TbData,rsEntry.mk(
        md[model.id], i,  -1, a[upRs.pon],  -1, l[upRs.pon], a[upRs.sales], 
        -1,(   
          sys.$eq(comparisonValue,cpReal)? isPercent ? a[upRs.real] : a[upRs.real] * initCp:
          sys.$eq(comparisonValue,cpRef)? isPercent ? a[upRs.ref] : a[upRs.ref] * initCp:
          sys.$eq(comparisonValue,cpAcc)? isPercent ? a[upRs.acc] : a[upRs.acc] * initCp:
          sys.$eq(comparisonValue,cpProf)? a[upRs.prof]:
           a[upRs.rfProf]
        ), 
        -1,(   
          sys.$eq(comparisonValue,cpReal)? isPercent ? l[upRs.real] : l[upRs.real] * initCp:
          sys.$eq(comparisonValue,cpRef)? isPercent ? l[upRs.ref]: l[upRs.ref] * initCp:
          sys.$eq(comparisonValue,cpAcc)? isPercent ? l[upRs.acc]: l[upRs.acc] * initCp:
          sys.$eq(comparisonValue,cpProf)? l[upRs.prof]:
           l[upRs.rfProf]
        )
      ));
    }
  }

  arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
     return e1[rsEntry.pointsAvVal] > e2[rsEntry.pointsAvVal];}
  );
  for ( const [i, e]  of sys.$forObject2( TbData)) e[rsEntry.pointsAvPs] = i + 1;

  arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
     return e1[rsEntry.pointsLastVal] > e2[rsEntry.pointsLastVal];}
  );
  for ( const [i, e]  of sys.$forObject2( TbData)) e[rsEntry.pointsLastPs] = i + 1;

  arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
     return e1[rsEntry.valsAvVal] > e2[rsEntry.valsAvVal];}
  );
  for ( const [i, e]  of sys.$forObject2( TbData)) e[rsEntry.valsAvPs] = i + 1;

  arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
     return e1[rsEntry.valsLastVal] > e2[rsEntry.valsLastVal];}
  );
  for ( const [i, e]  of sys.$forObject2( TbData)) e[rsEntry.valsLastPs] = i + 1;

  switch (order) {
    case oPAvg:{ arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
         return e1[rsEntry.pointsAvPs] < e2[rsEntry.pointsAvPs];}
      );break;}
     case oPLast:{ arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
         return e1[rsEntry.pointsLastPs] < e2[rsEntry.pointsLastPs];}
      );break;}
    case oSales:{ arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
         return e1[rsEntry.sales] < e2[rsEntry.sales];}
      );break;}
    case oVAvg:{ arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
         return e1[rsEntry.valsAvPs] < e2[rsEntry.valsAvPs];}
      );break;}
    case oVLast:{ arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
         return e1[rsEntry.valsLastPs] < e2[rsEntry.valsLastPs];}
      );break;}
    default:{ arr.sort(TbData,function( e1,  e2)  {sys.$params(arguments.length, 2);
         return sys.$eq(e1[rsEntry.mdId] , e2[rsEntry.mdId])
          ? e1[rsEntry.paramsIx] < e2[rsEntry.paramsIx]
          : e1[rsEntry.mdId] < e2[rsEntry.mdId]
        ;}
      );}
  }

  const realRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(sys.$eq(comparisonValue , cpReal))
    .on("click", function(e)  {sys.$params(arguments.length, 1); mk3(wg, mdOp, order, cpReal, isPercent, isYearly);}))
  ;
  const refRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(sys.$eq(comparisonValue , cpRef))
    .on("click", function(e)  {sys.$params(arguments.length, 1); mk3(wg, mdOp, order, cpRef, isPercent, isYearly);}))
  ;
  const accRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(sys.$eq(comparisonValue , cpAcc))
    .on("click", function(e)  {sys.$params(arguments.length, 1); mk3(wg, mdOp, order, cpAcc, isPercent, isYearly);}))
  ;
  const profRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(sys.$eq(comparisonValue , cpProf))
    .on("click", function(e)  {sys.$params(arguments.length, 1); mk3(wg, mdOp, order, cpProf, isPercent, isYearly);}))
  ;
  const rfProfRd =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "source")
    .checked(sys.$eq(comparisonValue , cpRfProf))
    .on("click", function(e)  {sys.$params(arguments.length, 1); mk3(wg, mdOp, order, cpRfProf, isPercent, isYearly);}))
  ;
  const percentChk =sys.$checkNull( Q("input")
    .att("type", "checkbox")
    .checked(isPercent))
  ;
  percentChk.on(
    "click",
    function(e)  {sys.$params(arguments.length, 1); mk3(wg, mdOp, order, comparisonValue, percentChk.isChecked(), isYearly);}
  );
  const yearChk =sys.$checkNull( Q("input")
    .att("type", "checkbox")
    .checked(isYearly))
  ;
  yearChk.on(
    "click",
    function(e)  {sys.$params(arguments.length, 1); mk3(wg, mdOp, order, comparisonValue, isPercent, yearChk.isChecked());}
  );

  

  
   async  function changeModel(mdId)  {sys.$params(arguments.length, 1);
    if (sys.$eq(mdId , "all")) {
      modalBox.show(waitBox,true);
      await mk2(wg, [], order, comparisonValue, isPercent, isYearly);
      modalBox.show(waitBox,false);
    } else {
      window.location.assign("?results&" + mdId);
    }}
  ;

  
   function changeOrder(o)  {sys.$params(arguments.length, 1); mk3(wg, mdOp, o, comparisonValue, isPercent, isYearly);};

  
  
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
    .add(sys.$eq(id ,  -1)
      ? Q("div")
          .html(html)
      : sys.$eq(id , order)
        ? Q("div")
            .klass("frame")
            .html(html)
        : ui.link(function(e)  {sys.$params(arguments.length, 1); changeOrder(id);})
            .klass("link")
            .html(html))
  ;};

  const Ops = [
    vmenu.title(II("Models")),
    vmenu.separator(),
    vmenu.option("all", II("Alls"), function()  {sys.$params(arguments.length, 0); changeModel("all");}),
    vmenu.separator()
  ];
  for (const  md  of sys.$forObject( global.Models))
    arr.push(Ops,vmenu.option(md[model.id], md[model.id], function()  {sys.$params(arguments.length, 0); changeModel(md[model.id]);}));
  const vmenuWg =sys.$checkNull( vmenu.mk(Ops, mdId));

  const menuWg =sys.$checkNull( Q("table")
    .att("align", "center")
    .add(Q("tr")
      .add(Q("td")
        .klass("frame")
        .add(Q("table")
          .add(Q("tr")
            .add(mkOpt(realRd, II("Real")))
            .add(mkOpt(refRd, II("Ref.")))
            .add(mkOpt(accRd, II("Acc.")))
            .add(mkOpt(profRd, II("Prf.")))
            .add(mkOpt(rfProfRd, II("RfPrf.")))
          )))
        .add(mkOpt(percentChk, "%")
          .klass("frame"))
        .add(mkOpt(yearChk, II("Year"))
          .klass("frame"))))
  ;

  const mdTable =sys.$checkNull( !sys.asBool(mdOp)
    ? [ Q("div").klass("separator")]
    : function()  {sys.$params(arguments.length, 0);
         const md =sys.$checkNull( mdOp[0]);
        
          return [ Q("div").klass("separator"),
            Q("table")
              .att("align", "center")
              .klass("flat")
              .add(Q("tr")
                .add(Q("td"))
                .adds(arr.map(md[model.ParamNames], function(n)  {sys.$params(arguments.length, 1);  return Q("td")
                    .klass("rhead")
                    .text(n)
                  ;})))
              .add(Q("tr")
                .add(Q("td")
                  .klass("rhead")
                  .text(II("Base") + ":"))
                .adds(iter.map(
                  iter.$range(0,arr.size(md[model.ParamNames])),
                  function(i)  {sys.$params(arguments.length, 1);  return Q("td")
                    .klass("rframe")
                    .text(fns.pfmt1(md[model.ParamTypes][i], global.ParamBases[md[model.id]][i]))
                  ;})))
              .add(Q("tr")
                .add(Q("td")
                  .klass("rhead")
                  .text(II("Base Increment") + ":"))
                .adds(iter.map(
                  iter.$range(0,arr.size(md[model.ParamNames])),
                  function(i)  {sys.$params(arguments.length, 1);  return Q("td")
                    .klass("rframe")
                    .text(fns.pfmt1(md[model.ParamTypes][i], global.ParamBaseIncs[md[model.id]][i]))
                  ;}))),
            Q("div").klass("separator")
          ]
        ;
    }())
  ;

  const headUpTds = [
    Q("td"),
    Q("td").klass("chead"),
    mkTh( -1, II("Average")).klass("chead").att("colspan", 2),
    Q("td").klass("chead"),
    mkTh( -1, II("Last")).klass("chead").att("colspan", 2),
    Q("td").klass("chead"),
    Q("td"),
    Q("td").klass("chead"),
    mkTh( -1, II("Average")).klass("chead").att("colspan", 2),
    Q("td").klass("chead"),
    mkTh( -1, II("Last")).klass("chead").att("colspan", 2)
  ];
  const headDownTds = [
    mkTh(oInv, II("Investor")).klass("lhead").style("width:80px"),
    Q("td").klass("chead"),
    mkTh(oPAvg, II("N.")).style("width:20px"),
    mkTh( -1, II("Points")).style("width:60px"),
    Q("td").klass("chead"),
    mkTh(oPLast, II("N.")).style("width:20px"),
    mkTh( -1, II("Points")).style("width:60px"),
    Q("td").klass("chead"),
    mkTh(oSales, II("Sales")).style("width:40px"),
    Q("td").klass("chead"),
    mkTh(oVAvg, II("N.")).style("width:20px"),
    mkTh( -1, II("Value")).style("width:80px"),
    Q("td").klass("chead"),
    mkTh(oVLast, II("N.")).style("width:20px"),
    mkTh( -1, II("Value")).style("width:80px")
  ];

  const valDec =sys.$checkNull( isPercent || sys.$eq(comparisonValue , cpProf) || sys.$eq(comparisonValue , cpRfProf)
    ? 4
    : 0)
  ;

  const Rows =sys.$checkNull( arr.map(TbData,function( e)  {sys.$params(arguments.length, 1);  return Q("tr")
    .add(Q("td")
      .klass("lframe")
      .add(Q("a")
        .att("href", "?charts&" + e[rsEntry.mdId] + "&" + e[rsEntry.paramsIx])
        .klass("link")
        .style("white-space: nowrap;")
        .text(e[rsEntry.mdId] + fns.pfmt(e[rsEntry.mdId], e[rsEntry.paramsIx]))))
    .add(Q("td").klass("chead"))
    .add(Q("td")
      .klass("rframe")
      .text("" + e[rsEntry.pointsAvPs]))
    .add(Q("td")
      .klass("rframe")
      .text("" + fns.nfmt(e[rsEntry.pointsAvVal], 4)))
    .add(Q("td").klass("chead"))
    .add(Q("td")
      .klass("rframe")
      .text("" + e[rsEntry.pointsLastPs]))
    .add(Q("td")
      .klass("rframe")
      .text("" + fns.nfmt(e[rsEntry.pointsLastVal], 4)))
    .add(Q("td").klass("chead"))
    .add(Q("td")
      .klass("rframe")
      .text("" + fns.nfmt(e[rsEntry.sales], 0)))
    .add(Q("td").klass("chead"))
    .add(Q("td")
      .klass("rframe")
      .text("" + e[rsEntry.valsAvPs]))
    .add(Q("td")
      .klass("rframe")
      .text("" + fns.nfmt(e[rsEntry.valsAvVal], valDec)))
    .add(Q("td").klass("chead"))
    .add(Q("td")
      .klass("rframe")
      .text("" + e[rsEntry.valsLastPs]))
    .add(Q("td")
      .klass("rframe")
      .text("" + fns.nfmt(e[rsEntry.valsLastVal], valDec)))
  ;}));
  wg
    .removeAll()
    .add(modalBox.mkWg(waitBox))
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
            .text(!sys.asBool(mdOp) ? II("Alls") : mdOp[0][model.name]))
          .adds(mdTable)
          .add(Q("table")
            .att("align", "center")
            .klass("flat")
            .add(Q("tr")
              .adds(headUpTds))
            .add(Q("tr")
              .adds(headDownTds))
            .adds(Rows)
    ))))
  ;
};

 async  function mk3(wg, mdOp, order, comparisonValue, isPercent, isYearly)  {sys.$params(arguments.length, 6);
  if (!sys.asBool(mdOp)) {
    modalBox.show(waitBox,true);
    await mk2(wg, [], order, comparisonValue, isPercent, isYearly);
    modalBox.show(waitBox,false);
  } else {
    await mk2(wg, mdOp, order, comparisonValue, isPercent, isYearly);
  }
};
