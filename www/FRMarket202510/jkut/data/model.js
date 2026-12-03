import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';







export const [dayParam, percParam] =[0, 1];








export function mk (id,name,ParamNames,ParamTypes) { sys.$params(arguments.length, 4); return [ id, name, ParamNames, ParamTypes];}export const id = 0;export const name = 1;export const ParamNames = 2;export const ParamTypes = 3;






export  function paramToStr(md, ix, val)  {sys.$params(arguments.length, 3);
   return sys.$eq(md[ParamTypes][ix] , dayParam)
    ? math.toIso(val, 0)
    : math.toIso(val * 100, 2)
  ;
};



export  function paramsToStr(md, Params)  {sys.$params(arguments.length, 2);
  
  const Ps = [];
  for (const [i, p]  of sys.$forObject2( Params)) arr.push(Ps,paramToStr(md, i, p));
   return "[" + arr.join(Ps, " - ") + "]";
};
