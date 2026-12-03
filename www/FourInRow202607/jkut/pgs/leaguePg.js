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
  const standingsDiv =sys.$checkNull( Q("div"));
   const standingsTimer =sys.$checkNull( timer.mk(15000));

  

   async  function mkStandings()  {sys.$params(arguments.length, 0);
    
    const {journey, season, counter,  Players} = await  client.send({
      prg: cts.appName,
      source: "LeaguePg",
      rq: "standings"
    });

    
     function setBack( p, td)  {sys.$params(arguments.length, 2);
      return (  
        sys.$eq(p[player.type],player.Tps[1]) ? td.setStyle("background", "#d9d9d9"):


          td
      );};

    arr.sort(Players,function( p1,  p2)  {sys.$params(arguments.length, 2);
       return sys.$eq(p1[player.points] , p2[player.points])
        ? p1[player.qerror] < p2[player.qerror]
        : p1[player.points] > p2[player.points]
      ;
    });
    const maxId = [Players[0][player.mid]];
    for (const  p  of sys.$forObject( Players)) if (p[player.mid] > maxId[0]) maxId[0] =sys.$checkNull( p[player.mid]);
    const idLen =sys.$checkNull( str.len(js.w(maxId[0])));
    const zeroes =sys.$checkNull( "0".repeat(idLen));

    const Trs = [];
    for ( const [i, p]  of sys.$forObject2( Players)) {
      arr.push(Trs,Q("tr")
        .add(setBack(p, Q("td").klass("cframe").text(""+(i+1))))
        .add(setBack(p, Q("td").klass("cframe")))
        .add(setBack(p, Q("td").klass("lframe")
          .style("font-family:monospace")
          .text(player.typeToStr(p) + sys.$slice((zeroes+p[player.mid]), -idLen,null))))
        .add(setBack(p, Q("td").klass("cframe")
          .text(time.toIso(p[player.tm]))))
        .add(setBack(p, Q("td").klass("rframe").text(math.toIso(p[player.trainings], 0))))
        .add(setBack(p, Q("td").klass("cframe")))
        .add(setBack(p, Q("td").klass("rframe").text(math.toIso(p[player.points], 0))))
        .add(setBack(p, Q("td").klass("rframe").text(math.toIso(p[player.draws], 0))))
        .add(setBack(p, Q("td").klass("rframe").text(math.toIso(p[player.qerror], 9))))
      );
    }

    standingsDiv
      .removeAll()
      .add(Q("table")
        .att("align", "center")
        .add(Q("tr")
          .add(Q("td")
            .add(ui.hrule(II("Current Journey [Season]"), 30))
            .add(Q("table").att("align", "center").add(Q("tr").add(Q("td")
              .klass("frame")
              .text(
                  math.toIso(journey, 0) + " [" + math.toIso(season, 0) + "]"
                ))))
            .add(Q("table").att("align", "center").add(Q("tr").add(Q("td")
              .style("text-align:center;font-size:small")
              .text(II("Matches") + ": " + math.toIso(counter, 0)))))))

        .add(Q("tr")
          .add(Q("td")
            .add(ui.hrule(II("Players"), 30))
            .add(Q("table")
              .att("align", "center")
              .add(Q("tr")
                .add(Q("td").klass("chead").text(II("N.")))
                .add(Q("td").klass("lhead"))
                .add(Q("td").klass("lhead").text(II("Mach.")))
                .add(Q("td").klass("chead").text(II("Date")))
                .add(Q("td").klass("rhead").text(II("Trainings")))
                .add(Q("td").klass("lhead"))
                .add(Q("td").klass("rhead").text(II("Points")))
                .add(Q("td").klass("rhead").text(II("Draws")))
                .add(Q("td").klass("rhead").text(II("Qerror"))))
             .adds(Trs))))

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
              source: "LeaguePg",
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
      .text(II("Standings")))
    .add(standingsDiv)
  ;


   const {stop} = await  client.send({
    prg: cts.appName,
    source: "LeaguePg",
    rq: "getStop"
  });

  switch (stop) {
    case 0:{  { 
          mkStop();
          mkStandings();
          timer.run(standingsTimer,mkStandings);
        }break;}
    case 1:{  { 
          mkStart();
          mkStandings();
        }break;}
    case 2:{  { 
          mkStopping();
          mkStandings();
        }break;}
  }
};
