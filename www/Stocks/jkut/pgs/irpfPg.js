import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as datePicker from  "../libdm/datePicker.js";
import * as menu from  "../libdm/menu.js";
import * as modalBox from  "../libdm/modalBox.js";
import * as all from  "../data/all.js";
import * as year from  "../data/year.js";
import * as iann from  "../data/iann.js";
import * as iaddWg from  "../wgs/iaddWg.js";
import * as imodWg from  "../wgs/imodWg.js";
import * as fns from  "../fns.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);





export  async  function mk(wg, yOp)  {sys.$params(arguments.length, 2);
  
   const All =sys.$checkNull( await  all.request());
  const rpYear =sys.$checkNull( !sys.asBool(yOp) ? all.previousYearId(All) : yOp[0]);
   const y =sys.$checkNull( All[rpYear]);
   const NickGroups =sys.$checkNull( year.groupI(y));
   const Nicks =sys.$checkNull( dic.keys(NickGroups));
  arr.sort(Nicks,str.less);

   const box =sys.$checkNull( modalBox.mk(Q("div"), false));

  

  
   async  function update()  {sys.$params(arguments.length, 0);
    await all.send(All);
    mk(wg, [rpYear]);
  };

  
   function isNickModified(nk)  {sys.$params(arguments.length, 1);
    for (const G  of sys.$forObject( NickGroups[nk][0])) for (const  a  of sys.$forObject( G))
      if (sys.$neq(a[iann.type] , iann.tAnn))  return true;
     return false;
  };

  
   function add(nick)  {sys.$params(arguments.length, 1);
    iaddWg.mk(modalBox.getContent(box), rpYear, nick,
      function()  {sys.$params(arguments.length, 0);
          modalBox.show(box,false);
        },
      function( a)  {sys.$params(arguments.length, 1);
          year.addI(y,a);
          modalBox.show(box,false);
          update();
        }
    );
    modalBox.show(box,true);
  };

  
   function modify( a)  {sys.$params(arguments.length, 1);
    const mdOp =sys.$checkNull( arr.find(year.ianns(y), function( a2)  {sys.$params(arguments.length, 1);
       return sys.$eq(a2[iann.type] , iann.tMod) && sys.$eq(a2[iann.annId] , a[iann.annId]);}
    ));

    imodWg.mk(modalBox.getContent(box), a, mdOp,
      function()  {sys.$params(arguments.length, 0);
          modalBox.show(box,false);
        },
      function( a)  {sys.$params(arguments.length, 1);
          if (!sys.asBool(!sys.asBool(mdOp))) {
             const md =sys.$checkNull( mdOp[0]);
            year.removeI(y,md[iann.id]);
          }
          year.addI(y,a);
          modalBox.show(box,false);
          update();
        }
    );
    modalBox.show(box,true);
  };

  
   function remove( a)  {sys.$params(arguments.length, 1);
    const aStr = (a[iann.isSale] ? "T" : "A") +
      time.toIso(time.fromStr(a[iann.date])[0]) + " | " +
      math.toIso(a[iann.stocks], 0) + " | " +
      math.toIso(a[iann.cash], 2) + " | " +
      math.toIso(a[iann.fees], 2)
    ;
    if (!sys.asBool(ui.confirm(i18n.fmt(
      II("Remove annotation\n%0?"), [aStr]
    )))) return;

    year.removeI(y,a[iann.id]);
    update();
  };

  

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

  const prfTtTd =sys.$checkNull( Q("td").klass("number"));
  const lossTtTd =sys.$checkNull( Q("td").klass("number").style("color:#801010"));
  const rsTtTd =sys.$checkNull( Q("td").klass("number"));
  const prfTt = [0];
  const lossTt = [0];

  
   function nicksTrs()  {sys.$params(arguments.length, 0);
    const Trs = [];
    for (const [i, n]  of sys.$forObject2( Nicks)) {
      if (sys.$eq(i % 8 , 0)) arr.push(Trs,Q("tr"));
      else arr.peek(Trs).add(Q("td").text("·"));
      arr.peek(Trs)
        .add(Q("td")
          .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); window.location.href = "#" + "co" + n;})
          .klass("link")
          .html((isNickModified(n) ? "<sup>*</sup>" : "") + n)))
      ;
    }
     return Trs;
  };

  
   function Trs()  {sys.$params(arguments.length, 0);
    const Trs = []; 
    for (const [i, nick]  of sys.$forObject2( Nicks)) {
      if (i > 0)
        arr.push(Trs,Q("tr").add(Q("td").att("colspan", 2).html("<hr>")));

      
      arr.push(Trs,Q("tr")
        .add(Q("td")
          .att("id", "co" + nick)
          .style("vertical-align:top")
          .add(Q("span")
            .html(nick + "<br>"))
          .add(ui.link(function(e)  {sys.$params(arguments.length, 1); add(nick);})
            .klass("link")
            .add(ui.img("add"))))
        .add(Q("td")
          .add(Q("table")
            .klass("border")
            .adds(function() {sys.$params(arguments.length, 0);
              const Trs = [Q("tr")
                .add(Q("td").att("colspan", 3))

                .add(Q("td").klass("head").text(II("Sts.")))
                .add(Q("td").klass("head").text(II("Cash")))
                .add(Q("td").klass("head").text(II("Fees2")))

                .add(Q("td").klass("head").text(II("Trans.")))
                .add(Q("td").klass("head").text(II("Acqu.")))

                .add(Q("td").klass("head").text(II("Prof.")))
                .add(Q("td").klass("head").text(II("Loss.")))
              ];

              const stocks = [0];
              const cash = [0];
              const transCo = [0];
              const acqCo = [0];
              const prfCo = [0];
              const lossCo = [0];
              const [Groups, finalStocks] = NickGroups[nick];
              for (const  G  of sys.$forObject( Groups)) {
                const mstocks = [0];
                const mtrans = [0];


                for (const  a  of sys.$forObject( sys.$slice(G,null, -1))) {
                  const date =sys.$checkNull( time.toIso(time.fromStr(a[iann.date])[0]));
                  if (a[iann.isSale]) {
                    mstocks[0] =sys.$checkNull( a[iann.stocks]);
                    mtrans[0] =sys.$checkNull( a[iann.cash]);
                  } else {
                    stocks[0] +=sys.$checkNull( a[iann.stocks]);
                    cash[0] +=sys.$checkNull( a[iann.cash]);
                  }

                  arr.push(Trs,Q("tr")
                    .add(Q("td")
                      .add(sys.$eq(a[iann.type] , iann.tAnn)
                        ? ui.link(function(ev)  {sys.$params(arguments.length, 1); modify(a);}).klass("link")
                            .add(ui.img("edit"))
                        : ui.link(function(ev)  {sys.$params(arguments.length, 1); remove(a);}).klass("link")
                            .add(ui.img("delete"))))
                    .add(Q("td")
                      .style(a[iann.isSale] ? "color:#101080": "color:#801010")
                      .text(sys.$eq(a[iann.type] , iann.tMod)
                        ? ""
                        : a[iann.isSale] ? "T" : "A"))
                    .add(Q("td")
                      .html(
                          sys.$eq(a[iann.type] , iann.tAnn)
                            ? date
                            : ("<i style='color:#108080'>" + date + "</i>")
                        ))

                    .add(Q("td").klass("number2").text(math.toIso(a[iann.stocks], 0)))
                    .add(Q("td").klass("number").text(math.toIso(a[iann.cash], 2)))
                    .add(Q("td").klass("number").text(math.toIso(a[iann.fees], 2)))

                    .add(Q("td").att("colspan", 4))
                  );
                }
                 const a =sys.$checkNull( arr.peek(G));
                const date =sys.$checkNull( time.toIso(time.fromStr(a[iann.date])[0]));

                mtrans[0] +=sys.$checkNull( a[iann.cash]);
                mstocks[0] +=sys.$checkNull( a[iann.stocks]);

                const price = cash[0] / stocks[0];
                const acq = [mstocks[0] * price];
                stocks[0] -=sys.$checkNull( mstocks[0]);
                if (sys.$eq(stocks[0] , 0)) acq[0] =sys.$checkNull( cash[0]);
                cash[0] -=sys.$checkNull( acq[0]);

                transCo[0] +=sys.$checkNull( mtrans[0]);
                acqCo[0] +=sys.$checkNull( acq[0]);

                const prfLoss =sys.$checkNull( Math.abs(mtrans[0] - acq[0]));
                if (mtrans[0] > acq[0]) prfCo[0] += prfLoss;
                else lossCo[0] += prfLoss;


                arr.push(Trs,Q("tr")
                  .add(Q("td")
                    .add(sys.$eq(a[iann.type] , iann.tAnn)
                      ? ui.link(function(ev)  {sys.$params(arguments.length, 1); modify(a);}).klass("link")
                          .add(ui.img("edit"))
                      : ui.link(function(ev)  {sys.$params(arguments.length, 1); remove(a);}).klass("link")
                          .add(ui.img("delete"))))
                  .add(Q("td")
                    .style("color:#101080")
                    .text(sys.$eq(a[iann.type] , iann.tMod) ? "" : "T"))
                  .add(Q("td")
                    .html(
                        sys.$eq(a[iann.type] , iann.tAnn)
                          ? date
                          : ("<i style='color:#108080'>" + date + "<i>")
                      ))

                  .add(Q("td").klass("number2").text(math.toIso(a[iann.stocks], 0)))
                  .add(Q("td").klass("number").text(math.toIso(a[iann.cash], 2)))
                  .add(Q("td").klass("number").text(math.toIso(a[iann.fees], 2)))

                  .add(Q("td").klass("number").text(math.toIso(mtrans[0], 2)))
                  .add(Q("td")
                    .style("color:#801010")
                    .klass("number").text(math.toIso(acq[0], 2)))

                  .add(Q("td").klass("number")
                    .text(mtrans[0] > acq[0] ? math.toIso(prfLoss, 2) : ""))
                  .add(Q("td")
                    .style("color:#801010").klass("number")
                    .text(mtrans[0] < acq[0] ? math.toIso(prfLoss, 2) : ""))
                );

                arr.push(Trs,Q("tr")
                  .add(Q("td")
                    .att("colspan", 10)
                    .html("<hr>"))
                );
              }

              prfTt[0] +=sys.$checkNull( prfCo[0]);
              lossTt[0] +=sys.$checkNull( lossCo[0]);

              arr.push(Trs,Q("tr")
                .add(Q("td").att("colspan", 3))
                .add(Q("td").klass("number2").text(math.toIso(finalStocks, 0)))
                .add(Q("td").att("colspan", 2))
                .add(Q("td").klass("number").text(math.toIso(transCo[0], 2)))
                .add(Q("td")
                  .style("color:#801010")
                  .klass("number").text(math.toIso(acqCo[0], 2)))
                .add(Q("td").klass("number")
                  .text(prfCo[0] > 0 ? math.toIso(prfCo[0], 2) : ""))
                .add(Q("td")
                  .style("color:#801010").klass("number")
                  .text(lossCo[0] > 0 ? math.toIso(lossCo[0], 2) : ""))
              );

               return Trs;
            }())))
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
          .text(II("Losses")))
        .add(Q("td")
          .klass("header")
          .text(II("Result"))))
      .add(Q("tr")
        .add(prfTtTd)
        .add(lossTtTd)
        .add(rsTtTd)))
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
      .adds(Trs()))
    .add(modalBox.mkWg(box))
  ;

  prfTtTd.text(sys.$eq(prfTt[0] , 0) ? "" : math.toIso(prfTt[0], 2));
  lossTtTd.text(sys.$eq(lossTt[0] , 0) ? "" : math.toIso(lossTt[0], 2));
  rsTtTd
    .style(lossTt[0] > prfTt[0] ? "color:#801010" : "color:#101080")
    .text (math.toIso(Math.abs(prfTt[0] - lossTt[0]), 2))
  ;
};
