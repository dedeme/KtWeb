import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as menu from  "../libdm/menu.js";
import * as all from  "../data/all.js";
import * as year from  "../data/year.js";
import * as rann from  "../data/rann.js";

import * as okRc from  "../data/okRc.js";
import * as rpAll from  "../data/irpf/rpAll.js";
import * as rpCo from  "../data/irpf/rpCo.js";
import * as rpOpr from  "../data/irpf/rpOpr.js";
import * as rpBuy from  "../data/irpf/rpBuy.js";
import * as rpSale from  "../data/irpf/rpSale.js";
import * as cts from  "../cts.js";
import * as global from  "../global.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);


export  async  function mk(wg, yearOp)  {sys.$params(arguments.length, 2);
   const All =sys.$checkNull( await  all.request());
  const {dbKey, OksBase} = await  client.send({
    prg: cts.appName,
    source: "IrpfPg",
    rq: "idata"
  });
  global.dbKeyV[0] = dbKey;

  const rpYear =sys.$checkNull( !sys.asBool(yearOp) ? all.previousYearId(All) : yearOp[0]) ;

  const Lopts = [];
  const firstV = [true];
  for (const myear  of sys.$forObject( all.yearIds(All))) {
    if (firstV[0]) firstV[0] = false;
    else arr.push(Lopts,menu.separator());

    arr.push(Lopts,menu.toption(
      myear, myear, function()  {sys.$params(arguments.length, 0); mk(wg, [myear]);}
    ));
  }
  const menuWg =sys.$checkNull( menu.mk(Lopts, [], rpYear));

  const yOp =sys.$checkNull( dic.get(All, rpYear));
  if (!sys.asBool(yOp)) {
    ui.alert(i18n.fmt(II("Year %0 not found"), [rpYear]));
    arr.push(yOp, All[all.previousYearId(All)]);
  }
   const y =sys.$checkNull( yOp[0]);

  const Oks2 = []; 
  const Yoks = []; 
  for (const  ok  of sys.$forObject( OksBase))
    if (sys.$eq(sys.$slice(ok[okRc.date],null,4) , y)) arr.push(Yoks,ok);
    else arr.push(Oks2,ok);

  
   const [Yoks2,  rpIrpf] = year.irpf(y, Yoks);
   const Nicks =sys.$checkNull( dic.keys(rpIrpf[rpAll.Cos]));
  arr.filterIn(Nicks,function(n)  {sys.$params(arguments.length, 1);
     const repCo =sys.$checkNull( rpIrpf[rpAll.Cos][n]);
     return arr.size(repCo[rpCo.Operations]) > 1;
  });
  arr.sort(Nicks,function(n1, n2)  {sys.$params(arguments.length, 2);  return n1 < n2;});

   const Oks =sys.$checkNull( arr.concat([Oks2, Yoks2]));

  await updateOks(Oks);

  

  
   async  function setOk(button,  ok, value)  {sys.$params(arguments.length, 3);
    const ix =sys.$checkNull( arr.index(Oks,function( ok2)  {sys.$params(arguments.length, 1);  return okRc.eq(ok2,ok);}));
    if (sys.$neq(ix ,  -1)) arr.remove(Oks,ix);

    const causeOp = sys.$null( button.getAtt("title"));
    const causeV = [!sys.asBool(causeOp) ? "" : causeOp[0]];

    if (sys.$neq(value , cts.right)) {
      const causeOp =sys.$checkNull( ui.prompt(II("Annotation cause:"), causeV[0]));
      causeV[0] =sys.$checkNull( !sys.asBool(causeOp) ? causeV[0] : causeOp[0]);

      button.att("title", causeV[0]);
    }

    arr.push(Oks,okRc.mk(ok[okRc.nick], ok[okRc.date], ok[okRc.profits], value, causeV[0]));

    await updateOks(Oks);
  };

  

  
   function nicksTrs()  {sys.$params(arguments.length, 0);
    const Trs = [];
    for (const [i, n]  of sys.$forObject2( Nicks)) {
      if (sys.$eq(i % 8 , 0)) arr.push(Trs,Q("tr"));
      else arr.peek(Trs).add(Q("td").text("·"));
      arr.peek(Trs)
        .add(Q("td")
          .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); window.location.href = "#" + "co" + n;})
          .klass("link")
          .text(n)))
      ;
    }
     return Trs;
  };

  
   function coTrs(nick,  co)  {sys.$params(arguments.length, 2);
    const Trs = []; 

    
     function addOperation( op)  {sys.$params(arguments.length, 1);
      if (!sys.asBool(op[rpOpr.saleOp])) return;

      for (const  b  of sys.$forObject( op[rpOpr.Buys])) arr.push(Trs,Q("tr")
        .add(Q("td")
          .style("color:#801010")
          .text("A"))
        .add(Q("td")
          .text(time.toIso(b[rpBuy.date])))
        .add(Q("td")
          .klass("number2")
          .text(math.toIso(b[rpBuy.stocks], 0)))
        .add(Q("td")
          .klass("number")
          .text(math.toIso(b[rpBuy.value], 2)))
        .add(Q("td")
          .klass("number2")
          .text(math.toIso(b[rpBuy.expenses], 2)))
        .add(Q("td")
          .att("colspan", 7))
      );

       const s =sys.$checkNull( op[rpOpr.saleOp][0]);

      const fakeOk =sys.$checkNull( okRc.fromSale(nick, s));
      const okOp =sys.$checkNull( arr.find(Oks,function( ok)  {sys.$params(arguments.length, 1);  return okRc.eq(ok,fakeOk);}));
       const ok =sys.$checkNull( !sys.asBool(okOp) ? fakeOk : okOp[0]);
      const name =sys.$checkNull( okRc.mkId(ok));

      const btRight =sys.$checkNull( Q("input")
        .att("type", "radio")
        .att("name", name)
        .checked(sys.$eq(ok[okRc.ok] , cts.right)))
      ;
      const btOk =sys.$checkNull( Q("input")
        .att("type", "radio")
        .att("name", name)
        .att("title", sys.$eq(ok[okRc.ok] , cts.ok) ? ok[okRc.cause] : "")
        .checked(sys.$eq(ok[okRc.ok] , cts.ok)))
      ;
      const btWrong =sys.$checkNull( Q("input")
        .att("type", "radio")
        .att("name", name)
        .att("title", sys.$eq(ok[okRc.ok] , cts.wrong) ? ok[okRc.cause] : "")
        .checked(sys.$eq(ok[okRc.ok] , cts.wrong)))
      ;
      btRight.on("click", function(ev)  {sys.$params(arguments.length, 1); setOk(btRight, ok, cts.right);});
      btOk.on("click", function(ev)  {sys.$params(arguments.length, 1);
        btWrong.att("title", "");
        setOk(btOk, ok, cts.ok);
      });
      btWrong.on("click", function(ev)  {sys.$params(arguments.length, 1);
        btOk.att("title", "");
        setOk(btWrong, ok, cts.wrong);
      });

      arr.push(Trs,Q("tr")
        .add(Q("td")
          .text("T"))
        .add(Q("td")
          .text(time.toIso(s[rpSale.date])))
        .add(Q("td")
          .klass("number2")
          .text(math.toIso(s[rpSale.stocks], 0)))
        .add(Q("td")
          .klass("number")
          .text(math.toIso(s[rpSale.value], 2)))
        .add(Q("td")
          .klass("number2")
          .text(math.toIso(s[rpSale.expenses], 2)))
        .add(Q("td")
          .klass("number2")
          .text(math.toIso(s[rpSale.value], 2)))
        .add(Q("td")
          .style("color:#801010")
          .klass("number2")
          .text(math.toIso(s[rpSale.acquisition], 2)))
        .add(Q("td")
          .klass("number2")
          .text(s[rpSale.value] >= s[rpSale.acquisition]
            ? math.toIso(s[rpSale.value] - s[rpSale.acquisition], 2)
            : ""))
        .add(Q("td")
          .style("color:#801010")
          .klass("number2")
          .text(s[rpSale.value] <= s[rpSale.acquisition]
            ? math.toIso(s[rpSale.acquisition] - s[rpSale.value], 2)
            : ""))
        .add(Q("td")
          .klass("frame3")
          .add(btRight))
        .add(Q("td")
          .klass("frame")
          .add(btOk))
        .add(Q("td")
          .klass("frame4")
          .add(btWrong))
      );

      arr.push(Trs,Q("tr")
        .add(Q("td")
          .att("colspan", 12)
          .html("<hr>"))
      );
    };

    for (const op  of sys.$forObject( sys.$slice(co[rpCo.Operations],null, -1))) addOperation(op);

    arr.push(Trs,Q("tr")
      .add(Q("td")
        .att("colspan", 2))
      .add(Q("td")
        .klass("number2")
        .text(math.toIso(co[rpCo.stocks], 0)))
      .add(Q("td")
        .att("colspan", 2))
      .add(Q("td")
        .klass("number")
        .text(co[rpCo.transmissions] > 0 ? math.toIso(co[rpCo.transmissions], 2) : ""))
      .add(Q("td")
        .style("color:#801010")
        .klass("number")
        .text(co[rpCo.acquisitions] > 0 ? math.toIso(co[rpCo.acquisitions], 2) : ""))
      .add(Q("td")
        .klass("number")
        .text(co[rpCo.profits] > 0 ? math.toIso(co[rpCo.profits], 2) : ""))
      .add(Q("td")
        .style("color:#801010")
        .klass("number")
        .text(co[rpCo.losses] > 0 ? math.toIso(co[rpCo.losses], 2) : ""))
      .add(Q("td")
        .att("colspan", 3))
    );

     return Trs;
  };

  
   function Trs()  {sys.$params(arguments.length, 0);
    const Trs = []; 
    for (const [i, nick]  of sys.$forObject2( Nicks)) {
      if (i > 0)
        arr.push(Trs,Q("tr").add(Q("td").att("colspan", 2).html("<hr>")));

       const repCo =sys.$checkNull( rpIrpf[rpAll.Cos][nick]);
      arr.push(Trs,Q("tr")
        .add(Q("td")
          .att("id", "co" + nick)
          .style("vertical-align:top")
          .text(nick))
        .add(Q("td")
          .add(Q("table")
            .klass("border")
            .adds(coTrs(nick, repCo))))
      );
    }
     return Trs;
  };

  wg
    .removeAll()
    .add(menuWg)
    .add(Q("div")
      .klass("head")
      .text(II("Summary")))
    .add(Q("table")
      .klass("border")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td")
          .klass("header")
          .text(II("Profits")))
        .add(Q("td")
          .klass("header")
          .text(II("Losses"))))
      .add(Q("tr")
        .add(Q("td")
          .klass("number")
          .text(rpIrpf[rpAll.profits] > 0 ? math.toIso(rpIrpf[rpAll.profits], 2) : ""))
        .add(Q("td")
          .style("color:#801010")
          .klass("number")
          .text(rpIrpf[rpAll.losses] > 0 ? math.toIso(rpIrpf[rpAll.losses], 2) : ""))))
    .add(Q("div")
      .klass("head")
      .text(II("Annotations")))
    .add(Q("table")
      .klass("border")
      .att("align", "center")
      .adds(nicksTrs()))
    .add(Q("div").klass("separator"))
    .add(Q("table")
      .klass("border")
      .att("align", "center")
      .adds(Trs())
    )
  ;

};


 async  function updateOks(Oks)  {sys.$params(arguments.length, 1);
   const {dbKey} = await  client.send({
    prg: cts.appName,
    source: "IrpfPg",
    rq: "update",
    dbKey: global.dbKeyV[0],
    Oks:Oks
  });
  global.dbKeyV[0] = dbKey;
};
