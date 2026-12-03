import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as menu from  "../libdm/menu.js";
import * as player from  "../data/player.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
  const controlDiv =sys.$checkNull( Q("div"));
   const controlTimer =sys.$checkNull( timer.mk(1000));
  const counterDiv =sys.$checkNull( Q("div"));
   const standingsTimer =sys.$checkNull( timer.mk(15000));

  

   async  function mkCounter()  {sys.$params(arguments.length, 0);
    
    const {season, matches} = await  client.send({
      prg: cts.appName,
      source: "League2Pg",
      rq: "season"
    });

    counterDiv
      .removeAll()
      .add(Q("table")
        .att("align", "center")
        .add(Q("tr")
          .add(Q("td")
            .add(ui.hrule(II("Season (Matches)"), 2))
            .add(Q("table").att("align", "center").add(Q("tr").add(Q("td")
              .klass("frame")
              .text(
                  math.toIso(season, 0) + " (" +
                  math.toIso(matches, 0) + ")"
                ))))))
       )
    ;
  };

  
   function mkStopping()  {sys.$params(arguments.length, 0);
    timer.stop(standingsTimer);

    controlDiv
      .removeAll()
      .style("text-align:center")
      .text(II("Stopping..."))
    ;

    timer.run(controlTimer,async  function()  {sys.$params(arguments.length, 0);
      
       const {stopped} = await  client.send({
        prg: cts.appName,
        source: "LeaguePg", 
        rq: "isStopped"
      });
      if (stopped) {
        timer.stop(controlTimer);
        window.location.reload(true);
      }
    });
  };

  
   function mkStop()  {sys.$params(arguments.length, 0);
    controlDiv
      .removeAll()
      .style("text-align:center")
      .add(Q("button")
        .style("width:150px")
        .text(II("Stop"))
        .on("click", async  function(ev)  {sys.$params(arguments.length, 1);
            await client.send({
              prg: cts.appName,
              source: "LeaguePg", 
              rq: "stop"
            });
            mkStopping();
          }))
    ;
  };

  
   function mkStart()  {sys.$params(arguments.length, 0);
    timer.stop(controlTimer);
    timer.stop(standingsTimer);

    controlDiv
      .removeAll()
      .style("text-align:center")
      .add(Q("button")
        .style("width:150px")
        .text(II("Start"))
        .on("click", function(ev)  {sys.$params(arguments.length, 1);
            client.send({
              prg: cts.appName,
              source: "League2Pg",
              rq: "run"
            });
            timer.delay(200, function()  {sys.$params(arguments.length, 0); window.location.reload(true);});
          }))
    ;
  };

  

  wg
    .removeAll()
    .add(controlDiv)
    .add(Q("div")
      .klass("head")
      .text(II("Best Training")))
    .add(counterDiv)
  ;


   const {stop} = await  client.send({
    prg: cts.appName,
    source: "LeaguePg", 
    rq: "getStop"
  });

  switch (stop) {
    case 0:{  { 
          mkStop();
          mkCounter();
          timer.run(standingsTimer,mkCounter);
        }break;}
    case 1:{  { 
          mkStart();
          mkCounter();
        }break;}
    case 2:{  { 
          mkStopping();
          mkCounter();
        }break;}
  }
};
