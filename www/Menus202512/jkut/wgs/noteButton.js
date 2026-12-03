import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as noteMaker from  "../wgs/noteMaker.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);



export const [disabled, viewer, edition] =[0, 1, 2];



export  function mk( nmaker, msg, focusTarget, type)  {sys.$params(arguments.length, 4);
  const button =sys.$checkNull( Q("div")
    .klass(( 
        sys.$eq(type,disabled)? "frame5":
        sys.$eq(type,viewer)? sys.$eq(msg , "") ? "frame" : "frame3":
         "frame2"
      ))
    .att("title", msg)
    .style("cursor:" +
      (sys.$eq(type , disabled) ? "default" : "pointer") +
      ";width:25px;"))
  ;
  if (sys.$eq(type , edition)) {
    noteMaker.update(nmaker,msg, focusTarget, true);
    button.on(
      "click",
      function(ev)  {sys.$params(arguments.length, 1); noteMaker.show(nmaker,function() {sys.$params(arguments.length, 0); button.att("title", noteMaker.text(nmaker));});}
    );
  } else if (sys.$eq(type , viewer)) {
    button.on("click", function(ev)  {sys.$params(arguments.length, 1);
      noteMaker.show(nmaker,function(){sys.$params(arguments.length, 0);});
      noteMaker.update(nmaker,msg, focusTarget, false);
    });
  }

   return button;
};
