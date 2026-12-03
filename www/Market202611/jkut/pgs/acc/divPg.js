import * as arr from '../../_js/arr.js';import * as bytes from '../../_js/bytes.js';import * as storage from '../../_js/storage.js';import * as sys from '../../_js/sys.js';import * as client from '../../_js/client.js';import * as b64 from '../../_js/b64.js';import * as ui from '../../_js/ui.js';import * as js from '../../_js/js.js';import * as iter from '../../_js/iter.js';import * as math from '../../_js/math.js';import * as str from '../../_js/str.js';import * as timer from '../../_js/timer.js';import * as domo from '../../_js/domo.js';import * as dic from '../../_js/dic.js';import * as cryp from '../../_js/cryp.js';import * as time from '../../_js/time.js';




import * as modalBox from  "../../libdm/modalBox.js";
import * as div from  "../../data/div.js";
import * as cts from  "../../cts.js";
import * as i18n from  "../../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
   const {Divs, 
   Pf} 
  = await  client.send({
    prg: cts.appName,
    module: "Acc",
    source: "DivPg",
    rq: "idata"
  });
  const msgWait =sys.$checkNull( Q("div"));

  

  
   async  function update(ev)  {sys.$params(arguments.length, 1);
     const box =sys.$checkNull( modalBox.mk(
      Q("div")
        .add(Q("div")
          .style("text-align:center")
          .add(ui.img("wait2.gif").klass("frame"))),
      false
    ));
    msgWait
      .removeAll()
      .add(modalBox.mkWg(box));
    modalBox.show(box,true);

    await client.send({
      prg: cts.appName,
      module: "Acc",
      source: "DivPg",
      rq: "update"
    });

    modalBox.show(box,false);

    mk(wg);
  };

  


  const now =sys.$checkNull( time.toStr(time.now()));

  const Left = []; 
  for (const  d  of sys.$forObject( Divs)) if (d[div.discount] >= now) {
    const coStkOp =sys.$checkNull( arr.find(Pf,function(E)  {sys.$params(arguments.length, 1);  return sys.$eq(E[0] , d[div.nick]);}));
    if (!sys.asBool(!sys.asBool(coStkOp))) d[div.stocks] =sys.$checkNull( coStkOp[0][1]);
    arr.push(Left,d);
  }
  arr.sort(Left,function( d1,  d2)  {sys.$params(arguments.length, 2);
     return sys.$eq(d1[div.discount] , d2[div.discount])
      ? d1[div.nick] < d2[div.nick]
      : d1[div.discount] < d2[div.discount]
    ;}
  );

  const Right = []; 
  for (const  d  of sys.$forObject( Divs)) if (d[div.pay] >= now) {
    arr.push(Right,d);
  }
  arr.sort(Right,function( d1,  d2)  {sys.$params(arguments.length, 2);
     return sys.$eq(d1[div.pay] , d2[div.pay])
      ? d1[div.nick] < d2[div.nick]
      : d1[div.pay] < d2[div.pay]
    ;}
  );

  const lsz =sys.$checkNull( arr.size(Left));
  const rsz =sys.$checkNull( arr.size(Right));
  const n =sys.$checkNull( lsz > rsz ? lsz : rsz);
  const RowsMd = []; 
  for (let i = 0;i < n; ++i) {
    const E = []; 
    if (i < lsz) arr.push(E,[Left[i]]);
    else arr.push(E,[]);
    if (i < rsz) arr.push(E,[Right[i]]);
    else arr.push(E,[]);
    arr.push(RowsMd,E);
  }

  wg
    .removeAll()
    .add(Q("div")
      .style("text-align:center")
      .add(ui.link(update)
        .klass("link")
        .text(II("Update"))))
    .add(Q("div")
      .klass("separator"))
    .add(Q("table")
      .att("align", "center")
      .klass("home")
      .add(Q("tr")
        .add(Q("td")
          .klass("head")
          .att("colspan", 5)
          .text(II("Discount")))
        .add(Q("td")
          .klass("separator"))
        .add(Q("td")
          .klass("head")
          .att("colspan", 5)
          .text(II("Pay"))))
      .add(Q("tr")
        .add(Q("td")
          .klass("head")
          .text(II("Co.")))
        .add(Q("td")
          .klass("head")
          .text(II("Date")))
        .add(Q("td")
          .klass("head")
          .text(II("€/Stk.")))
        .add(Q("td")
          .klass("head")
          .text(II("Stocks")))
        .add(Q("td")
          .klass("head")
          .text(II("Total")))
        .add(Q("td")
          .klass("separator"))
        .add(Q("td")
          .klass("head")
          .text(II("Co.")))
        .add(Q("td")
          .klass("head")
          .text(II("Date")))
        .add(Q("td")
          .klass("head")
          .text(II("€/Stk.")))
        .add(Q("td")
          .klass("head")
          .text(II("Stocks")))
        .add(Q("td")
          .klass("head")
          .text(II("Total"))))
    .adds(arr.map(RowsMd,mkRow)))
    .add(msgWait)
  ;
};


 function mkRow(RowMd)  {sys.$params(arguments.length, 1);
  const Tds = []; 
  if (!sys.asBool(RowMd[0])) {
    arr.push(Tds,Q("td").klass("nick").html("&nbsp;&nbsp;&nbsp;"));
    arr.push(Tds,Q("td").klass("number2").html("&nbsp"));
    arr.push(Tds,Q("td").klass("number2").html("&nbsp"));
    arr.push(Tds,Q("td").klass("number").html("&nbsp"));
    arr.push(Tds,Q("td").klass("number2").html("&nbsp"));
  } else {
     const d =sys.$checkNull( RowMd[0][0]);
    const vals =sys.$checkNull( d[div.stocks] > 0 ? "250, 220, 220" : "250, 250, 250");
    const sty = "background-color: rgb(" + vals + ")";
     function td(klass)  {sys.$params(arguments.length, 1);  return Q("td").klass(klass).style(sty);};

    arr.push(Tds,Q("td").klass("nick").text(d[div.nick]));
    arr.push(Tds,td("number2").text(time.toIso(time.fromStr(d[div.discount])[0])));
    arr.push(Tds,td("number2").text(math.toIso(d[div.income], 4)));
    arr.push(Tds,td("number").text(math.toIso(d[div.stocks], 0)));
    arr.push(Tds,td("number2").text(math.toIso(d[div.stocks] * d[div.income], 2)));
  }

  arr.push(Tds,Q("td").klass("separator"));

  if (!sys.asBool(RowMd[1])) {
    arr.push(Tds,Q("td").klass("nick").html("&nbsp;&nbsp;&nbsp;"));
    arr.push(Tds,Q("td").klass("number2").html("&nbsp"));
    arr.push(Tds,Q("td").klass("number2").html("&nbsp"));
    arr.push(Tds,Q("td").klass("number").html("&nbsp"));
    arr.push(Tds,Q("td").klass("number2").html("&nbsp"));
  } else {
     const d =sys.$checkNull( RowMd[1][0]);
    const vals =sys.$checkNull( d[div.stocks] > 0 ? "220, 220, 250" : "250, 250, 250");
    const sty = "background-color: rgb(" + vals + ")";
     function td(klass)  {sys.$params(arguments.length, 1);  return Q("td").klass(klass).style(sty);};

    arr.push(Tds,Q("td").klass("nick").text(d[div.nick]));
    arr.push(Tds,td("number2").text(time.toIso(time.fromStr(d[div.pay])[0])));
    arr.push(Tds,td("number2").text(math.toIso(d[div.income], 4)));
    arr.push(Tds,td("number").text(math.toIso(d[div.stocks], 0)));
    arr.push(Tds,td("number2").text(math.toIso(d[div.stocks] * d[div.income], 2)));
  }

   return Q("tr").adds(Tds);
};
