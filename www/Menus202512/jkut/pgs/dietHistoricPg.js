import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as modalBox from  "../libdm/modalBox.js";
import * as dday from  "../data/dday.js";
import * as meal from  "../data/meal.js";
import * as i18n from  "../i18n.js";
import * as fns from  "../fns.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
  
   const {DDays,  Meals} = await  client.send({
    prg: "Menus",
    source: "DietHistoric",
    rq: "idata"
  });
  arr.sort(DDays,function( dd1,  dd2)  {sys.$params(arguments.length, 2);  return dd1[dday.date] > dd2[dday.date];});

  
   function mkTdMeal(ix, isLunch)  {sys.$params(arguments.length, 2);
     const dd =sys.$checkNull( DDays[ix]);
     const MealsIdAll =sys.$checkNull( isLunch ? dd[dday.Lunch] : dd[dday.Dinner]);
     const MealsId =sys.$checkNull( arr.reduce(MealsIdAll,
      [],  
      function(r, mId)  {sys.$params(arguments.length, 2);
        const mOp =sys.$checkNull( arr.find(Meals,function( m)  {sys.$params(arguments.length, 1);  return sys.$eq(m[meal.id] , mId);}));
        if (!sys.asBool(mOp)) {
           return r;
        } else {
          r.push(mOp[0]);
           return r;
        }
    }));
    const kcals =sys.$checkNull( arr.reduce(MealsId,0, function(r,  m)  {sys.$params(arguments.length, 2);  return r + m[meal.kcal];}));
    const td =sys.$checkNull( Q("td")
      .klass("tx_border")
      .add(Q("table")
        .klass("border")
        .adds(arr.map(MealsId,function( m)  {sys.$params(arguments.length, 1);  return Q("tr")
          .add(Q("td")
            .text(m[meal.id]))
          ;}))))
    ;
     return [td, kcals];
  };

  
   function mkTrs()  {sys.$params(arguments.length, 0);
    const Trs = []; 
    for ( const [i, dd]  of sys.$forObject2( DDays)) {
       const d =sys.$checkNull( time.fromStr(dd[dday.date])[0]);
      const [tdLunch, kcs0] = mkTdMeal(i, true);
      const [tdDinner, kcs1] = mkTdMeal(i, false);
      const kcals = kcs0 + kcs1;
      arr.push(Trs,Q("tr")
        .add(Q("td")
          .klass("tx_border")
          .add(Q("table")
            .add(Q("tr")
              .add(Q("td").text(time.toIso(d)))
              .add(Q("td").text(fns.nToWeekday(time.weekday(d)))))))
        .add(tdLunch)
        .add(tdDinner)
        .add(Q("td")
          .klass("nm_border")
          .text("" + kcals))
      );
    }
     return Trs;
  };

  const Trs =sys.$checkNull( mkTrs());

  wg
    .removeAll()
    .add(Q("table")
      .klass("border")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td").klass("head").text(II("Date")))
        .add(Q("td").klass("head").text(II("Lunch")))
        .add(Q("td").klass("head").text(II("Dinner")))
        .add(Q("td").klass("head").text(II("Kcal"))))
      .adds(Trs))
  ;
};
