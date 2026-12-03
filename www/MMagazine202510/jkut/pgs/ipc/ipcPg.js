import * as arr from '../../_js/arr.js';import * as bytes from '../../_js/bytes.js';import * as storage from '../../_js/storage.js';import * as sys from '../../_js/sys.js';import * as client from '../../_js/client.js';import * as b64 from '../../_js/b64.js';import * as ui from '../../_js/ui.js';import * as js from '../../_js/js.js';import * as iter from '../../_js/iter.js';import * as math from '../../_js/math.js';import * as str from '../../_js/str.js';import * as timer from '../../_js/timer.js';import * as domo from '../../_js/domo.js';import * as dic from '../../_js/dic.js';import * as cryp from '../../_js/cryp.js';import * as time from '../../_js/time.js';




import * as ipcBase from  "../../data/ipc/ipcBase.js";
import * as lastIpc from  "../../data/ipc/lastIpc.js";
import * as cts from  "../../cts.js";
import * as i18n from  "../../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
   const {mkt,  fx,  ipc}
  = await  client.send({
    prg: cts.appName,
    module: "Ipc",
    source: "IpcPg",
    rq: "idata"
  });

  

  
   async  function update(isMarket)  {sys.$params(arguments.length, 1);
    const amountOp =sys.$checkNull( ui.prompt(
      i18n.fmt(II("New base for %0"),
        [isMarket
          ? II("Market")
          : II("Fixed Incomes") ]
      ), ""
    ));
    if (!sys.asBool(amountOp) || sys.$eq(amountOp[0] , "")) return;
    const amount =sys.$checkNull( amountOp[0]);
    if (!sys.asBool(math.isDigits(amount))) {
      ui.alert("'" + amount + "' is not a valid integer");
      return;
    }
    await client.send({
      prg: cts.appName,
      module: "Ipc",
      source: "IpcPg",
      rq: "update",
      isMarket:isMarket,
      amount: math.fromStr(amount)[0]
    });
    window.location.reload();
  };

  

  
   function amountTable(isMarket)  {sys.$params(arguments.length, 1);
     const i =sys.$checkNull( isMarket ? mkt : fx);
     return Q("table")
      .klass("flat")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td")
          .klass("lhead")
          .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); update(isMarket);})
            .klass("link")
            .text(II("Base"))))
        .add(Q("td")
          .klass("rframe")
          .text(math.toIso(i[ipcBase.amount], 0))))
      .add(Q("tr")
        .add(Q("td")
          .klass("lhead")
          .text(II("Date")))
        .add(Q("td")
          .klass("rframe")
          .text(sys.$slice(i[ipcBase.date],4,null) + "/" + sys.$slice(i[ipcBase.date],2,4))))
      .add(Q("tr")
        .add(Q("td")
          .klass("lhead")
          .text("Δ IPC"))
        .add(Q("td")
          .klass("rframe")
          .text("" + math.toIso((i[ipcBase.accIpc] - 1)*100, 2) + "%")))
        .add(Q("td")
          .klass("lhead")
          .text(II("Current")))
        .add(Q("td")
          .klass("rframe")
          .text(math.toIso(i[ipcBase.amount] * i[ipcBase.accIpc], 0)))
    ;
  };

  wg
    .removeAll()
    .add(Q("table")
      .klass("flat")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td")
          .klass("border")
          .add(Q("div")
            .klass("head")
            .text(II("Market")))
          .add(amountTable(true)))
        .add(Q("td")
          .klass("border")
          .add(Q("div")
            .klass("head")
            .text(II("Fixed Incomes")))
          .add(amountTable(false))))
      .add(Q("tr")
        .add(Q("td")
          .klass("border")
          .att("colspan", 2)
          .add(Q("div")
            .klass("head")
            .text(II("Last IPC")))
          .add(Q("table")
            .klass("flat")
            .att("align", "center")
            .add(Q("tr")
              .add(Q("td")
                .klass("lhead")
                .text("Δ"))
              .add(Q("td")
                .klass("rframe")
                .text(math.toIso(ipc[lastIpc.ipc] * 100, 2))))
            .add(Q("tr")
              .add(Q("td")
                .klass("lhead")
                .text(II("Date")))
              .add(Q("td")
                .klass("rframe")
                .text(sys.$slice(ipc[lastIpc.date],4,null) + "/" + sys.$slice(ipc[lastIpc.date],2,4))))))))

  ;
};
