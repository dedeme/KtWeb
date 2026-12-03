import * as arr from '../../_js/arr.js';import * as bytes from '../../_js/bytes.js';import * as storage from '../../_js/storage.js';import * as sys from '../../_js/sys.js';import * as client from '../../_js/client.js';import * as b64 from '../../_js/b64.js';import * as ui from '../../_js/ui.js';import * as js from '../../_js/js.js';import * as iter from '../../_js/iter.js';import * as math from '../../_js/math.js';import * as str from '../../_js/str.js';import * as timer from '../../_js/timer.js';import * as domo from '../../_js/domo.js';import * as dic from '../../_js/dic.js';import * as cryp from '../../_js/cryp.js';import * as time from '../../_js/time.js';




import * as modalBox from  "../../libdm/modalBox.js";
import * as menu from  "../../libdm/menu.js";
import * as msg from  "../../wgs/msg.js";
import * as model from  "../../data/model.js";
import * as investor from  "../../data/investor/investor.js";
import * as istrategy from  "../../data/investor/istrategy.js";
import * as global from  "../../global.js";
import * as cts from  "../../cts.js";
import * as fns from  "../../fns.js";
import * as i18n from  "../../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
   const {fxEquity} = await  client.send({
    prg: cts.appName,
    module: "Settings",
    source: "FixedStPg",
    rq: "idata"
  });

  const fxEquitySpan =sys.$checkNull( Q("span").html(math.toIso(fxEquity, 0)));
  const sliderBarDiv =sys.$checkNull( Q("div").style("text-align:center"));

  

  
   async  function setFxEquity(value)  {sys.$params(arguments.length, 1);
    await client.send({
      prg: cts.appName,
      module: "Settings",
      source: "FixedStPg",
      rq: "setFxEquity",
      value:value
    });
    mk(wg);
  };

  

  
   function mkSliderBarDiv(withBar)  {sys.$params(arguments.length, 1);
    const bar =sys.$checkNull( Q("input")
      .att("type", "range")
      .style("width:300px")
      .att("min", 0)
      .att("max", 300)
      .value(fxEquity / 1000))
    ;
    bar.on("change", function(ev)  {sys.$params(arguments.length, 1);
        fxEquitySpan.html(math.toIso(bar.getValue() * 1000, 0));}
      );

    sliderBarDiv
      .removeAll()
      .add(withBar
        ? Q("table")
          .att("align", "center")
          .add(Q("tr")
            .add(Q("td")
              .add(bar))
            .add(Q("td")
              .add(Q("button")
                .text(II("Accept"))
                .on("click", function(ev)  {sys.$params(arguments.length, 1);
                    setFxEquity(math.fromIso(fxEquitySpan.getHtml())[0]);}
                  )))
            .add(Q("td")
              .add(Q("button")
                .text(II("Cancel"))
                .on("click", function(ev)  {sys.$params(arguments.length, 1);
                    fxEquitySpan.html(math.toIso(fxEquity, 0));
                    mkSliderBarDiv(false);
                  })))
            )
        : ui.link(function(ev)  {sys.$params(arguments.length, 1); mkSliderBarDiv(true);})
          .klass("link")
          .text(II("Edit")))
    ;

    bar.e.focus();
  };

  wg
    .removeAll()
    .add(Q("table")
      .att("align", "center")
      .klass("home")
      .add(Q("tr")
        .add(Q("td")
          .klass("rlabel")
          .add(Q("span")
            .html(II("Fixed Incomes Equity") + ":")))
        .add(Q("td")
          .klass("number")
          .add(fxEquitySpan))))
    .add(sliderBarDiv)
  ;

  mkSliderBarDiv(false);
};
