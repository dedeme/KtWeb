import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as dday from  "../data/dday.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  function mk(wg, dbKey,  DDays,  Stock, reloadFn)  {sys.$params(arguments.length, 5);

  const List = []; 
  for (const  dd  of sys.$forObject( DDays)) {
    for (const  m  of sys.$forObject( arr.concat([dd[dday.Lunch], dd[dday.Dinner]]))){
      if (!sys.asBool(str.starts(m,"REST(")) && !sys.asBool(arr.any(List,function(ml)  {sys.$params(arguments.length, 1);  return sys.$eq(ml , m);})))
        arr.push(List,m);
    }
  }
  arr.sort(List,function(m1, m2)  {sys.$params(arguments.length, 2);  return str.less(str.toUpper(m1), str.toUpper(m2));});

  

  
   async  function sel(add, mealId)  {sys.$params(arguments.length, 2);
    await client.send({
      prg: "Menus",
      source: "Shopping",
      rq: add ? "add" : "remove",
      dbKey:dbKey,
      mealId:mealId
    });
    reloadFn();
  };

  

  const Trs = []; 
  if (!sys.asBool(List)) {
    arr.push(Trs,Q("tr").add(Q("td").text(II("** Nothing to buy **"))));
  } else {
    const iV = [0];
    const trV = [Q("tr")];
    const ncols = 4;
    for (const m  of sys.$forObject( List)) {
      if (sys.$neq(iV[0] , 0) && sys.$eq(iV[0] % ncols , 0)) {
        arr.push(Trs,trV[0]);
        trV[0] =sys.$checkNull( Q("tr"));
      }
      trV[0]
        .add(Q("td")
          .klass("diet")
            .add(Q("input")
              .att("type", "checkbox")
              .on("change", function(e)  {sys.$params(arguments.length, 1); sel(Q(e.target).isChecked(), m);})
              .checked(arr.any(Stock,function(m2)  {sys.$params(arguments.length, 1);  return sys.$eq(m2 , m);})))
            .add(Q("span").text(m)))
      ;
      iV[0] += 1;
    }
    const md = iV[0] % ncols;
    if (sys.$neq(md , 0) && iV[0] > ncols) {
      for (let i = 0;i < ncols-md; ++i) trV[0].add(Q("td"));
    }
    arr.push(Trs,trV[0]);
  }

  wg
    .removeAll()
    .add(Q("table")
    .klass("border")
    .style("background:#f0f0f0")
    .adds(Trs));
};
