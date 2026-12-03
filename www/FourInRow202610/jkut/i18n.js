import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';



const esDic = {
  "2 Days": "2 días",
  "All": "Todo",
  "All log entries will be deleted.\nContinue?": "Todas las entradas serán borradas.\n¿Continuar?",
  "Click %0 to continue.": "Click %0 para continuar.",
  "Current Journey [Season]": "Actual jornada [Temporada]",
  "Data base is out of date.": "La base de datos está obsoleta.",
  "Date": "Fecha",
  "Delete": "Borrar",
  "Draws": "Empates",
  "Errors": "Errores",
  "Log": "Registro",
  "Mach.": "Maq.",
  "Matches": "Partidas",
  "N.": "N.",
  "Page will no work.\nFinish fourInRow?": "La página dejará de funcionar.\n¿Terminar fourInRow?",
  "Players": "Jugadores",
  "Points": "Puntos",
  "Qerror": "Qerror",
  "Reload": "Recarga",
  "Session is closed.\nAuthenticating from Main.": "La sesión ha sido cerrada.\nHay que autenticarse en Main.",
  "Session is expired.": "La sesión ha expirado.",
  "Standings": "Clasificación",
  "Trainings": "Entrenamientos",
  "here": "aquí"
};

export  function es() {sys.$params(arguments.length, 0); Lang[0] = "es";};

const enDic = {
  "2 Days": "2 Days",
  "All": "All",
  "All log entries will be deleted.\nContinue?": "All log entries will be deleted.\nContinue?",
  "Click %0 to continue.": "Click %0 to continue.",
  "Current Journey [Season]": "Current Journey [Season]",
  "Data base is out of date.": "Data base is out of date.",
  "Date": "Date",
  "Delete": "Delete",
  "Draws": "Draws",
  "Errors": "Errors",
  "Log": "Log",
  "Mach.": "Mach.",
  "Matches": "Matches",
  "N.": "N.",
  "Page will no work.\nFinish fourInRow?": "Page will no work.\nFinish fourInRow?",
  "Players": "Players",
  "Points": "Points",
  "Qerror": "Qerror",
  "Reload": "Reload",
  "Session is closed.\nAuthenticating from Main.": "Session is closed.\nAuthenticating from Main.",
  "Session is expired.": "Session is expired.",
  "Standings": "Standings",
  "Trainings": "Trainings",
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
