import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';




import * as cts from  "./cts.js";
import * as i18n from  "./i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);


 async  function mk(wg)  {sys.$params(arguments.length, 1);
  const sizeV = [3];


  const showV = [[]];

  

  
   function changeLang(ev)  {sys.$params(arguments.length, 1);
    if (sys.$eq(i18n.getLang() , "es")) i18n.en();
    else i18n.es();
    showV[0]();
  };

  
   function calculate(Bets, profits)  {sys.$params(arguments.length, 2);
    const Vals = [];
    for (const im  of sys.$forObject( Bets)) {
      const vStr =sys.$checkNull( im.getValue());
      if (sys.$eq(vStr , "")) {
        ui.alert(II("There are missing values"));
        return;
      }
      const vOp =sys.$checkNull( sys.$eq(i18n.getLang() , "es") ? math.fromIso(vStr) : math.fromEn(vStr));
      if (!sys.asBool(vOp)) {
        ui.alert(i18n.fmt(II("%0 is not a valid number"), [vStr]));
        return;
      }
      const v =sys.$checkNull( vOp[0]);
      if (v <= 1) {
        ui.alert(i18n.fmt(II("%0: values must be greater than 1"), [vStr]));
        return;
      }
      arr.push(Vals,v);
    }
    const cost =sys.$checkNull( arr.reduce(Vals,0, function(s, e)  {sys.$params(arguments.length, 2);  return s + (1/e);}));
    const prof =  -((1 - cost) * 100 / cost);
    profits.value(sys.$eq(i18n.getLang() , "es")
      ? math.toIso(prof, 2)
      : math.toEn(prof, 2)
    );
  };

  

  
   function op(n)  {sys.$params(arguments.length, 1);  return Q("td")
    .klass("frame")
    .add(ui.link(function(ev)  {sys.$params(arguments.length, 1);
          sizeV[0] = n;
          showV[0]();
        })
          .add(Q("span").style("font-family:monospace")
            .html("&nbsp;" + n + "&nbsp"))
      );};

  
  showV[0] = function()  {sys.$params(arguments.length, 0);
    const profits =sys.$checkNull( Q("input")
      .att("type", "text")
      .klass("frame")
      .style("width:100px;color:#000000;text-align:center")
      .disabled(true))
    ;

    const Bets = [];
    for (let i = 0;i < sizeV[0]; ++i) {
      const target =sys.$checkNull( i < sizeV[0] - 1 ? "bet-" + (i + 1) : "calculate");
      const im =sys.$checkNull( ui.field(target)
        .att("id", "bet-" + i)
        .klass("frame")
        .style("width:60px;color:#000000;")
        .on("focus", function(ev)  {sys.$params(arguments.length, 1);
          ev.target.select();
        })
        .on("mousedown", function(ev)  {sys.$params(arguments.length, 1);
          if (sys.$neq(ev.button , 0)) {
            profits.value("");
          }
        }).on("keydown", function(ev)  {sys.$params(arguments.length, 1);
          profits.value("");
        }));
      arr.push(Bets,sys.$eq(i18n.getLang() , "es") ? ui.changePoint(im) : im);
    }



    wg
      .removeAll()
      .add(Q("p")
        .style("text-align:center")
        .add(Q("span")
          .style("font-size:x-large")
          .html(II("Bets")))
        .add(Q("br"))
        .add(Q("span").text("[ "))
        .add(ui.link(changeLang)
          .klass("link")
          .text(sys.$eq(i18n.getLang() , "es") ? "en" : "es"))
        .add(Q("span").text(" ]")))
      .add(Q("br"))
      .add(Q("table")
        .att("align", "center")
        .add(Q("tr")
            .adds(iter.map(iter.$range(2,7), function(i)  {sys.$params(arguments.length, 1);  return op(i);}))))
      .add(Q("br"))
      .add(Q("table")
        .att("align", "center")
        .add(Q("tr")
          .add(Q("td")
            .style("text-align:center;width:120px")
            .html("<b>" + II("Bets") + "</b>"))
          .add(Q("td")
            .style("text-align:center;width:120px")
            .html("<b>" + II("Profits") + "</b> %")))
        .add(Q("tr")
         .add(Q("td")
          .add(Q("table")
            .att("align", "center")
            .adds(arr.map(Bets,function(e)  {sys.$params(arguments.length, 1);  return Q("tr").add(Q("td").add(e));}))))
         .add(Q("td")
            .style("vertical-align:top")
            .add(Q("table")
              .att("align", "center")
              .add(Q("tr")
                .add(Q("td")
                .add(profits)))
              .add(Q("tr")
                .add(Q("td")
                .style("text-align:center;")
                .add(Q("button")
                  .style("width:100px")
                    .text(II("Calculate"))
                  .att("id", "calculate")
                  .on("click", function(ev)  {sys.$params(arguments.length, 1); calculate(Bets, profits);})))))))

      )
      .add(Q("div")
        .style("text-align:center")
        .add(Q("button")
          .style("width:100px")
          .text(II("Clear"))
          .on("click", function(ev)  {sys.$params(arguments.length, 1);
              arr.each(Bets,function(im)  {sys.$params(arguments.length, 1); im.value("");});
              profits.value("");
            })))

    ;
    Bets[0].e.focus();
  };

  showV[0]();
};



const wg =sys.$checkNull( Q("div"));

Q("@body")
  .removeAll()
  .add(wg)
  .add(cts.foot)
;

mk(wg);
