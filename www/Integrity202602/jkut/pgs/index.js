import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as tgt from  "../data/tgt.js";
import * as report from  "../pgs/report.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  function mk(wg)  {sys.$params(arguments.length, 1);
  const allChks =sys.$checkNull( Q("input")
    .att("type", "checkbox")
    .checked(false))
  ;

   const Checks =sys.$checkNull( arr.map(tgt.list, function( e)  {sys.$params(arguments.length, 1);  return Q("input")
    .att("type", "checkbox")
    .checked((
        sys.$eq(e[tgt.id],"MkMd")? false:
         true
      ))
  ;}));

  

  
   function updateAllChks(ev)  {sys.$params(arguments.length, 1);
    const val =sys.$checkNull( allChks.isChecked());
    for (const ch  of sys.$forObject( Checks)) ch.checked(val);
  };

  
   function changeChk(ev)  {sys.$params(arguments.length, 1);
    for (const ch  of sys.$forObject( Checks)) if (!sys.asBool(ch.isChecked())) {
      allChks.checked(false);
      return;
    }
    allChks.checked(true);
  };

  
   function run(ev)  {sys.$params(arguments.length, 1);
    const Targets = [];
    for (const [i, ch]  of sys.$forObject2( Checks)) if (ch.isChecked())
      arr.push(Targets,tgt.list[i]);
    if (!sys.asBool(Targets)) {
      ui.alert(II("No target selected"));
      return;
    }
    report.mk(wg, Targets);
  };

  

  allChks.on("click", updateAllChks);
  for (const ch  of sys.$forObject( Checks)) ch.on("change", changeChk);

  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .text(II("Targets")))
    .add(Q("table")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td")
          .add(allChks))
        .add(Q("td")
          .klass("frame")
          .style("text-align:center")
          .add(ui.link(run)
            .klass("link")
            .text(II("Run Tests"))))
          )
      .add(Q("tr")
        .add(Q("td")
          .att("colspan", 2)
          .add(Q("hr"))))
      .adds(arr.map(arr.zip([Checks, tgt.list]), function(E)  {sys.$params(arguments.length, 1);
          const [ch,  t] = E;
           return Q("tr")
            .add(Q("td")
              .add(ch))
            .add(Q("td")
              .text(t[tgt.description]))
          ;
        }))
      )


  ;
};
