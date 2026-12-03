import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as dday from  "../data/dday.js";
import * as meal from  "../data/meal.js";
import * as shop from  "../data/shop.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  function mk(wg,  Shops,  DDays,  Meals,  Stock)  {sys.$params(arguments.length, 5);
  
   function mkTrs(List)  {sys.$params(arguments.length, 1);
    const Trs = []; 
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
            .text(m))
      ;
      iV[0] += 1;
    }
    const md = iV[0] % ncols;
    if (sys.$neq(md , 0)) {
      for (let i = 0;i < ncols-md; ++i) trV[0].add(Q("td"));
    }
    arr.push(Trs,trV[0]);
     return Trs;
  };

  const ShopLists = {}; 
  const AllList = []; 
  for (const  dd  of sys.$forObject( DDays)) {
    for (const  mId  of sys.$forObject( arr.concat([dd[dday.Lunch], dd[dday.Dinner]]))) {
      if (
        !sys.asBool(str.starts(mId,"REST(")) &&
        !sys.asBool(arr.any(Stock,function(m)  {sys.$params(arguments.length, 1);  return sys.$eq(m , mId);})) &&
        !sys.asBool(arr.any(AllList,function(m) {sys.$params(arguments.length, 1);  return sys.$eq(m , mId);}))
      ) {
        arr.push(AllList,mId);
         const m =sys.$checkNull( arr.find(Meals,function( m)  {sys.$params(arguments.length, 1);  return sys.$eq(m[meal.id] , mId);})[0]);
        for (const sId  of sys.$forObject( m[meal.Shops])) {
           const s =sys.$checkNull( arr.find(Shops,function( s)  {sys.$params(arguments.length, 1);  return sys.$eq(s[shop.id] , sId);})[0]);
          const sname =sys.$checkNull( s[shop.name]);
          const lOp =sys.$checkNull( dic.get(ShopLists,sname));
          if (!sys.asBool(lOp)) dic.put(ShopLists,sname, [mId]);
          else arr.push(lOp[0], mId);
        }
      }
    }
  }

   const ShopNames =sys.$checkNull( dic.keys(ShopLists));
  arr.sort(ShopNames,function(s1, s2)  {sys.$params(arguments.length, 2);  return str.less(str.toUpper(s1), str.toUpper(s2));});
  wg
    .removeAll()
    .adds(arr.map(ShopNames,function(nm)  {sys.$params(arguments.length, 1);  return Q("div")
        .add(Q("div")
          .klass("head")
          .style("text-align:left")
          .text(nm))
        .add(Q("table")
          .klass("border")
          .style("background:#f0f0f0")
          .adds(mkTrs(ShopLists[nm])))
      ;}))
  ;
};
