import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as menu from  "../libdm/menu.js";
import * as shoppingSelectorPg from  "../pgs/shoppingSelectorPg.js";
import * as shoppingListPg from  "../pgs/shoppingListPg.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
  
  const {dbKey,  Shops,  DDays,  Meals,  Stock} = await  client.send({
    prg: "Menus",
    source: "Shopping",
    rq: "idata"
  });

   function show(pg)  {sys.$params(arguments.length, 1);
    const body =sys.$checkNull( Q("div"));

    const menuWg =sys.$checkNull( menu.mk(
      [ menu.toption("selector", II("Selector"), function() {sys.$params(arguments.length, 0); show("selector");}),
        menu.separator(),
        menu.toption("list", II("List"), function() {sys.$params(arguments.length, 0); show("list");})
      ],
      [],
      pg
    ));

    if (sys.$eq(pg , "selector"))
      shoppingSelectorPg.mk(body, dbKey, DDays, Stock, function()  {sys.$params(arguments.length, 0); mk(wg);});
    else
      shoppingListPg.mk(body, Shops, DDays, Meals, Stock);

    wg
      .removeAll()
      .add(menuWg)
      .add(body)
    ;
  };

  show("selector");
};
