import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';




import * as menu from  "./libdm/menu.js";
import * as cts from  "./cts.js";
import * as msgPg from  "./pgs/msgPg.js";
import * as dietHub from  "./pgs/dietHub.js";
import * as mealsPg from  "./pgs/mealsPg.js";
import * as shoppingHub from  "./pgs/shoppingHub.js";
import * as shopsPg from  "./pgs/shopsPg.js";
import * as i18n from  "./i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);


 async  function mk(wg)  {sys.$params(arguments.length, 1);
  const ok =sys.$checkNull( await  client.connect());
  if (!sys.asBool(ok)) {
    ui.alert(II("Session is closed.\nAuthenticating from Main."));
    window.location.assign("http://" + window.location.host + "/Main");
    return;
  }

  
   const {lang} = await  client.send({
    prg: "Main", 
    source: "Main",
    rq: "lang"
  });
  if (sys.$eq(lang , "en")) i18n.en();

  

  

   const Url =sys.$checkNull( ui.url());
  const page =sys.$checkNull( !sys.asBool(Url)
    ? "diet"
    :(  
      sys.$eq(Url[0],"diet")|| sys.$eq(Url[0],"menus")|| sys.$eq(Url[0],"shopping")|| sys.$eq(Url[0],"shops")? Url[0]:
       "diet"
      ))
  ;
  const menuWg =sys.$checkNull( menu.mk(
    [ menu.tlink("diet", II("Diet")),
      menu.separator(),
      menu.tlink("menus", II("Menus")),
      menu.separator(),
      menu.tlink("shopping", II("Shopping"))
    ],
    [ menu.tlink("shops", II("Shops"))],
    page
  ));

  const body =sys.$checkNull( Q("div"));

  switch (page) {
    case "diet":{ dietHub.mk(body);break;}
    case "menus":{ mealsPg.mk(body);break;}
    case "shopping":{ shoppingHub.mk(body);break;}
    case "shops":{ shopsPg.mk(body);break;}
    default:{ dietHub.mk(body);}
  }

  wg
    .removeAll()
    .add(menuWg)
    .add(body)
  ;
};



const wg =sys.$checkNull( Q("div"));


client.init(true, "KtWeb", function(isExpired)  {sys.$params(arguments.length, 1);
  const message =sys.$checkNull( isExpired
    ? II("Session is expired.")
    : II("Data base is out of date."))
  ;
  const msgWg =sys.$checkNull( Q("div"));
  msgPg.mk(msgWg, message, true);
  Q("@body")
    .removeAll()
    .add(msgWg)
    .add(cts.foot)
  ;
});

Q("@body")
  .removeAll()
  .add(wg)
  .add(cts.foot)
;

mk(wg);
