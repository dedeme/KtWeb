import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';
















export function mk0 (bands,quality,Gains,audioOp,Inputs) { sys.$params(arguments.length, 5); return [ bands, quality, Gains, audioOp, Inputs];}export const bands = 0;export const quality = 1;export const Gains = 2;export const audioOp = 3;export const Inputs = 4;



export  function mkBase(isTenBands)  {sys.$params(arguments.length, 1);  return mk(
    isTenBands,
    isTenBands ? [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] : [0, 0, 0, 0, 0]
  );};






export  function mk(isTenBands,  Gains)  {sys.$params(arguments.length, 2);
  const bands =sys.$checkNull( isTenBands ? 10 : 5);
  if (sys.$neq(arr.size(Gains) , bands))
    throw new Error( "Wrong number of bands in 'Gains'\n" +
          "(Expected: " + bands + ". Found: " + arr.size(Gains));
   return mk0(bands, isTenBands ? 0.1 : 0.2, Gains, [], []);
};


export  function setQuality(O, v)  {sys.$params(arguments.length, 2); O[quality] = v;};


export  function setGains(O,  Vs)  {sys.$params(arguments.length, 2);
  if (sys.$neq(arr.size(Vs) , O[bands]))
    throw new Error( "Wrong number of bands in 'V'\n" +
          "(Expected: " + O[bands] + ". Found: " + arr.size(Vs));
  O[Gains] = Vs;
};


export  function setAudio(O, v)  {sys.$params(arguments.length, 2);
  v.on("play", function(ev)  {sys.$params(arguments.length, 1); connect(O);});
  if (!sys.asBool(O[audioOp])) arr.push(O[audioOp], v);
  else O[audioOp][0] = v;
};





export  function setInputs(O,  Vs)  {sys.$params(arguments.length, 2);
  if (sys.$neq(arr.size(Vs) , O[bands]))
    throw new Error( "Wrong number of bands in 'V'\n" +
          "(Expected: " + O[bands] + ". Found: " + arr.size(Vs));
  O[Inputs] = Vs;
  const Gs =sys.$checkNull( O[Gains]);
  for (let i = 0;i < O[bands]; ++i) {
    const imp =sys.$checkNull( Vs[i]);
    imp
      .value(Gs[i])
      .on("change", function(ev)  {sys.$params(arguments.length, 1); Gs[i] =sys.$checkNull( math.fromStr(imp.getValue())[0]);});
  }
};



 function connect(O)  {sys.$params(arguments.length, 1);
  const bs =sys.$checkNull( O[bands]);
  if (!sys.asBool(O[audioOp])) throw new Error( ("Audio is missing"));
  const ctx = new  AudioContext();
  const audio =sys.$checkNull( O[audioOp][0]);
  const src =sys.$checkNull( ctx.createMediaElementSource(audio.e));
  const Ins =sys.$checkNull( O[Inputs]);
  const Filters = []; 
  const frequencyV = [sys.$eq(bs , 10) ? 32 : 50];
  for (let i = 0;i < bs; ++i) {
    const gain =sys.$checkNull( O[Gains][i]);
    const filter =sys.$checkNull( ctx.createBiquadFilter());
    filter.type = "peaking";
    filter.frequency.value =sys.$checkNull( frequencyV[0]);
    filter.Q.value =sys.$checkNull( O[quality]);
    filter.gain.value = gain;
    arr.push(Filters,filter);

    if (!sys.asBool(!sys.asBool(Ins))) {
      const input =sys.$checkNull( Ins[i]);
      input
        .value(gain)
        .on("input", function(ev)  {sys.$params(arguments.length, 1); filter.gain.value =sys.$checkNull( input.getValue());})
      ;
    }

    frequencyV[0] *=sys.$checkNull( sys.$eq(bs , 10) ? 2 : 4);
  }

  src.connect(Filters[0]);
  for (let i = 1;i < bs; ++i) Filters[i-1].connect(Filters[i]);
  arr.peek(Filters).connect(ctx.destination);
};
