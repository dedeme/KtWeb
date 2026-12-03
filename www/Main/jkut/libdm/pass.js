import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




const Q =sys.$checkNull( ui.q);






export  function mk(targetId)  {sys.$params(arguments.length, 1);
  const field =sys.$checkNull( ui.pass(targetId));
  const bt =sys.$checkNull( Q("div")
    .style("cursor:pointer;font-size:x-large")
    .text("\u26AA"))
  ;
  bt.on("click", function(ev)  {sys.$params(arguments.length, 1);
    if (sys.$eq(bt.getText() , "\u26AA")) {
      field.att("type", "text");
      bt.html("\u26AB");
    } else {
      field.att("type", "password");
      bt.html("\u26AA");
    }
  });

  const wg =sys.$checkNull( Q("table")
    .add(Q("tr")
      .add(Q("td").add(field))
      .add(Q("td").add(bt))))
  ;

   return {field:field, wg:wg};
};
