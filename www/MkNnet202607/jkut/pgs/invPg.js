import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as menu from  "../libdm/menu.js";
import * as accPg from  "../pgs/accPg.js";
import * as chartsPg from  "../pgs/chartsPg.js";
import * as historicPg from  "../pgs/historicPg.js";
import * as cosPg from  "../pgs/cosPg.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);






export  function mk(wg, type, nInputs)  {sys.$params(arguments.length, 3);
   const Url =sys.$checkNull( ui.url());
  const inv =sys.$checkNull( math.fromStr(Url[1])[0]);
  const page =sys.$checkNull( Url[2]);

   const Pages = [
    II("Accounting"),
    II("Charts"),
    II("Historic"),
    II("Companies")
  ];
   const Lopts = [];
  for (const [i, p]  of sys.$forObject2( cts.Pages)) {
    arr.push(Lopts,menu.tlink(
      Url[0] + "&" + Url[1] + "&" + p, Pages[i]
    ));
    arr.push(Lopts,menu.separator());
  }

  const body =sys.$checkNull( Q("div"));
  switch (page) {
    case "charts":{ chartsPg.mk(body, type, nInputs, inv);break;}
    case "historic":{ historicPg.mk(body, type, nInputs, inv);break;}
    case "companies":{ cosPg.mk(body, type, nInputs, inv);break;}
    default:{ accPg.mk(body, type, nInputs, inv);}
  }

  wg
    .removeAll()
    .add(menu.mk(sys.$slice(Lopts,null, -1), [], arr.join(Url,"&")))
    .add(body)
  ;


};
