import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as log from  "../libdm/log.js";
import * as machine from  "../data/machine.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
  
  
  const {lastDate,  Groups} = await  client.send({
    prg: cts.appName,
    source: "SummaryPg",
    rq: "idata"
  });

   const GroupNames =sys.$checkNull( dic.keys(Groups));
  arr.sort(GroupNames,function(n1, n2)  {sys.$params(arguments.length, 2);  return n1 < n2;});

  

  
   async  function del(type, nInputs, lratio)  {sys.$params(arguments.length, 3);
    if (ui.confirm(i18n.fmt(
      II("Delete machine [%0, %1, %2]?"),
      [type, nInputs, lratio]
    ))) {
      await client.send({
        prg: cts.appName,
        source: "SummaryPg",
        rq: "del",
        type:type,
        nInputs:nInputs,
        lratio:lratio
      });
      window.location.reload();
    }
  };

  
   async  function load(fn)  {sys.$params(arguments.length, 1);
     const {Log} = await  client.send({
      prg: cts.appName,
      source: "SummaryPg",
      rq: "getLog"
    });
    fn(Log);
  };

  
   async  function reset(fn)  {sys.$params(arguments.length, 1);
    await client.send({
      prg: cts.appName,
      source: "SummaryPg",
      rq: "resetLog"
    });
    fn();
  };

  
   function tlt(tx)  {sys.$params(arguments.length, 1); return (   
    sys.$eq(tx,"All log entries will be deleted.\nContinue?")?
      II("All log entries will be deleted.\nContinue?"):
    sys.$eq(tx,"2 Days")? II("2 Days"):
    sys.$eq(tx,"All")? II("All"):
    sys.$eq(tx,"Reload")? II("Reload"):
    sys.$eq(tx,"Delete")? II("Delete"):
    sys.$eq(tx,"Errors")? II("Errors"):
    sys.$eq(tx,"Log")? II("Log"):
     tx
  );};

  

  
   function machinesTablex(type, nInputs,  Ms)  {sys.$params(arguments.length, 3);
     return Q("table")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td")
          .att("colspan", 3)
          .add(Q("div")
            .klass("head")
            .text(II("Machines")))))
      .add(Q("tr")
        .adds(arr.map(Ms,function( m)  {sys.$params(arguments.length, 1);
             return Q("td")
              .add(Q("table")
                .klass("border")
                .add(Q("tr")
                  .add(Q("td")
                    .att("title", II("Creation/\nOks ratio"))
                    .klass("cframe")
                    .html(
                        "(" + time.toIso(m[machine.tm]) + ")<br>" +
                        math.toIso(m[machine.oks] * 100, 4) + "%"
                      )))
                .add(Q("tr")
                  .add(Q("td")
                    .klass("cframe")
                    .style("text-align:center")
                    .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); del(type, nInputs);})
                      .att("title", II("Restart"))
                      .klass("link")
                      .add(ui.img("delete")))))
                .add(Q("tr")
                  .add(Q("td")
                    .att("title", II("Total of Trainings"))
                    .klass("cframe")
                    .text(math.toIso(m[machine.nTrainings], 0)))))
          ;})))
    ;};


  
   function investorTable(dateUpdate, Profits)  {sys.$params(arguments.length, 2);
     return Q("table")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td")
          .att("colspan", 4)
          .add(Q("div")
            .klass("head")
            .text(II("Investors")))))
      .add(Q("tr")
        .add(Q("td")
          .att("colspan", 4)
          .add(Q("table")
            .att("align", "center")
            .klass("flat")
            .add(Q("tr")
              .add(Q("td")
                .klass("chead")
                .text(II("Updated"))))
            .add(Q("tr")
              .add(Q("td")
                .klass("cframe")
                .style("color:" +
                  (dateUpdate < lastDate ? "#800000" : "#000000"))
                .text(time.toIso(time.fromStr(dateUpdate)[0])))))))
      .add(Q("tr")
        .adds(iter.map(iter.$range(0,4), function(inv)  {sys.$params(arguments.length, 1);
          const [profits, profitsPerc] = Profits[inv];
           return Q("td")
            .add(Q("table")
              .att("align", "center")
              .klass("flat")
              .add(Q("tr")
                .add(Q("td")
                  .klass("chead")
                  .att("colspan", 2)
                  .text(II("Profits") + " (" + inv + ")")))
              .add(Q("tr")
                .add(Q("td")
                  .klass("chead")
                  .text("€"))
                .add(Q("td")
                  .klass("chead")
                  .style("white-space:nowrap")
                  .text(II("% year"))))
              .add(Q("tr")
                .add(Q("td")
                  .klass("rframe")
                  .text(math.toIso(profits, 2)))
                .add(Q("td")
                  .klass("rframe")
                  .text(math.toIso(profitsPerc * 100, 2)))))
          ;
        })))
    ;
  };

  const logDiv =sys.$checkNull( Q("div"));
  log.mk(logDiv, load, reset, tlt, true, 100, 25);

  wg
    .removeAll()
    .add(Q("table")
      .att("align", "center")
      .klass("frame")
      .add(Q("tr")
        .add(Q("td")
          .text(II("Last quotes date:")))
        .add(Q("td")
          .text(time.toIso(time.fromStr(lastDate)[0])))))
    .add(Q("div")
      .klass("separator"))

    .add(Q("table")
      .att("align", "center")
      .klass("flat")
      .adds(arr.map(GroupNames,function(nm)  {sys.$params(arguments.length, 1);
          const [type, nInputs] = nm.split("-");
          const E =sys.$checkNull( Groups[nm]);
           return Q("tr")
            .add(Q("td")
              .klass("lhead")
              .style("vertical-align:middle")
              .text(nm))
            .add(Q("td")
              .klass("border")
              .style("vertical-align:top")
              .add(machinesTablex(type, math.fromStr(nInputs)[0], [E[0]])))
            .add(Q("td")
              .klass("border")
              .style("vertical-align:middle")
              .add(investorTable(E[0][machine.lastTraining], E[1])))
          ;
        })))

    .add(logDiv)
  ;
};
