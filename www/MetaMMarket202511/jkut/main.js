import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';




import * as menu from  "./libdm/menu.js";
import * as cts from  "./cts.js";
import * as msgPg from  "./pgs/msgPg.js";
import * as logPg from  "./pgs/logPg.js";
import * as dataPg from  "./pgs/dataPg.js";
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
    ? cts.b3
    :(  
        sys.$eq(Url[0],cts.b3)|| sys.$eq(Url[0],cts.b7)|| sys.$eq(Url[0],cts.all)|| sys.$eq(Url[0],cts.hb3)|| sys.$eq(Url[0],cts.hb7)|| sys.$eq(Url[0],cts.hall)||
        sys.$eq(Url[0],"log")? Url[0]:
         cts.b3
      ));
  const page2 =sys.$checkNull( arr.size(Url) > 1 ? Url[1] : "");

  const menuWg =sys.$checkNull( menu.mk(
    [ menu.tlink(cts.b3 + "&" + page2, II("Best 3")),
      menu.separator(),
      menu.tlink(cts.b7 + "&" + page2, II("Best 7")),
      menu.separator(),
      menu.tlink(cts.all + "&" + page2, II("All")),
      menu.separator2(),
      menu.mkEntry([], Q("span").text(II("Historic") + ": ")),
      menu.tlink(cts.hb3 + "&" + page2, II("Best 3")),
      menu.separator(),
      menu.tlink(cts.hb7 + "&" + page2, II("Best 7")),
      menu.separator(),
      menu.tlink(cts.hall + "&" + page2, II("All"))
    ],
    [ menu.tlink("log", II("Log"))],
    page + "&" + page2
  ));

  const body =sys.$checkNull( Q("div"));

  switch (page) {
    case "log":{ logPg.mk(body);break;}
    default:{ dataPg.mk(body, page);}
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
  .add(ui.upTop("up"))
;

mk(wg);
