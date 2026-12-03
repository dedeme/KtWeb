import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as menu from  "../libdm/menu.js";
import * as invPg from  "../pgs/invPg.js";
import * as cts from  "../cts.js";

const Q =sys.$checkNull( ui.q);





export  async  function mk(wg, group)  {sys.$params(arguments.length, 2);
  
    const {Groups} = await  client.send({
    prg: cts.appName,
    source: "GroupPg",
    rq: "idata"
  });
   const GroupNames =sys.$checkNull( dic.keys(Groups));

  const typeOp = [];
  const nInputsOp = [];
  const TnIs =sys.$checkNull( str.split(group, "-"));
  if (sys.$eq(arr.size(TnIs) , 2)) {
    const [type, nInputsStr] = TnIs;
    if (arr.any(GroupNames,function(n)  {sys.$params(arguments.length, 1);  return sys.$eq(n , type);})) {
      arr.push(typeOp,type);
      const nInputs =sys.$checkNull( math.fromStr(nInputsStr)[0]);
      if (arr.any(Groups[type], function(i)  {sys.$params(arguments.length, 1);  return sys.$eq(i , nInputs);}))
        arr.push(nInputsOp,nInputs);
    }
  }
  if (!sys.asBool(typeOp) || !sys.asBool(nInputsOp)) {
    const g =sys.$checkNull( GroupNames[0]);
    window.location.href = "?" + g + "-" + Groups[g][0];
    return;
  }

   const Url =sys.$checkNull( ui.url());
  const inv =sys.$checkNull( Url[1]);
  const urlRest = "&" + Url[2];

  const type =sys.$checkNull( typeOp[0]);
  const nInputs =sys.$checkNull( nInputsOp[0]);

  

   const Lopts = [];
  for (const i  of sys.$forObject( cts.Invs)) {
    arr.push(Lopts,menu.tlink(
      Url[0] + "&" + i + urlRest, "Inv-" + i
    ));
    arr.push(Lopts,menu.separator());
  }

  const body =sys.$checkNull( Q("div"));
  invPg.mk(body, type, nInputs);

  wg
    .removeAll()
    .add(menu.mk(sys.$slice(Lopts,null, -1), [], Url[0] + "&" + inv + urlRest))
    .add(body)
  ;


};
