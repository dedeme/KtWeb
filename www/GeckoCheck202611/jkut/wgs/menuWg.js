import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as menu from  "../libdm/menu.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);






export  function mk(wg, sel, fnSel)  {sys.$params(arguments.length, 3);
  wg
    .removeAll()
    .add(menu.mk(
        [ menu.toption("result", II("Result"), function() {sys.$params(arguments.length, 0);  return fnSel("result");}),
          menu.separator(),
          menu.toption("page", II("Page"), function() {sys.$params(arguments.length, 0);  return fnSel("page");})
        ],
        [ menu.tlink("", II("Home")) ],
        sel
      ))
  ;
};
