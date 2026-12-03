import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);






export  function mk(creationDate, profits, profitsRatio)  {sys.$params(arguments.length, 3);
   return Q("table")
      .att("align", "center")
      .klass("border flat")
      .add(Q("tr")
        .add(Q("td")
          .klass("rhead")
            .text(II("Creation:")))
        .add(Q("td")
          .klass("rframe")
          .text(time.toIso(time.fromStr(creationDate)[0]))))
      .add(Q("tr")
        .add(Q("td")
          .klass("rhead")
            .text(" "))
        .add(Q("td")
          .klass("rframe")
          .text(" ")))
      .add(Q("tr")
        .add(Q("td")
          .klass("rhead")
            .text(II("Amount:")))
        .add(Q("td")
          .klass("rframe")
          .text(math.toIso(profits, 2))))
      .add(Q("tr")
        .add(Q("td")
          .klass("rhead")
            .text(II("Year %:")))
        .add(Q("td")
          .klass("rframe")
          .text(math.toIso(profitsRatio * 100, 2))))
  ;
};
