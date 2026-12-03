import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as modalBox from  "../libdm/modalBox.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);






 function up(wg, url, tm)  {sys.$params(arguments.length, 3);
   return [
    Q("tr")
      .add(Q("td")
        .style("text-align:right")
        .html("<b>" + II("Url") + "</b>:&nbsp;"))
      .add(Q("td")
        .text(url)),
    Q("tr")
      .add(Q("td")
        .style("text-align:right")
        .html("<b>" + II("Time") + "</b>:&nbsp;"))
      .add(Q("td")
        .text("" + tm + " ms."))
  ];
};







 function down(wg, code,  Codes, fnSel)  {sys.$params(arguments.length, 4);
   function setModalWg( box, wg)  {sys.$params(arguments.length, 2);
    const opts =sys.$checkNull( Q("div").style("width:800px;text-align:left"));
    for (const c  of sys.$forObject( Codes)) {
      opts.add(Q("span").text(" · "));
      opts.add(Q("span").add(
        sys.$eq(c , code)
        ? Q("span").html("<b>" + c + "</b>")
        : ui.link(function(e)  {sys.$params(arguments.length, 1); fnSel(c);}).klass("link").text(c)));
    }
    opts.add(Q("span").text(" · "));
    wg
      .removeAll()
      .style("text-align:center")
      .add(opts)
      .add(Q("button")
        .text(II("Cancel"))
        .on("click", function(e)  {sys.$params(arguments.length, 1); modalBox.show(box,false);}))
    ;
  };

  const boxDiv =sys.$checkNull( Q("div"));
   const box =sys.$checkNull( modalBox.mk(boxDiv, true));
  setModalWg(box, boxDiv);

   return [
    Q("tr")
      .add(Q("td")
        .style("text-align:right")
        .html("<b>" + II("Code") + "</b>:&nbsp;"))
      .add(Q("td")
        .text(code)),
    Q("tr")
      .add(Q("td")
        .add(modalBox.mkWg(box)))
      .add(Q("td")
        .add(ui.link(function(e)  {sys.$params(arguments.length, 1); fnSel(Codes[math.rndi(arr.size(Codes))]);})
          .klass("link")
          .text(II("Random")))
        .add(Q("span").html("&nbsp;&nbsp;"))
        .add(ui.link(function(e)  {sys.$params(arguments.length, 1); modalBox.show(box,true);})
          .klass("link")
          .text(II("Select"))))
  ];
};






export  function mk(wg, url, tm)  {sys.$params(arguments.length, 3);
  wg
    .removeAll()
    .add(Q("hr"))
    .add(Q("table")
      .adds(up(wg, url, tm)))
    .add(Q("hr"));
};










export  function mkCode(wg, url, tm, code, Codes, fnSel)  {sys.$params(arguments.length, 6);
  wg
    .removeAll()
    .add(Q("hr"))
    .add(Q("table")
      .adds(up(wg, url, tm))
      .adds(down(wg, code, Codes, fnSel)))
    .add(Q("hr"));
};
