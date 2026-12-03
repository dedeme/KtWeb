import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as modalBox from  "../libdm/modalBox.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  function mk( box)  {sys.$params(arguments.length, 1);
  const msgV = []; 
  const focusTargetV = []; 
  const txArea =sys.$checkNull( Q("textarea")
    .att("cols", 80)
    .att("rows", 7)
    .disabled(true))
  ;

  

  
   function update(msg, focusTarget, isEditable)  {sys.$params(arguments.length, 3);
    if (!sys.asBool(msgV)) {
      arr.push(msgV,msg);
      arr.push(focusTargetV,focusTarget);
    } else {
      msgV[0] = msg;
      focusTargetV[0] = focusTarget;
    }
    txArea
      .disabled(!sys.asBool(isEditable))
      .value(msg);

  };

  
   function text()  {sys.$params(arguments.length, 0);  return str.trim(txArea.getValue());};

  

  
   function show(fnAccept)  {sys.$params(arguments.length, 1);
    const tx =sys.$checkNull( text());
    modalBox.getContent(box)
      .removeAll()
      .add(Q("div")
        .klass("head")
        .text(II("Note")))
      .add(Q("table")
        .klass("main")
        .add(Q("tr")
          .add(Q("td")
            .att("colspan", 2)
            .add(txArea)))
        .add(Q("tr")
          .add(Q("td")
            .att("colspan", 2)
            .html("<hr>"))))
      .add(Q("button")
        .text(II("Cancel"))
        .disabled(txArea.isDisabled())
        .on("click", function(e)  {sys.$params(arguments.length, 1);
            txArea.value(tx);
            modalBox.show(box,false);
            focusTargetV[0].e.focus();
          }))
      .add(Q("span").html("&nbsp;"))
      .add(Q("button")
        .text(II("Accept"))
        .on("click", function(e)  {sys.$params(arguments.length, 1);
            fnAccept();
            modalBox.show(box,false);
            focusTargetV[0].e.focus();
          }))
    ;
    modalBox.show(box,true);
    if (!sys.asBool(txArea.isDisabled())) txArea.e.focus();
  };

   return [show, update, text];
};



export  function show(nm, fnAccept)  {sys.$params(arguments.length, 2); nm[0](fnAccept);};



export  function update(nm, msg, focusTarget, isEditable)  {sys.$params(arguments.length, 4);
  nm[1](msg, focusTarget, isEditable);};



export  function text(nm)  {sys.$params(arguments.length, 1);  return nm[2]();};
