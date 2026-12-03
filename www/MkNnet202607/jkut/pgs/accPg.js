import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as profitsWg from  "../wgs/profitsWg.js";
import * as accPg from  "../pgs/accPg.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);







export  async  function mk(wg, type, nInputs, inv)  {sys.$params(arguments.length, 4);

  
  const {creationDate, profits, profitsPerc,
  
   Buys,  Sales} = await  client.send({
    prg: cts.appName,
    source: "AccPg",
    rq: "idata",
    type:type,
    nInputs:nInputs,
    inv:inv
  });
  arr.sort(Sales,function(s1, s2)  {sys.$params(arguments.length, 2);
     return sys.$eq(s1[1] , s2[1])
      ? s1[0] < s2[0]
      : s1[1] < s2[1]
  ;});

  const help =(   
    sys.$eq(inv,0)? II("Buy up to initial €300,000"):
    sys.$eq(inv,1)? II("Buy up to initial €100,000"):
    sys.$eq(inv,2)? II("Buy at most one company by day"):
     II("Buy at most two companies by day")
  );

  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .text(II("Profits")))
    .add(Q("div")
      .style("text-align:center;font-style:italic;font-size:small")
      .text("(" + help + ")"))
    .add(profitsWg.mk(creationDate, profits, profitsPerc))
    .add(Q("div")
      .klass("head")
      .text(II("Orders")))
    .add(Q("table")
      .att("align", "center")
      .klass("border flat")
      .add(Q("tr")
        .add(Q("td")
          .att("title", II("Ordered by ratio"))
          .klass("chead")
          .att("rowspan", 2)
          .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); ui.alert(II("Ordered by ratio"));})
            .html(II("Buys") + "<sup>*</sup>")))
        .add(Q("td")
          .klass("chead")
          .att("rowspan", 2)
          .style("width:25px")
          .text(" "))
        .add(Q("td")
          .klass("chead")
          .att("colspan", 2)
          .text(II("Sales"))))
      .add(Q("tr")
        .add(Q("td")
          .klass("lhead")
          .text(II("Cos.")))
        .add(Q("td")
          .klass("rhead")
          .text(II("Days left"))))
      .adds(arr.map(arr.zip([Buys, Sales]), function(P)  {sys.$params(arguments.length, 1);  return Q("tr")
         .add(Q("td").klass("cframe").text(P[0]))
         .add(Q("td").klass("chead").text(""))
         .add(Q("td").klass("cframe").text(P[1][0]))
         .add(Q("td").klass("rframe").text(P[1][1]))
        ;}))
      .adds(arr.size(Buys) > arr.size(Sales)
        ? arr.concat([
            [ Q("tr")
              .add(Q("td").klass("cframe").text(Buys[arr.size(Sales)]))
              .add(Q("td")
                .klass("chead")
                .att("rowspan", arr.size(Buys) - arr.size(Sales))
                .text(""))
              .add(Q("td")
                .klass("cframe")
                .att("colspan", 2)
                .att("rowspan", arr.size(Buys) - arr.size(Sales))
                .text(""))
            ],
            arr.map(sys.$slice(Buys,arr.size(Sales)+1,null), function(c)  {sys.$params(arguments.length, 1);  return Q("tr")
              .add(Q("td").klass("cframe").text(c))
            ;})
          ])
        : arr.size(Buys) < arr.size(Sales)
          ? arr.concat([
              [ Q("tr")
                .add(Q("td")
                  .klass("cframe")
                  .att("rowspan", arr.size(Sales) - arr.size(Buys))
                  . text(""))
                .add(Q("td")
                  .klass("chead")
                  .att("rowspan", arr.size(Sales) - arr.size(Buys))
                  .text(""))
                .add(Q("td").klass("cframe").text(Sales[arr.size(Buys)][0]))
                .add(Q("td").klass("rframe").text(Sales[arr.size(Buys)][1]))
              ],
              arr.map(sys.$slice(Sales,arr.size(Buys)+1,null), function(S)  {sys.$params(arguments.length, 1);  return Q("tr")
                .add(Q("td").klass("cframe").text(S[0]))
                .add(Q("td").klass("rframe").text(S[1]))
              ;})
            ])
          : [])



    )
  ;


};
