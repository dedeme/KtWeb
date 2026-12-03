import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';




import * as menu from  "./libdm/menu.js";
import * as msgPg from  "./pgs/msgPg.js";
import * as leaguePg from  "./pgs/leaguePg.js";
import * as league2Pg from  "./pgs/league2Pg.js";
import * as gamePg from  "./pgs/gamePg.js";
import * as cts from  "./cts.js";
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
  const page =sys.$checkNull( !sys.asBool(Url) || !sys.asBool(arr.any(["league2", "game"], function(e)  {sys.$params(arguments.length, 1);  return sys.$eq(e , Url[0]);}))
    ? "league"
    : Url[0])
  ;

  const menuWg =sys.$checkNull( menu.mk(
    [ menu.tlink("league", II("League")),
      menu.separator(),
      menu.tlink("league2", II("League 2")),
      menu.separator(),
      menu.tlink("game", II("Game"))
    ],
    [],
    page
  ));

  const body =sys.$checkNull( Q("div"));
  switch (page) {
    case "league2":{ league2Pg.mk(body);break;}
    case "game":{ gamePg.mk(body);break;}
    default:{ leaguePg.mk(body);}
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
