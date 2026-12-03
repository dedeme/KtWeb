import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';




import * as menu from  "./libdm/menu.js";
import * as msgPg from  "./pgs/msgPg.js";
import * as summaryPg from  "./pgs/summaryPg.js";
import * as topsPg from  "./pgs/topsPg.js";
import * as resultsPg from  "./pgs/resultsPg.js";
import * as ranksPg from  "./pgs/ranksPg.js";
import * as mapsPg from  "./pgs/mapsPg.js";
import * as cardPg from  "./pgs/cardPg.js";
import * as logPg from  "./pgs/logPg.js";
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

  const {datesInPeriod, initialCapital, evalSteps, ydays} = await  client.send({
    prg: cts.appName,
    source: "MainPg",
    rq: "idata"
  });
  cts.datesInPeriodV[0] = datesInPeriod;
  cts.initialCapitalV[0] = initialCapital;
  cts.evalStepsV[0] = evalSteps;
  cts.ydaysV[0] = ydays;

   const Url =sys.$checkNull( ui.url());
  const page =sys.$checkNull( !sys.asBool(Url) ? "summary" : Url[0]);

  const optV = [page];

  const optSummaryV = ["summary"];
  const optTopsV = ["tops"];
  const optResultsV = ["results"];
  const optRanksV = ["ranks"];
  const optMapsV = ["maps"];
  const optCardV = ["card"];

  if (arr.size(Url) > 1) {
    optV[0] += "&" + Url[1];
    optSummaryV[0] += "&" + Url[1];
    optTopsV[0] += "&" + Url[1];
    optResultsV[0] += "&" + Url[1];
    optRanksV[0] += "&" + Url[1];
    optMapsV[0] += "&" + Url[1];
    optCardV[0] += "&" + Url[1];
  }
  if (arr.size(Url) > 2) {
    optV[0] += "&" + Url[2];
    optSummaryV[0] += "&" + Url[2];
    optTopsV[0] += "&" + Url[2];
    optResultsV[0] += "&" + Url[2];
    optRanksV[0] += "&" + Url[2];
    optMapsV[0] += "&" + Url[2];
    optCardV[0] += "&" + Url[2];
  }
  if (arr.size(Url) > 3) {
    optV[0] += "&" + Url[3];
    optSummaryV[0] += "&" + Url[3];
    optTopsV[0] += "&" + Url[3];
    optResultsV[0] += "&" + Url[3];
    optRanksV[0] += "&" + Url[3];
    optMapsV[0] += "&" + Url[3];
    optCardV[0] += "&" + Url[3];
  }

  

  const Lopts = [
    menu.tlink(optSummaryV[0], II("Summary")),
    menu.separator(),
    menu.tlink(optTopsV[0], II("Tops")),
    menu.separator2(),
    menu.tlink(optResultsV[0], II("Results")),
    menu.separator(),
    menu.tlink(optRanksV[0], II("Ranks")),
    menu.separator(),
    menu.tlink(optMapsV[0], II("Hot Maps")),
    menu.separator2(),
    menu.tlink(optCardV[0], II("Card"))
  ];
  const Ropts = [
    menu.tlink("log", II("Log"))
  ];
  const menuWg =sys.$checkNull( menu.mk(Lopts, Ropts, optV[0]));

  const body =sys.$checkNull( Q("div"));

  wg
    .removeAll()
    .add(menuWg)
    .add(body)
  ;

  switch (page) {
    case "summary":{ summaryPg.mk(body);break;}
    case "tops":{ topsPg.mk(body);break;}
    case "results":{ resultsPg.mk(body);break;}
    case "ranks":{ ranksPg.mk(body);break;}
    case "maps":{ mapsPg.mk(body);break;}
    case "card":{ cardPg.mk(body);break;}

    case "log":{ logPg.mk(body);break;}
    default:{ window.location.assign("?");}
  }

};



const wg =sys.$checkNull( Q("div"));


client.init(true, "KtWeb", function(isExpired)  {sys.$params(arguments.length, 1);
  const msg =sys.$checkNull( isExpired
    ? II("Session is expired.")
    : II("Data base is out of date."))
  ;
  const msgWg =sys.$checkNull( Q("div"));
  msgPg.mk(msgWg, msg, true);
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
