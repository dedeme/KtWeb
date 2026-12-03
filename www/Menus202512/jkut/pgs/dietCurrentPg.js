import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as modalBox from  "../libdm/modalBox.js";
import * as dday from  "../data/dday.js";
import * as meal from  "../data/meal.js";
import * as i18n from  "../i18n.js";
import * as fns from  "../fns.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);









 function mkSelector(searchIn,  AllMealIds,  SelMealIds, selOp, stopV)  {sys.$params(arguments.length, 5);
  const divHead =sys.$checkNull( Q("div"));
  const divBody =sys.$checkNull( Q("div"));

  

  
   function select(m)  {sys.$params(arguments.length, 1);
    arr.push(selOp, m);
    stopV[0] = false;
  };

  
   function updateList()  {sys.$params(arguments.length, 0);
     const Ms =sys.$checkNull( arr.filter(AllMealIds,
      function(m)  {sys.$params(arguments.length, 1);  return !sys.asBool(arr.any(SelMealIds,function(m2)  {sys.$params(arguments.length, 1);  return sys.$eq(m , m2);}));}
    ));
    const tx =sys.$checkNull( str.toUpper(searchIn.getValue()));
    arr.filterIn(Ms,function(m)  {sys.$params(arguments.length, 1);  return sys.$neq(str.index(str.toUpper(m), tx) ,  -1);});

    const Trs = []; 
    if (!sys.asBool(Ms)) {
      arr.push(Trs,Q("tr").add(Q("td").text(II("** No available menu **"))));
    } else {
      const iV = [0];
      const trV = [Q("tr")];
      const ncols = 4;
      for (const m  of sys.$forObject( Ms)) {
        if (sys.$neq(iV[0] , 0) && sys.$eq(iV[0] % ncols , 0)) {
          arr.push(Trs,trV[0]);
          trV[0] =sys.$checkNull( Q("tr"));
        }
        trV[0]
          .add(Q("td")
            .klass("diet")
              .add(ui.link(function(e)  {sys.$params(arguments.length, 1); select(m);})
                .klass("link")
                .text(m)))
        ;
        iV[0] += 1;
      }
      const md = iV[0] % ncols;
      if (sys.$neq(md , 0)) {
        for (let i = 0;i < ncols-md; ++i) trV[0].add(Q("td"));
      }
      arr.push(Trs,trV[0]);
    }

    divBody
      .removeAll()
      .add(Q("table")
        .klass("border")
        .style("background:#f0f0f0")
        .adds(Trs))
    ;
  };

  
   function cancel()  {sys.$params(arguments.length, 0);
    searchIn.value("");
    updateList();
    stopV[0] = false;
  };

  

  searchIn.on("keyup", function(e)  {sys.$params(arguments.length, 1); updateList();});

  divHead
    .add(Q("table").add(Q("tr")
      .add(Q("td")
        .add(searchIn))
      .add(Q("td")
        .add(ui.link(function(e)  {sys.$params(arguments.length, 1); cancel();})
          .klass("link")
          .text(II("Cancel"))))
      .add(Q("td"))
    ))
  ;

  updateList();

   return Q("div")
    .add(divHead)
    .add(divBody)
  ;
};




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
  
   const {DDays,  Meals, dbKey} = await  client.send({
    prg: "Menus",
    source: "DietCurrent",
    rq: "idata"
  });
  const dbKeyV = [dbKey];
  const now7 =sys.$checkNull( time.toStr(time.addDays(time.now(), 7))[0]);
  if (!sys.asBool(arr.any(DDays,function( d)  {sys.$params(arguments.length, 1);  return sys.$eq(d[dday.date] , now7);}))) {
    const {dbKey, DDs} = await  client.send({
      prg: "Menus",
      source: "DietCurrent",
      rq: "update",
      dbKey: dbKeyV[0]
    });
    arr.clear(DDays);
    for (const d  of sys.$forObject( DDs)) arr.push(DDays,d);
    dbKeyV[0] = dbKey;
  }
  arr.sort(Meals,function( m1,  m2)  {sys.$params(arguments.length, 2);
     return str.less(str.toUpper(m1[meal.id]), str.toUpper(m2[meal.id]));}
  );
  const AllMealIds =sys.$checkNull( arr.map(Meals,function( m)  {sys.$params(arguments.length, 1);  return m[meal.id];}));

  const searchIn =sys.$checkNull( Q("input").att("type", "text").style("width:120px"));
  const selOp = []; 
  const stopV = [true]; 
  const boxDiv =sys.$checkNull( Q("div"));
   const box =sys.$checkNull( modalBox.mk(boxDiv, false));

  

  
   async  function remove(ix, isLunch, mealId)  {sys.$params(arguments.length, 3);
    if (!sys.asBool(ui.confirm(i18n.fmt(II("Remove '%0'?"), [mealId])))) return;
     const dd =sys.$checkNull( DDays[ix]);
    await client.send({
      prg: "Menus",
      source: "DietCurrent",
      rq: "remove",
      dbKey: dbKeyV[0],
      date: dd[dday.date],
      isLunch:isLunch,
      mealId:mealId
    });
    mk(wg);
  };

  
   function add(ix, isLunch,  MealsId)  {sys.$params(arguments.length, 3);
     const dd =sys.$checkNull( DDays[ix]);
    const SelMealIds = []; 
    for (const m  of sys.$forObject( isLunch ? dd[dday.Lunch] : dd[dday.Dinner])) arr.push(SelMealIds,m);
    arr.clear(selOp);
    stopV[0] = true;
    boxDiv.removeAll().add(mkSelector(
      searchIn, AllMealIds, SelMealIds, selOp, stopV
    ));

    modalBox.show(box,true);
    searchIn.e.focus();
     const tm =sys.$checkNull( timer.mk(100));
    timer.run(tm,async  function()  {sys.$params(arguments.length, 0);
      if (!sys.asBool(stopV[0])) {
        if (!sys.asBool(selOp)) {
          modalBox.show(box,false);
          timer.stop(tm);
        } else {
          await client.send({
            prg: "Menus",
            source: "DietCurrent",
            rq: "add",
            dbKey: dbKeyV[0],
            date: dd[dday.date],
            isLunch:isLunch,
            mealId: selOp[0]
          });
          timer.stop(tm);
          mk(wg);
        }
      }
    });
  };

  

  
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
            .add(ui.link(function(e)  {sys.$params(arguments.length, 1); remove(ix, isLunch, m[meal.id]);})
              .klass("link")
              .add(ui.img("remove").style("vertical-align:bottom"))))
          .add(Q("td")
            .text(m[meal.id]))
          ;}))
        .add(Q("tr")
          .add(Q("td")
            .add(ui.link(function(e)  {sys.$params(arguments.length, 1); add(ix, isLunch, MealsId);})
              .klass("link")
              .add(ui.img("add"))))
          .add(Q("td")))))
    ;
     return [td, kcals];
  };

  
   function mkTrs(ix)  {sys.$params(arguments.length, 1);
    const kcalsV = [0];
    const Trs = []; 
    for (let i = ix;i < ix+7; ++i) {
       const dd =sys.$checkNull( DDays[i]);
       const d =sys.$checkNull( time.fromStr(dd[dday.date])[0]);
      const [tdLunch, kcs0] = mkTdMeal(i, true);
      const [tdDinner, kcs1] = mkTdMeal(i, false);
      const kcals = kcs0 + kcs1;
      kcalsV[0] += kcals;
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
     return [Trs, kcalsV[0]];
  };

  const [Trs0, Kcals0] = mkTrs(0);
  const [Trs7, Kcals7] = mkTrs(7);

  wg
    .removeAll()
    .add(Q("div")
      .klass("head")
      .text(II("Current Week")))
    .add(Q("table")
      .klass("border")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td").klass("head").text(II("Date")))
        .add(Q("td").klass("head").text(II("Lunch")))
        .add(Q("td").klass("head").text(II("Dinner")))
        .add(Q("td").klass("head").text(II("Kcal"))))
      .adds(Trs0)
      .add(Q("tr")
        .add(Q("td"))
        .add(Q("td"))
        .add(Q("td").klass("nm_border").html("<i>" + II("Total") + ":&nbsp;</i>"))
        .add(Q("td").klass("nm_border").html("<i>" + Kcals0 + "</i>"))))
    .add(Q("div")
      .klass("head")
      .text(II("Next Week")))
    .add(Q("table")
      .klass("border")
      .att("align", "center")
      .add(Q("tr")
        .add(Q("td").klass("head").text(II("Date")))
        .add(Q("td").klass("head").text(II("Lunch")))
        .add(Q("td").klass("head").text(II("Dinner")))
        .add(Q("td").klass("head").text(II("Kcal"))))
      .adds(Trs7)
      .add(Q("tr")
        .add(Q("td"))
        .add(Q("td"))
        .add(Q("td").klass("nm_border").html("<i>" + II("Total") + ":&nbsp;</i>"))
        .add(Q("td").klass("nm_border").html("<i>" + Kcals7 + "<i>"))))
      .add(modalBox.mkWg(box))
  ;
};
