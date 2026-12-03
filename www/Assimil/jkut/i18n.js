import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';



const esDic = {
  "2 Days": "2 días",
  "All": "Todo",
  "All log entries will be deleted.\nContinue?": "Todas las entradas serán borradas.\n¿Continuar?",
  "Archive": "Archivo",
  "Click %0 to continue.": "Click %0 para continuar.",
  "Continue to next audio?": "¿Continuar con el siguiente audio?",
  "Current": "Actual",
  "Data base is out of date.": "La base de datos está obsoleta.",
  "Delete": "Eliminar",
  "Errors": "Errores",
  "List": "Lista",
  "Log": "Registro",
  "No": "No",
  "Playback": "Reproducción",
  "Reload": "Recargar",
  "Session is closed.\nAuthenticating from Main.": "La sesión ha sido cerrada.\nHay que autenticarse en Main.",
  "Session is expired.": "Las sesión ha expirado.",
  "Set the above text as transcription?": "¿Establecer el texto anterior como transcripción?",
  "Threre is not transcription yet": "No hay transcripción aún",
  "Transcription": "Transcripción",
  "Transcription does not match": "La transcripción no coincide",
  "Transcription is ok.": "La transcripción es correcta.",
  "Trash": "Papelera",
  "Without Data": "Sin datos",
  "Yes": "Si",
  "here": "aquí"
};

export  function es() {sys.$params(arguments.length, 0); Lang[0] = "es";};

const enDic = {
  "2 Days": "2 Days",
  "All": "All",
  "All log entries will be deleted.\nContinue?": "All log entries will be deleted.\nContinue?",
  "Archive": "Archive",
  "Click %0 to continue.": "Click %0 to continue.",
  "Continue to next audio?": "Continue to next audio?",
  "Current": "Current",
  "Data base is out of date.": "Data base is out of date.",
  "Delete": "Delete",
  "Errors": "Errors",
  "List": "List",
  "Log": "Log",
  "No": "No",
  "Playback": "Playback",
  "Reload": "Reload",
  "Session is closed.\nAuthenticating from Main.": "Session is closed.\nAuthenticating from Main.",
  "Session is expired.": "Session is expired.",
  "Set the above text as transcription?": "Set the above text as transcription?",
  "Threre is not transcription yet": "Threre is not transcription yet",
  "Transcription": "Transcription",
  "Transcription does not match": "Transcription does not match",
  "Transcription is ok.": "Transcription is ok.",
  "Trash": "Trash",
  "Without Data": "Without Data",
  "Yes": "Yes",
  "here": "here"
};

export  function en() {sys.$params(arguments.length, 0); Lang[0] = "en";};


 function dicByKey(s)  {sys.$params(arguments.length, 1); return (   
  sys.$eq(s,"es")? esDic:
  sys.$eq(s,"en")? enDic:
   "Unreachable"
);};

const Lang = ["es"];

export  function getLang() {sys.$params(arguments.length, 0);  return Lang[0];};


export  function tlt(s)  {sys.$params(arguments.length, 1);
  const T =sys.$checkNull( dic.get(dicByKey(Lang[0]), s));
   return !sys.asBool(T) ? s : T[0];
};


export  function fmt(tp, Rpls)  {sys.$params(arguments.length, 2);
  const R = [tp];
  for (let i = 0;i < arr.size(Rpls); ++i) R[0] =sys.$checkNull( str.replace(R[0], "%" + sys.toStr(i), Rpls[i]));
   return R[0];
};
