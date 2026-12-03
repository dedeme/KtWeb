import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';




import * as vmenu from  "./libdm/vmenu.js";
import * as msgPg from  "./pgs/msgPg.js";
import * as summaryPg from  "./pgs/summaryPg.js";
import * as groupPg from  "./pgs/groupPg.js";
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

    const {Groups} = await  client.send({
    prg: cts.appName,
    source: "MainPg",
    rq: "idata"
  });
  arr.sort(Groups,function(m1, m2)  {sys.$params(arguments.length, 2);  return m1 < m2;});

   const Url =sys.$checkNull( ui.url());
  const group =sys.$checkNull( !sys.asBool(Url) || (!sys.asBool(arr.any(Groups,function(n)  {sys.$params(arguments.length, 1);  return sys.$eq(n , Url[0]);})))
    ? "summary"
    : Url[0])
  ;
  if (sys.$neq(group , "summary")) {
    if (arr.size(Url) < 2 || !sys.asBool(arr.any(cts.Invs, function(i)  {sys.$params(arguments.length, 1);  return sys.$eq(i , Url[1]);})))
      window.location.href = "?" + Url[0] + "&" + cts.Invs[0] + "&" + cts.Pages[0];
    if (arr.size(Url) < 3 || !sys.asBool(arr.any(cts.Pages, function(p)  {sys.$params(arguments.length, 1);  return sys.$eq(p , Url[2]);})))
      window.location.href = "?" + Url[0] + "&" + Url[1] + "&" + cts.Pages[0];
  }
  const urlRest =sys.$checkNull( sys.$eq(group , "summary")
    ? "&" + cts.Invs[0] + "&" + cts.Pages[0]
    : "&" + Url[1] + "&" + Url[2])
  ;

  const Opts = [
    vmenu.title(II("Investors")),
    vmenu.separator(),
    vmenu.link("summary", II("Summary"), "?summary"),
    vmenu.separator()
  ];
  for (const nm  of sys.$forObject( Groups))
    arr.push(Opts,vmenu.link(nm, nm, "?" + nm + urlRest));
  const menuWg =sys.$checkNull( vmenu.mk(Opts, group));

  const body =sys.$checkNull( Q("div"));
  switch (group) {
    case "summary":{ summaryPg.mk(body);break;}
    default:{ groupPg.mk(body, group);}
  }

  wg
    .removeAll()
    .add(Q("table")
      .klass("main")
      .add(Q("tr")
        .add(Q("td")
          .style("width:5px;vertical-align:top")
          .add(menuWg))
        .add(Q("td")
          .style("vertical-align:top")
          .add(body))))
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
