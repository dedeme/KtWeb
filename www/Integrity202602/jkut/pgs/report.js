import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as modalBox from  "../libdm/modalBox.js";
import * as fail from  "../data/fail.js";
import * as tgt from  "../data/tgt.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);





export  function mk(wg, Targets)  {sys.$params(arguments.length, 2);
   const box =sys.$checkNull( modalBox.mk(Q("div"), false));
  

  
   function showLongError( f)  {sys.$params(arguments.length, 1);
    const button =sys.$checkNull( Q("button")
      .text(II("Close"))
      .on("click", function(ev)  {sys.$params(arguments.length, 1); modalBox.show(box,false);}))
    ;
    modalBox.getContent(box)
      .removeAll()
      .add(Q("div")
        .klass("frame3")
        .style("width:800px;text-align:left;")
        .html("<pre>" + f[fail.short] + "</pre>"))
      .add(Q("div")
        .add(Q("textarea")
          .style("width:800px;height:400px")
          .att("spellcheck", false)
          .att("cols", 80)
          .att("wrap", "hard")
          .value(f[fail.long])))
      .add(button)
    ;
    modalBox.show(box,true);
    button.e.focus({focusVisible: true});
  };

  

  
   async  function tests()  {sys.$params(arguments.length, 0);
    wg
      .removeAll()
      .add(Q("div")
        .klass("head")
        .text(II("Tests")))
      .add(Q("div")
        .style("text-align: center")
        .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); tests();})
          .klass("link")
          .text(II("Redo Tests"))))
    ;

    for (const  t  of sys.$forObject( Targets)) {
      const msgDiv =sys.$checkNull( Q("div")
        .add(ui.img("wait.gif")))
      ;
      wg
        .add(Q("div")
          .klass("rhead")
          .text(t[tgt.description]))
        .add(msgDiv)
      ;

        const {Fails} = await  client.send({
        prg: cts.appName,
        source: "Report",
        rq: "test",
        target: t[tgt.id]
      });

      if (!sys.asBool(Fails)) {
        msgDiv
          .removeAll()
          .text(II("Ok."))
        ;
        continue;
      }

      msgDiv
        .removeAll()
        .add(Q("table")
          .adds(arr.map(Fails,function( f)  {sys.$params(arguments.length, 1);
             return Q("tr")
              .add(Q("td")
                .klass("frame")
                .style("vertical-align:top")
                .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); showLongError(f);})
                  .klass("link")
                  .add(ui.img("view"))))
              .add(Q("td")
                .klass("frame")
                .html("<pre>" + f[fail.short] + "</pre>"))
            ;})))
      ;
    }

    wg.add(modalBox.mkWg(box));
  };

  tests();
};
