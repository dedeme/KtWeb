import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as lineChart from  "../libdm/lineChart.js";
import * as pfEntry from  "../data/pfEntry.js";
import * as rebuy from  "../data/rebuy.js";
import * as order from  "../data/order.js";
import * as hupd from  "../data/hupd.js";
import * as broker from  "../data/broker.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);



export const [isAssets, isWithdrawals, isCompanies] =[0, 1, 2];











export  function mk(wg,  Dates,  up, cs)  {sys.$params(arguments.length, 4);
   const Orders =sys.$checkNull( up[hupd.Orders]);
  const cashV = [cs["initialCapital"]];

  
   function mkTr(date,  Buys,  Sells,  Portfolio,  Quarantine, cash)  {sys.$params(arguments.length, 6);
    arr.sort(Portfolio,str.less);
    arr.sort(Quarantine,str.less);

     return Q("tr")
      .add(Q("td")
        .klass("borderWhite")
        .text(time.toIso(time.fromStr(date)[0])))
      .add(Q("td")
        .klass("borderWhite")
        .style("width:100px")
        .text(arr.join(Buys,", ")))
      .add(Q("td")
        .klass("borderWhite")
        .style("width:100px")
        .text(arr.join(Sells,", ")))
      .add(Q("td")
        .klass("borderWhite")
        .style("width:300px")
        .text(arr.join(Portfolio,", ") + " [" + arr.size(Portfolio) + "]"))
      .add(Q("td")
        .klass("borderWhite")
        .style("width:200px")
        .text(arr.join(Quarantine,", ") + " [" + arr.size(Quarantine) + "]"))
      .add(Q("td")
        .klass("number")
        .text(math.toIso(cash, 2)))
    ;
  };

  const Trs = []; 
  if (arr.size(Orders) > 0) {
    const lastDateV = [""];
    const Buys = []; 
    const Sells = []; 
    const Quarantine = {}; 
    const Portfolio = {}; 

    for (const  o  of sys.$forObject( Orders)) {
      const date =sys.$checkNull( o[order.date]);

      if (sys.$eq(lastDateV[0] , "")) {
        lastDateV[0] = date;
      } else if (sys.$neq(date , lastDateV[0])) {
        arr.push(Trs,
          mkTr(
            lastDateV[0], Buys, Sells,
            dic.keys(Portfolio), dic.keys(Quarantine), cashV[0]
          )
        );
        arr.clear(Buys);
        arr.clear(Sells);
        lastDateV[0] = date;
      }

      const QRemoves = []; 
      for (const [nk, d]  of sys.$forObject2( Quarantine)) if (d <= date) arr.push(QRemoves,nk);

      for (const nk  of sys.$forObject( QRemoves)) dic.remove(Quarantine,nk);

      const nk =sys.$checkNull( o[order.nick]);
      switch (o[order.type]) {
        case order.sell:{ {
          arr.push(Sells, nk);
          const pr =sys.$checkNull( Portfolio[nk][1]);
          dic.remove(Portfolio,nk);
          cashV[0] +=sys.$checkNull( broker.sell(o[order.stocks], o[order.price]));
           const dt =sys.$checkNull( time.fromStr(date)[0]);
          if (o[order.price] < pr * cs["noLossMultiplicator"]) 
            dic.put(Quarantine,nk, time.toStr(time.addDays(dt,cs["daysLoss7"])));
        }break;}
        default:{ {
          arr.push(Buys, nk);
          dic.put(Portfolio,nk, [o[order.stocks], o[order.price]]);
          cashV[0] -=sys.$checkNull( broker.buy(o[order.stocks], o[order.price]));
        }}
      }
    }
    arr.push(Trs,
      mkTr(
        lastDateV[0], Buys, Sells,
        dic.keys(Portfolio), dic.keys(Quarantine), cashV[0]
      )
    );
  } else {
    arr.push(Trs,Q("tr")
      .add(Q("td")
        .att("rowspan", "5")
        .text(II("Without Data"))))
    ;
  }

  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .html(II("Cash")))
    .add(Q("table")
      .att("align", "center")
      .klass("white")
      .add(Q("tr")
        .add(Q("td")
          .klass("rframe")
          .text(math.toIso(cashV[0] - arr.size(up[hupd.Withdrawals]) * cs.bet, 2)))))
    .add(Q("div")
      .klass("head")
      .text(II("Orders")))
    .add(Q("table")
      .att("align", "center")
      .klass("home")
      .add(Q("tr")
        .add(Q("td")
          .klass("head")
          .text(II("Date")))
        .add(Q("td")
          .klass("head")
          .text(II("Buys")))
        .add(Q("td")
          .klass("head")
          .text(II("Sells")))
        .add(Q("td")
          .klass("head")
          .text(II("Portfolio")))
        .add(Q("td")
          .klass("head")
          .text(II("Quarantine")))
        .add(Q("td")
          .klass("head")
          .html(II("Cash") + "<a href='#note'><sup>1</sup></a>")))
      .adds(Trs)
      .add(Q("tr")
        .add(Q("td")
          .att("colspan", 2)
          .style("text-align:right")
          .text(II("Sales Number") + ":"))
        .add(Q("td")
          .klass("number")
          .text(math.toIso(arr.size(arr.filter(Orders,
              function( o)  {sys.$params(arguments.length, 1);  return sys.$eq(o[order.type] , order.sell);}
            )), 0)))
        .add(Q("td")
          .att("colspan", 3))))
    .add(Q("div")
      .add(Q("hr")))
    .add(Q("div")
      .att("id", "note")
      .style("text-align:left;font-style:italic;font-size:small")
      .html(
          "<sup>1</sup> " +
          II("Cash") + "+" +
          II("Withdrawals")
        ))
  ;
};
