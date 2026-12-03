import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';



const esDic = {
  "2 Days": "2 días",
  "All": "Todo",
  "All log entries will be deleted.\nContinue?": "\"Todas las entradas serán borradas.\n¿Continuar?",
  "Base": "Base",
  "Best Strategy": "Mejor estrategia",
  "Best of Investor Model": "Mejor del modelo del inversor",
  "Click %0 to continue.": "Hacer click %0 para continuar.",
  "Current": "Actual",
  "Data base is out of date.": "La base de datos está obsoleta.",
  "Date": "Fecha",
  "Dates of profits and ibex does not match": "Fechas de beneficios e Ibex no coinciden",
  "Delete": "Borrar",
  "Errors": "Errores",
  "Fixed Incomes": "Renta fija",
  "Home": "Inicio",
  "IPC": "IPC",
  "Ibex": "Ibex",
  "Investor": "Inversor",
  "Investor - Ibex": "Inversor - Ibex",
  "Last IPC": "Último IPC",
  "Log": "Registro",
  "Market": "Mercado",
  "Model": "Modelo",
  "New base for %0": "Nueva base para %0",
  "Params.": "Params.",
  "Points": "Puntos",
  "Profits": "Beneficios",
  "Reload": "Recargar",
  "Session is closed.\nAuthenticating from Main.": "La sesión ha sido cerrada.\nHay que autenticarse en Main.",
  "Session is expired.": "La sesión ha expirado.",
  "Stocks": "Bolsa",
  "Strategy Results": "Resultados de la estrategia",
  "here": "aquí"
};

export  function es() {sys.$params(arguments.length, 0); Lang[0] = "es";};

const enDic = {
  "2 Days": "2 Days",
  "All": "All",
  "All log entries will be deleted.\nContinue?": "All log entries will be deleted.\nContinue?",
  "Base": "Base",
  "Best Strategy": "Best Strategy",
  "Best of Investor Model": "Best of Investor Model",
  "Click %0 to continue.": "Click %0 to continue.",
  "Current": "Current",
  "Data base is out of date.": "Data base is out of date.",
  "Date": "Date",
  "Dates of profits and ibex does not match": "Dates of profits and ibex does not match",
  "Delete": "Delete",
  "Errors": "Errors",
  "Fixed Incomes": "Fixed Incomes",
  "Home": "Home",
  "IPC": "IPC",
  "Ibex": "Ibex",
  "Investor": "Investor",
  "Investor - Ibex": "Investor - Ibex",
  "Last IPC": "Last IPC",
  "Log": "Log",
  "Market": "Market",
  "Model": "Model",
  "New base for %0": "New base for %0",
  "Params.": "Params.",
  "Points": "Points",
  "Profits": "Profits",
  "Reload": "Reload",
  "Session is closed.\nAuthenticating from Main.": "Session is closed.\nAuthenticating from Main.",
  "Session is expired.": "Session is expired.",
  "Stocks": "Stocks",
  "Strategy Results": "Strategy Result",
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
