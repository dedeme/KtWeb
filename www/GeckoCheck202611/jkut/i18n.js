import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';



const esDic = {
  "2 Days": "2 Días",
  "All": "Todo",
  "All log entries will be deleted.\nContinue?": "Todas las entradas del registro será borradas.\n¿Continuar?",
  "Cancel": "Cancelar",
  "Click %0 to continue.": "Click %0 para continuar.",
  "Code": "Código",
  "Company card": "Ficha de compañía",
  "Current data": "Datos corrientes",
  "Daily data": "Datos diarios",
  "Data base is out of date.": "La base de datos está obsoleta.",
  "Delete": "Eliminar",
  "Dividends": "Dividendos",
  "Error": "Error",
  "Errors": "Errores",
  "Eurostoxx Current": "Corriente valor de Eurostoxx",
  "Fixed Incomes Auctions": "Subastas de renta fija",
  "Fixed Incomes Prices": "Precios de valores de renta fija",
  "Geckodriver check": "Pruebas de Geckodriver",
  "Historic Quotes": "Cotizaciones históricas",
  "Home": "Inicio",
  "Ibex Companies": "Compañías del IBEX",
  "Ibex Current": "Corriente valor de Ibex",
  "Ibex Historic": "Histórico valor de Ibex",
  "Log": "Registro",
  "Page": "Página",
  "Page can not be read": "La página no puede leerse",
  "Random": "Aleatorio",
  "Reload": "Recargar",
  "Result": "Resultado",
  "Select": "Selección",
  "Session is closed.\nAuthenticating from Main.": "La sesión ha sido cerrada.\nHay que autenticarse en Main.",
  "Session is expired.": "Las sesión ha expirado.",
  "Time": "Tiempo",
  "Url": "Url",
  "Warnings": "Advertencias",
  "here": "aquí"
};

export  function es() {sys.$params(arguments.length, 0); Lang[0] = "es";};

const enDic = {
  "2 Days": "2 Days",
  "All": "All",
  "All log entries will be deleted.\nContinue?": "All log entries will be deleted.\nContinue?",
  "Cancel": "Cancel",
  "Click %0 to continue.": "Click %0 to continue.",
  "Code": "Code",
  "Company card": "Company card",
  "Current data": "Current data",
  "Daily data": "Daily data",
  "Data base is out of date.": "Data base is out of date.",
  "Delete": "Delete",
  "Dividends": "Dividends",
  "Error": "Error",
  "Errors": "Errors",
  "Eurostoxx Current": "Eurostoxx Current",
  "Fixed Incomes Auctions": "Fixed Incomes Auctions",
  "Fixed Incomes Prices": "Fixed Incomes Prices",
  "Geckodriver check": "Geckodriver check",
  "Historic Quotes": "Historic Quotes",
  "Home": "Home",
  "Ibex Companies": "Ibex Companies",
  "Ibex Current": "Ibex Current",
  "Ibex Historic": "Ibex Historic",
  "Log": "Log",
  "Page": "Page",
  "Page can not be read": "Page can not be read",
  "Random": "Random",
  "Reload": "Reload",
  "Result": "Result",
  "Select": "Select",
  "Session is closed.\nAuthenticating from Main.": "Session is closed.\nAuthenticating from Main.",
  "Session is expired.": "Session is expired.",
  "Time": "Time",
  "Url": "Url",
  "Warnings": "Warnings",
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
