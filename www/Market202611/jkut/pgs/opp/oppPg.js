import * as arr from '../../_js/arr.js';import * as bytes from '../../_js/bytes.js';import * as storage from '../../_js/storage.js';import * as sys from '../../_js/sys.js';import * as client from '../../_js/client.js';import * as b64 from '../../_js/b64.js';import * as ui from '../../_js/ui.js';import * as js from '../../_js/js.js';import * as iter from '../../_js/iter.js';import * as math from '../../_js/math.js';import * as str from '../../_js/str.js';import * as timer from '../../_js/timer.js';import * as domo from '../../_js/domo.js';import * as dic from '../../_js/dic.js';import * as cryp from '../../_js/cryp.js';import * as time from '../../_js/time.js';




import * as menu from  "../../libdm/menu.js";
import * as dmenu from  "../../wgs/dmenu.js";
import * as chartsPg from  "../../pgs/opp/chartsPg.js";
import * as listPg from  "../../pgs/opp/listPg.js";
import * as i18n from  "../../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);






export  function mk(wg, dbMenu, LcPath)  {sys.$params(arguments.length, 3);
  const mSel =sys.$checkNull( !sys.asBool(LcPath) ? "charts" : LcPath[0]);

  

  

  const Lopts = [
    dmenu.mkHiddenButton(dbMenu),
    menu.separator2(),
    menu.tlink("opp&charts", II("Charts")),
    menu.separator(),
    menu.tlink("opp&list", II("List"))
  ];
  dmenu.setDownMenu(dbMenu, menu.mk(Lopts, [], "opp&" + mSel));

  switch (mSel) {
    case "charts":{ chartsPg.mk(wg);break;}
    default:{ listPg.mk(wg);}
  }
};
