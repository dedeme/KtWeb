import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as menu from  "../libdm/menu.js";
import * as upd from  "../data/upd.js";
import * as balancePg from  "../pgs/balancePg.js";
import * as profitsPg from  "../pgs/profitsPg.js";
import * as ordersPg from  "../pgs/ordersPg.js";
import * as hbalancePg from  "../pgs/hbalancePg.js";
import * as hprofitsPg from  "../pgs/hprofitsPg.js";
import * as hordersPg from  "../pgs/hordersPg.js";
import * as i18n from  "../i18n.js";
import * as cts from  "../cts.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);






export  async  function mk(wg, system)  {sys.$params(arguments.length, 2);
   const Url =sys.$checkNull( ui.url());
  const page =sys.$checkNull( arr.size(Url) > 1
    ?(  
        sys.$eq(Url[1],"balance")|| sys.$eq(Url[1],"profits")|| sys.$eq(Url[1],"orders")? Url[1]:
         "profits"
      )
    : "profits")
  ;

  
  
  
  
  
  
  
   const {Dates, up, cs} = await  client.send({
    prg: cts.appName,
    source: "DataPg",
    rq: system
  });

  const menuWg =sys.$checkNull( menu.mk(
    [ menu.mkEntry([], Q("span").text(time.toIso(time.fromStr(arr.peek(Dates))[0]))),
      menu.separator2(),
      menu.tlink(system + "&balance", II("Balance")),
      menu.separator(),
      menu.tlink(system + "&profits", II("Profits")),
      menu.separator(),
      menu.tlink(system + "&orders", II("Orders"))
    ],
    [],
    system + "&" + page
  ));

  const body =sys.$checkNull( Q("div"));

  switch (page) {
    case "balance":{ switch (system) {
        case "b3": case "b7": case "all" :{ balancePg.mk(body, up);break;}
        default:{ hbalancePg.mk(body, up);}
      }break;}
    case "profits":{ switch (system) {
        case "b3": case "b7": case "all" :{ profitsPg.mk(body, Dates, up);break;}
        default:{ hprofitsPg.mk(body, Dates, up, cs);}
      }break;}
    default:{ switch (system) {
        case "b3": case "b7": case "all" :{ordersPg.mk(body, arr.peek(Dates), up);break;}
        default:{ hordersPg.mk(body, Dates, up, cs);}
      }}
  }

  wg
    .removeAll()
    .add(menuWg)
    .add(body)
  ;
};
