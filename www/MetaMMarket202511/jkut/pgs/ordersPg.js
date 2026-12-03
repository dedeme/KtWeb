import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as upd from  "../data/upd.js";
import * as morder from  "../data/morder.js";
import * as pfEntry from  "../data/pfEntry.js";
import * as rebuy from  "../data/rebuy.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);


 function invTd(inv)  {sys.$params(arguments.length, 1);
   return Q("td")
    .klass("borderWhite")
    .text("" + inv)
  ;};


 function ciaTd(nick)  {sys.$params(arguments.length, 1);
   return Q("td")
    .klass("borderWhite")
    .style("text-align:left")
    .text(nick)
  ;};





export  function mk(wg, date,  up)  {sys.$params(arguments.length, 3);
   const Rebuys =sys.$checkNull( up[upd.Rebuys]);
  arr.sort(Rebuys,function( r1,  r2)  {sys.$params(arguments.length, 2);  return r1[rebuy.co] < r2[rebuy.co];});

  
  
   function mkOrderTrs(type)  {sys.$params(arguments.length, 1);
     const Os =sys.$checkNull( arr.filter(up[upd.Orders], function( o)  {sys.$params(arguments.length, 1);
        if (sys.$neq(o[morder.type] , type))  return false;
        const inPf =sys.$checkNull( arr.any(up[upd.Portfolio], function( e)  {sys.$params(arguments.length, 1);  return sys.$eq(e[pfEntry.co] , o[morder.co]);}));
         return (sys.$eq(o[morder.type] , morder.buy) && !sys.asBool(inPf)) || (sys.$eq(o[morder.type] , morder.sell) && inPf);
      }));
     return !sys.asBool(Os)
      ? [ Q("tr")
          .add(Q("td")
            .klass("borderWhite")
            .html(II("Without operations")))
        ]
      : arr.map(Os,
          function( o)  {sys.$params(arguments.length, 1);  return Q("tr")
            .add(ciaTd(o[morder.co]).setStyle(
                "text-decoration",
                arr.any(Rebuys,function(Tp)  {sys.$params(arguments.length, 1);  return sys.$eq(Tp[0] , o[morder.co]);}) ||
                arr.size(up[upd.Portfolio]) >= cts.maxCos
                  ? "line-through"
                  : ""
              ))
        ;})
    ;
  };

  const RebuyTrs =sys.$checkNull( !sys.asBool(Rebuys)
    ? [ Q("tr")
        .add(Q("td")
          .att("colspan", 2)
          .klass("borderWhite")
          .html(II("Without operations")))
      ]
    : function()  {sys.$params(arguments.length, 0);
      const Trs = [];
      const iV =[0];
      const trV = [Q("tr")];
      while (iV[0] < arr.size(Rebuys)) {
        const Tp =sys.$checkNull( Rebuys[iV[0]]);
        trV[0]
          .add(ciaTd(Tp[0]))
          .add(ciaTd(
            sys.$eq(i18n.getLang() , "es")
              ? time.toIso(time.fromStr(Tp[1])[0])
              : time.toEn(time.fromStr(Tp[1])[0])))
        ;
        if (sys.$neq(iV[0] % 3 , 2))
          trV[0].add(Q("td").klass("separator"));
        iV[0] += 1;
        if (sys.$eq(iV[0] % 3 , 0)) {
          arr.push(Trs,trV[0]);
          trV[0] =sys.$checkNull( Q("tr"));
        }
      }
      if (sys.$neq(iV[0] % 3 , 0)) arr.push(Trs,trV[0]);
       return Trs;
    }())
  ;

  wg
    .removeAll()
    .add(Q("table")
    .klass("frame")
    .att("align", "center")
    .add(Q("tr")
      .add(Q("td")
        .add(Q("div")
          .klass("head")
          .html(II("Rebuys")))
        .add(Q("table")
          .klass("frame2")
          .style("border-collapse : collapse;")
          .add(Q("tr")
            .adds(iter.reduce(
                iter.$range(0,(arr.size(Rebuys) > 2 ? 2 : arr.size(Rebuys) -1)),
                [ Q("td").klass("head").html(II("Co.")),
                  Q("td").klass("head").html(II("Date")),
                  Q("td").klass("separator")
                ],
                function(R, i)  {sys.$params(arguments.length, 2);
                  arr.push(R, Q("td").klass("head").html(II("Co.")));
                  arr.push(R, Q("td").klass("head").html(II("Date")));
                  if (sys.$neq(i % 3 , 1))
                    arr.push(R, Q("td").klass("separator"));
                   return R;
                }
              )))
        .adds(RebuyTrs)))))
    .add(Q("div")
      .klass("head")
      .html("&nbsp;"))
    .add(Q("div")
      .klass("head")
      .html(II("Buys")))
    .add(Q("table")
      .att("align", "center")
      .klass("buys")
      .add(Q("tr")
        .add(Q("td").klass("head").html(II("Co."))))
      .adds(mkOrderTrs(morder.buy)))
    .add(Q("div")
      .klass("head")
      .html(II("Sells")))
    .add(Q("table")
      .att("align", "center")
      .klass("sells")
      .add(Q("tr")
        .add(Q("td").klass("head").html(II("Co."))))
      .adds(mkOrderTrs(morder.sell)))
  ;
};
