import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as lineChart from  "../libdm/lineChart.js";
import * as withoutOperationsWg from  "../wgs/withoutOperationsWg.js";
import * as profitsWg from  "../wgs/profitsWg.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);


const [byNick, bySales, byCoProfits, byProfitsBySale,
byNickInv, bySalesInv, byCoProfitsInv, byProfitsBySaleInv] =[0, 1, 2, 3, 4, 5, 6, 7];








export  async  function mk(wg, type, nInputs, inv)  {sys.$params(arguments.length, 4);

  
  const {creationDate, profits, profitsPerc,  Cos}
  = await  client.send({
    prg: cts.appName,
    source: "CosPg",
    rq: "idata",
    type:type,
    nInputs:nInputs,
    inv:inv
  });

  if (sys.$eq(dic.size(Cos) , 0)) {
    withoutOperationsWg.mk(wg);
    return;
  }

  const Cos2 = [];
  for (const [i, nick]  of sys.$forObject2( dic.keys(Cos))) {
    const [sales, coProfits] = Cos[nick];
    const isOk = coProfits >= 0;
    const profitsBySale = coProfits / sales;
    arr.push(Cos2,[isOk, nick, sales, coProfits, profitsBySale]);
  }

  const orderV = [byNick];
  const showV = [[]];

  

   function setOrder(o)  {sys.$params(arguments.length, 1);
    if (sys.$eq(o , orderV[0])) orderV[0] += byNickInv;
    else orderV[0] = o;
    showV[0]();
  };

  

  showV[0] = function()  {sys.$params(arguments.length, 0);
    arr.sort(Cos2,function(E1, E2)  {sys.$params(arguments.length, 2);
      const order =sys.$checkNull( orderV[0]);
      const [ix1, ix2, ix3] =(   
        sys.$eq(order,byNick)|| sys.$eq(order,byNickInv)? [1, 1, 1]:
        sys.$eq(order,bySales)|| sys.$eq(order,bySalesInv)? [2, 3, 1]:
        sys.$eq(order,byCoProfits)|| sys.$eq(order,byCoProfitsInv)? [3, 1, 1]:
         [4, 1, 1]
      );
       function fn1(e1, e2)  {sys.$params(arguments.length, 2);  return order < byNickInv ? e1 < e2 : e1 > e2;};
       function fn2(e1, e2)  {sys.$params(arguments.length, 2);  return order < byNickInv ? e1 > e2 : e1 < e2;};
       return sys.$eq(E1[ix1] , E2[ix1])
        ? sys.$eq(E1[ix2] , E2[ix2])
          ? sys.$eq(ix3 , 1) ? fn1(E1[ix3], E2[ix3]) : fn2(E1[ix3], E2[ix3])
          : sys.$eq(ix2 , 1) ? fn1(E1[ix2], E2[ix2]) : fn2(E1[ix2], E2[ix2])
        : sys.$eq(ix1 , 1) ? fn1(E1[ix1], E2[ix1]) : fn2(E1[ix1], E2[ix1])
      ;
    });

    wg
      .removeAll()
      .add(Q("div")
        .klass("head")
        .text(II("Profits")))
      .add(profitsWg.mk(creationDate, profits, profitsPerc))

      .add(Q("div").klass("separator"))

      .add(Q("table")
        .att("align", "center")
        .klass("border flat")
        .add(Q("tr")
          .add(Q("td")
            .klass("lhead")
            .add(ui.link(function(e)  {sys.$params(arguments.length, 1); setOrder(byNick);})
              .klass("link")
              .text(II("Co."))))
          .add(Q("td")
            .klass("rhead")
            .add(ui.link(function(e)  {sys.$params(arguments.length, 1); setOrder(bySales);})
              .klass("link")
              .text(II("Sales"))))
          .add(Q("td")
            .klass("rhead")
            .add(ui.link(function(e)  {sys.$params(arguments.length, 1); setOrder(byCoProfits);})
              .klass("link")
              .text(II("Profits"))))
          .add(Q("td")
            .klass("rhead")
            .add(ui.link(function(e)  {sys.$params(arguments.length, 1); setOrder(byProfitsBySale);})
              .klass("link")
              .html(II("Profits /<br>Sales")))))
        .adds(arr.map(Cos2,function(E)  {sys.$params(arguments.length, 1);
            const [isOk, nick, sales, coProfits, profitsBySale] = E;
             function td(klass)  {sys.$params(arguments.length, 1);
               return Q("td")
                .klass(klass)
                .style("background:" + (isOk ? "#f0f0f9" : "#f9f0f0"))
              ;};

             return Q("tr")
              .add(td("lframe")
                .text(nick))
              .add(td("rframe")
                .text(math.toIso(sales, 0)))
              .add(td("rframe")
                .text(math.toIso(coProfits, 2)))
              .add(td("rframe")
                .text(math.toIso(profitsBySale, 2)))
            ;
          })))
    ;
  };

  showV[0]();
};
