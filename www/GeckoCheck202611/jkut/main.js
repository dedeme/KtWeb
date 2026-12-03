import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';




import * as cts from  "./cts.js";
import * as msgPg from  "./pgs/msgPg.js";
import *  as  currentBmaniaPg from  "./pgs/current/bmaniaPg.js";
import *  as  currentBymPg from  "./pgs/current/bymPg.js";
import *  as  currentIberbPg from  "./pgs/current/iberbPg.js";
import *  as  dailyBymPg from  "./pgs/daily/bymPg.js";
import *  as  dailyElespPg from  "./pgs/daily/elespPg.js";
import *  as  dailyPcbPg from  "./pgs/daily/pcbPg.js";
import *  as  divBymPg from  "./pgs/div/bymPg.js";
import *  as  fiAuctionsPg from  "./pgs/fi/auctionsPg.js";
import *  as  fiBymPg from  "./pgs/fi/bymPg.js";
import *  as  historicBymPg from  "./pgs/historic/bymPg.js";
import *  as  historicExpPg from  "./pgs/historic/expPg.js";
import *  as  historicPcbPg from  "./pgs/historic/pcbPg.js";
import *  as  historicYahooPg from  "./pgs/historic/yahooPg.js";
import *  as  ixsIbexPg from  "./pgs/ixs/ibexPg.js";
import *  as  ixsIbexCosPg from  "./pgs/ixs/ibexCosPg.js";
import *  as  ixsIxsIPg from  "./pgs/ixs/ixsIPg.js";
import *  as  ixsIxsEPg from  "./pgs/ixs/ixsEPg.js";
import *  as  qcoBsmksPg from  "./pgs/qco/bsmksPg.js";
import *  as  qcoBymPg from  "./pgs/qco/bymPg.js";
import *  as  qcoPcbPg from  "./pgs/qco/pcbPg.js";
import *  as  testSimplePg from  "./pgs/test/simplePg.js";
import *  as  testClickPg from  "./pgs/test/clickPg.js";
import *  as  testJavascriptPg from  "./pgs/test/javascriptPg.js";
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
  if (!sys.asBool(!sys.asBool(Url))) switch (Url[0]) {
    case "current-bmania":{ {
      currentBmaniaPg.mk(wg);
      return;
    }break;}
    case "current-bym":{ {
      currentBymPg.mk(wg);
      return;
    }break;}
    case "current-iberb":{ {
      currentIberbPg.mk(wg);
      return;
    }break;}
    case "daily-bym":{ {
      dailyBymPg.mk(wg);
      return;
    }break;}
    case "daily-elesp":{ {
      dailyElespPg.mk(wg);
      return;
    }break;}
    case "daily-pcb":{ {
      dailyPcbPg.mk(wg);
      return;
    }break;}
    case "div-bym":{ {
      divBymPg.mk(wg);
      return;
    }break;}
    case "fi-auctions":{ {
      fiAuctionsPg.mk(wg);
      return;
    }break;}
    case "fi-bym":{ {
      fiBymPg.mk(wg);
      return;
    }break;}
    case "historic-bym":{ {
      historicBymPg.mk(wg);
      return;
    }break;}
    case "historic-exp":{ {
      historicExpPg.mk(wg);
      return;
    }break;}
    case "historic-pcb":{ {
      historicPcbPg.mk(wg);
      return;
    }break;}
    case "historic-yahoo":{ {
      historicYahooPg.mk(wg);
      return;
    }break;}
    case "ixs-ibex":{ {
      ixsIbexPg.mk(wg);
      return;
    }break;}
    case "ixs-ibexCos":{ {
      ixsIbexCosPg.mk(wg);
      return;
    }break;}
    case "ixs-ixsI":{ {
      ixsIxsIPg.mk(wg);
      return;
    }break;}
    case "ixs-ixsE":{ {
      ixsIxsEPg.mk(wg);
      return;
    }break;}
    case "qco-bsmks":{ {
      qcoBsmksPg.mk(wg);
      return;
    }break;}
    case "qco-bym":{ {
      qcoBymPg.mk(wg);
      return;
    }break;}
    case "qco-pcb":{ {
      qcoPcbPg.mk(wg);
      return;
    }break;}
    case "TEST-simple":{ {
      testSimplePg.mk(wg);
      return;
    }break;}
    case "TEST-click":{ {
      testClickPg.mk(wg);
      return;
    }break;}
    case "TEST-javascript":{ {
      testJavascriptPg.mk(wg);
      return;
    }break;}
  }
  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .text(II("Geckodriver check")))
    .add(Q("table")
      .att("align", "center")
      .add(Q("tr").add(Q("td").att("colspan", 6).html("<hr>")))
      .add(Q("tr")
        .add(Q("td")
          .att("colspan", 2)
          .style("width:200px")
          .html("<b>" + "current" + "</b>"))
        .add(Q("td")
          .att("colspan", 2)
          .style("width:200px")
          .html("<b>" + "daily" + "</b>"))
        .add(Q("td")
          .att("colspan", 2)
          .style("width:200px")
          .html("<b>" + "div" + "</b>")))
      .add(Q("tr")
        .add(Q("td")
          .style("width:10px"))
        .add(Q("td")
          .style("vertical-align:top")
          .add(Q("table")
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?current-bmania")
                .text("bmania"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?current-bym")
                .text("bym"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?current-iberb")
                .text("iberb"))))))
        .add(Q("td")
          .style("width:10px"))
        .add(Q("td")
          .style("vertical-align:top")
          .add(Q("table")
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?daily-bym")
                .text("bym"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?daily-elesp")
                .text("elesp"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?daily-pcb")
                .text("pcb"))))))
        .add(Q("td")
          .style("width:10px"))
        .add(Q("td")
          .style("vertical-align:top")
          .add(Q("table")
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?div-bym")
                .text("bym")))))))
      .add(Q("tr").add(Q("td").att("colspan", 6).html("<hr>")))
      .add(Q("tr")
        .add(Q("td")
          .att("colspan", 2)
          .html("<b>" + "fi" + "</b>"))
        .add(Q("td")
          .att("colspan", 2)
          .html("<b>" + "historic" + "</b>"))
        .add(Q("td")
          .att("colspan", 2)
          .html("<b>" + "ixs" + "</b>")))
      .add(Q("tr")
        .add(Q("td")
          .style("width:10px"))
        .add(Q("td")
          .style("vertical-align:top")
          .add(Q("table")
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?fi-auctions")
                .text("auctions"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?fi-bym")
                .text("bym"))))))
        .add(Q("td")
          .style("width:10px"))
        .add(Q("td")
          .style("vertical-align:top")
          .add(Q("table")
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?historic-bym")
                .text("bym"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?historic-exp")
                .text("exp"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?historic-pcb")
                .text("pcb"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?historic-yahoo")
                .text("yahoo"))))))
        .add(Q("td")
          .style("width:10px"))
        .add(Q("td")
          .style("vertical-align:top")
          .add(Q("table")
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?ixs-ibex")
                .text("ibex"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?ixs-ibexCos")
                .text("ibexCos"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?ixs-ixsI")
                .text("ixsI"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?ixs-ixsE")
                .text("ixsE")))))))
      .add(Q("tr").add(Q("td").att("colspan", 6).html("<hr>")))
      .add(Q("tr")
        .add(Q("td")
          .att("colspan", 2)
          .html("<b>" + "qco" + "</b>"))
        .add(Q("td")
          .att("colspan", 2))
        .add(Q("td")
          .att("colspan", 2)
          .html("<b>" + "TEST" + "</b>")))
      .add(Q("tr")
        .add(Q("td")
          .style("width:10px"))
        .add(Q("td")
          .style("vertical-align:top")
          .add(Q("table")
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?qco-bsmks")
                .text("bsmks"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?qco-bym")
                .text("bym"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?qco-pcb")
                .text("pcb"))))))
        .add(Q("td")
          .style("width:10px"))
        .add(Q("td"))
        .add(Q("td")
          .style("width:10px"))
        .add(Q("td")
          .style("vertical-align:top")
          .add(Q("table")
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?TEST-simple")
                .text("simple"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?TEST-click")
                .text("click"))))
            .add(Q("tr").add(Q("td")
              .add(Q("a")
                .att("href", "?TEST-javascript")
                .text("javascript")))))))
      .add(Q("tr").add(Q("td").att("colspan", 6).html("<hr>"))))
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
