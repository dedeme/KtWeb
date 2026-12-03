import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as datePicker from  "../libdm/datePicker.js";
import * as iann from  "../data/iann.js";
import * as fns from  "../fns.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);








export  function mk(wg, y, nick, cancelFn, acceptFn)  {sys.$params(arguments.length, 5);

  const state =sys.$checkNull( ui.led("#80C0E0", 6).att("title", II("Addition")));

  const dateWg =sys.$checkNull( Q("input").style("width: 100px;text-align:center"));
  const datePk =sys.$checkNull( datePicker.mk(
    i18n.getLang(),
    time.mkDate(1, 7, js.r(y)),
    function(s)  {sys.$params(arguments.length, 1);}
  ));
  const datePickerWg =sys.$checkNull( datePicker.mkText(datePk, dateWg));

  const buyBt =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "operation")
    .att("checked", "true"))
  ;

  const sellBt =sys.$checkNull( Q("input")
    .att("type", "radio")
    .att("name", "operation"))
  ;

  const nickWg =sys.$checkNull( ui.field("stocks")
    .style("width: 50px")
    .value(nick)
    .disabled(true))
  ;

  const stocksWg =sys.$checkNull( ui.field("cash")
    .att("id", "stocks")
    .style("width: 50px"))
  ;

  const cashWg =sys.$checkNull( ui.field("fees")
    .att("id", "cash")
    .style("width: 150px"))
  ;
  ui.changePoint(cashWg);

  const feesWg =sys.$checkNull( ui.field("accept")
    .att("id", "fees")
    .style("width: 100px"))
  ;
  ui.changePoint(feesWg);

  const cancelBt =sys.$checkNull( Q("button")
    .text(II("Cancel")))
  ;

  const acceptBt =sys.$checkNull( Q("button")
    .att("id", "accept")
    .text(II("Accept")))
  ;

  

  
   function cancel(e)  {sys.$params(arguments.length, 1); cancelFn();};

  
   function accept(e)  {sys.$params(arguments.length, 1);
    const isSale =sys.$checkNull( sellBt.isChecked());

    const dateTx =sys.$checkNull( str.trim(dateWg.getValue()));
    if (sys.$eq(dateTx , "")) { ui.alert(II("Date is missing")); return; }
    const dateOp =sys.$checkNull( time.fromIso(dateTx, "/"));
    if (!sys.asBool(dateOp)) { ui.alert(II("Date is not valid")); return; }
    const date =sys.$checkNull( dateOp[0]);
    if (sys.$neq(y , "" + time.year(date))) {
      ui.alert(II("Date year is not the selected year"));
      return;
    }

    const stocksOp =sys.$checkNull( fns.int(stocksWg));
    if (!sys.asBool(stocksOp)) {ui.alert(II("Stocks is not a valid integer")); return; }
    const stocks =sys.$checkNull( stocksOp[0]);
    if (stocks < 0) { ui.alert(II("Stocks < 0")); return; }

    const cashOp =sys.$checkNull( fns.float(cashWg, 2));
    if (!sys.asBool(cashOp)) { ui.alert(II("Cash is not a valid number")); return; }
    const cash =sys.$checkNull( cashOp[0]);
    if (cash < 0) { ui.alert(II("Cash < 0")); return; }

    const feesOp =sys.$checkNull( fns.float(feesWg, 4));
    if (!sys.asBool(feesOp)) {ui.alert(II("Fees is not a valid number")); return; }
    const fees =sys.$checkNull( feesOp[0]);
    if (fees < 0) { ui.alert(II("Fees < 0")); return; }

    
    acceptFn(iann.mk( 
      -1, iann.tNew,  -1, time.toStr(date), nick, isSale, stocks, cash, fees
    ));
  };

  

  cancelBt.on("click", cancel);
  acceptBt.on("click", accept);

  
   function th()  {sys.$params(arguments.length, 0);  return Q("td")
    .style("text-align: center;padding-left: 4px; padding-right: 4px")
  ;};

  wg
    .removeAll()
    .add(Q("table")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td")
          .att("colspan", "2")
            .add(state))
        .add(Q("td"))
        .add(Q("td")))
      .add(Q("tr")
        .add(th()
          .text(II("Buy")))
        .add(th()
          .text(II("Sell")))
        .add(th()
          .text(II("Date")))
        .add(th()))
      .add(Q("tr")
        .add(th()
          .add(buyBt))
        .add(th()
          .add(sellBt))
        .add(Q("td")
          .add(datePickerWg))
        .add(Q("td")))
      .add(Q("tr")
        .add(th()
          .text(II("Nick")))
        .add(th()
          .text(II("Stocks")))
        .add(th()
          .text(II("Cash")))
        .add(th()
          .text(II("Fees2"))))
      .add(Q("tr")
        .add(th()
          .add(nickWg))
        .add(th()
          .add(stocksWg))
        .add(Q("td")
          .add(cashWg))
        .add(Q("td")
          .add(feesWg)))
      .add(Q("tr")
        .add(Q("td"))
        .add(Q("td")
          .att("colspan", 3)
          .style("text-align: right")
          .add(cancelBt)
          .add(Q("span")
            .html("&nbsp;&nbsp;"))
          .add(acceptBt))))
  ;
};
