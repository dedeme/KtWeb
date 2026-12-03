import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as cts from  "../cts.js";
import * as modalBox from  "../libdm/modalBox.js";
import * as equalizer from  "../libdm/equalizer.js";
import * as media from  "../media.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);






export  async  function mk(reload,  box, isSpeakers)  {sys.$params(arguments.length, 3);
  const cancel =sys.$checkNull( Q("button")
    .style("width:100px")
    .text(II("Cancel"))
    .on("click", function(ev)  {sys.$params(arguments.length, 1); reload();}))
  ;
  const accept =sys.$checkNull( Q("button")
    .style("width:100px")
    .text(II("Accept")))
  ;

  const RangeViewers = []; 
  const Ranges = []; 
  for (let i = 0;i < 10; ++i) {
    RangeViewers[i] =sys.$checkNull( Q("td")
      .klass("frame")
      .style("font-size:8pt;width:25px"))
    ;
    Ranges[i] =sys.$checkNull( Q("input")
      .att("type", "range")
      .style("writing-mode: vertical-lr;direction: rtl;")
      .att("max", 12)
      .att("min",  -12)
      .value(0)
      .on("input", function(ev)  {sys.$params(arguments.length, 1); RangeViewers[i].text("" + Ranges[i].getValue());}))
    ;
  }

  const audio =sys.$checkNull( Q("audio"));
  audio.att("crossorigin", true);
  audio.e.controls = true;
  audio.e.volume =sys.$checkNull( media.volume);

   const eq =sys.$checkNull( equalizer.mkBase(true));

  

  
   async  function acceptFn(ev)  {sys.$params(arguments.length, 1);
    await client.send({
      prg: cts.appName,
      source: "EqWg",
      rq: "update",
      isSpeakers:isSpeakers,
      Gains: eq[equalizer.Gains]
    });
    reload();
  };

  

  accept.on("click", acceptFn);

  modalBox.getContent(box)
    .removeAll()
    .add(Q("div")
      .klass("head")
      .text(isSpeakers
          ? II("Speakers")
          : II("Headphones")
        ))
    .add(Q("div")
      .add(audio))
    .add(Q("div")
      .add(Q("table")
        .klass("frame2")
        .att("align", "center")
        .add(Q("tr")
          .adds(arr.map(Ranges,function(r)  {sys.$params(arguments.length, 1);  return Q("td").add(r);})))
        .add(Q("tr")
          .adds(RangeViewers))))
    .add(Q("div")
      .add(Q("table")
        .att("align", "right")
        .add(Q("tr")
          .add(Q("td")
            .add(cancel))
          .add(Q("td")
            .add(accept)))))
  ;
  modalBox.show(box,true);
  cancel.e.focus();

  const {radioUrl, Gains} = await  client.send({
    prg: cts.appName,
    source: "EqWg",
    rq: "idata",
    isSpeakers:isSpeakers
  });

  audio.e.src = radioUrl;
  for (const [i, r]  of sys.$forObject2( Ranges)) {
    r.value(Gains[i]);
    RangeViewers[i].text("" + Gains[i]);
  }

  equalizer.setGains(eq,Gains);
  equalizer.setInputs(eq,Ranges);
  equalizer.setAudio(eq,audio);

};
