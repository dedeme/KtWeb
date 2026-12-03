import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




const Q =sys.$checkNull( ui.q);









function mk0 (width,height,Ratios,background,foreBar) { sys.$params(arguments.length, 5); return [ width, height, Ratios, background, foreBar];}const width = 0;const height = 1;const Ratios = 2;const background = 3;const foreBar = 4;








export  function mk(width, height, Ratios, foreground, background)  {sys.$params(arguments.length, 5);  return mk0(
    width, height, Ratios, background,
    Q("td")
      .style(
        "border : 1px solid rgb(110,130,150);" +
        "background-color : " + foreground + ";" +
        "width: 0px;" +
        "height: " + height + "px;" +
        "transition: width 1s linear;"
      )
  );};



export  function mkWg(b)  {sys.$params(arguments.length, 1);
   return Q("table")
    .att("align", "left")
    .style(
      "border : 1px solid rgb(110,130,150);" +
      "border-collapse : collapse;" +
      "background-color : " + b[background] + ";" +
      "width: " + b[width] + "px;"
    )
    .add(Q("tr")
      .add(b[foreBar])
      .add(Q("td")))
  ;
};



export  function animation(b)  {sys.$params(arguments.length, 1);
  const size =sys.$checkNull( arr.size(b[Ratios]));
   const tm =sys.$checkNull( timer.mk(1000));
  const iV = [0];
  timer.run(tm,function()  {sys.$params(arguments.length, 0);
    iV[0] += 1;
    const i =sys.$checkNull( iV[0]);
    const middle = i * (0.5 / size);
    b[foreBar].setStyle(
      "width",
      (b[width] * (middle + middle * b[Ratios][i])) + "px"
    );
    if (i >= size) timer.stop(tm);
  });
};
