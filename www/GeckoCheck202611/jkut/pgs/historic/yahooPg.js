import * as arr from '../../_js/arr.js';import * as bytes from '../../_js/bytes.js';import * as storage from '../../_js/storage.js';import * as sys from '../../_js/sys.js';import * as client from '../../_js/client.js';import * as b64 from '../../_js/b64.js';import * as ui from '../../_js/ui.js';import * as js from '../../_js/js.js';import * as iter from '../../_js/iter.js';import * as math from '../../_js/math.js';import * as str from '../../_js/str.js';import * as timer from '../../_js/timer.js';import * as domo from '../../_js/domo.js';import * as dic from '../../_js/dic.js';import * as cryp from '../../_js/cryp.js';import * as time from '../../_js/time.js';




import * as head1 from  "../../wgs/head1.js";
import * as head2 from  "../../wgs/head2.js";
import * as menuWg from  "../../wgs/menuWg.js";
import * as errorWg from  "../../wgs/errorWg.js";
import * as resultWg from  "../../wgs/resultWg.js";
import * as cts from  "../../cts.js";
import * as i18n from  "../../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
    const {Codes} = await  client.send({
    prg: cts.appName,
    source: "historicYahoo",
    rq: "codes"
  });

  const code =sys.$checkNull( Codes[math.rndi(arr.size(Codes))]);

  
   async  function show(code, menuSel)  {sys.$params(arguments.length, 2);
    const body =sys.$checkNull( Q("div"));
    head1.mk(wg, body, II("Historic Quotes"));

    
    const {url, tm, result} = await  client.send({
      prg: cts.appName,
      source: "historicYahoo",
      rq: menuSel,
      code:code
    });

    const head =sys.$checkNull( Q("div"));
    const menuDiv =sys.$checkNull( Q("div"));
    const resultDiv =sys.$checkNull( Q("div"));

    body
      .removeAll()
      .add(head)
      .add(menuDiv)
      .add(resultDiv)
    ;

    head2.mkCode(head, url, tm, code, Codes, function(code)  {sys.$params(arguments.length, 1); show(code, menuSel);});

    menuWg.mk(menuDiv, menuSel, function(sel)  {sys.$params(arguments.length, 1); show(code, sel);});

    switch (menuSel) {
      case "result":{ {
        if (result[1]) {
           const {Qs, Ws} = result[0];
          resultWg.mk(resultDiv, Ws,
            arr.join(arr.map(Qs,function( E)  {sys.$params(arguments.length, 1);  return "[" + arr.join(E,", ") + "]";}), "\n")
          );
        } else {
          errorWg.mk(resultDiv, result[0]);
        }
      }break;}
      default:{ {
        if (sys.$eq(result , ""))
          errorWg.mk(resultDiv, II("Page can not be read"));
        else
          resultWg.mk(resultDiv, [], result);
      }}
    }

  };

  show(code, "result");
};
