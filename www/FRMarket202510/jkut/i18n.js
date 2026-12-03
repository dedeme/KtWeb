import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';



const esDic = {
  "2 Days": "2 días",
  "All": "Todo",
  "All The Investors": "Todos los inversores",
  "All log entries will be deleted.\nContinue?": "Todas las entradas serán borradas.\n¿Continuar?",
  "Assets": "Activo",
  "Average": "Media",
  "Best Investors": "Mejores inversores",
  "Best Result": "Mejor resultado",
  "Buys": "Compras",
  "Card": "Ficha",
  "Click %0 to continue.": "Click %0 para continuar.",
  "Current": "Actual",
  "Daily": "Diario",
  "Data base is out of date.": "La base de datos está obsoleta.",
  "Days": "Días",
  "Delete": "Borrar",
  "Dev.": "Desv.",
  "End": "Final",
  "Errors": "Errores",
  "Hot Maps": "Mapas de calor",
  "Inv.": "Inv.",
  "Investor": "Inversor",
  "Investors": "Inversores",
  "Investors Top": "Mejores inversores",
  "Log": "Registro",
  "Mk. Cash": "Caja Mc.",
  "Model": "Modelo",
  "Models": "Modelos",
  "Monthly": "Mensual",
  "N.": "N.",
  "Orders": "Órdenes",
  "Portfolio": "Cartera",
  "Pos.": "Pos.",
  "Positions": "Posiciones",
  "Price": "Precio",
  "Ranks": "Clasificaciones",
  "Rebuys": "Recompras",
  "Reload": "Recarga",
  "Remove investor": "Eliminar inversor",
  "Results": "Resultados",
  "Sales": "Ventas",
  "Sales / Year": "Ventas / Año",
  "Session is closed.\nAuthenticating from Main.": "La sesión ha sido cerrada.\nHay que autenticarse en Main.",
  "Session is expired.": "La sesión ha expirado.",
  "Stocks": "Acciones",
  "Summary": "Resumen",
  "Tops": "Mejores",
  "Tt. Cash": "Caja Tt.",
  "Weekly": "Semanal",
  "Withdr.": "Retirado",
  "Without entries": "Sin entradas",
  "here": "Aquí",
  "of everyone": "de todos",
  "of group": "del grupo"
};

export  function es() {sys.$params(arguments.length, 0); Lang[0] = "es";};

const enDic = {
  "2 Days": "2 Days",
  "All": "All",
  "All The Investors": "All The Investors",
  "All log entries will be deleted.\nContinue?": "All log entries will be deleted.\nContinue?",
  "Assets": "Assets",
  "Average": "Average",
  "Best Investors": "Best Investors",
  "Best Result": "Best Result",
  "Buys": "Buys",
  "Card": "Card",
  "Click %0 to continue.": "Click %0 to continue.",
  "Current": "Current",
  "Daily": "Daily",
  "Data base is out of date.": "Data base is out of date.",
  "Days": "Days",
  "Delete": "Delete",
  "Dev.": "Dev.",
  "End": "End",
  "Errors": "Errors",
  "Hot Maps": "Hot Maps",
  "Inv.": "Inv.",
  "Investor": "Investor",
  "Investors": "Investors",
  "Investors Top": "Investors Top",
  "Log": "Log",
  "Mk. Cash": "Mk. Cash",
  "Model": "Model",
  "Models": "Models",
  "Monthly": "Monthly",
  "N.": "N.",
  "Orders": "Orders",
  "Portfolio": "Portfolio",
  "Pos.": "Pos.",
  "Positions": "Positions",
  "Price": "Price",
  "Ranks": "Ranks",
  "Rebuys": "Rebuys",
  "Reload": "Reload",
  "Remove investor": "Remove investor",
  "Results": "Results",
  "Sales": "Sales",
  "Sales / Year": "Sales / Year",
  "Session is closed.\nAuthenticating from Main.": "Session is closed.\nAuthenticating from Main.",
  "Session is expired.": "Session is expired.",
  "Stocks": "Stocks",
  "Summary": "Summary",
  "Tops": "Tops",
  "Tt. Cash": "Tt. Cash",
  "Weekly": "Weekly",
  "Withdr.": "Withdr.",
  "Without entries": "Without entries",
  "here": "here",
  "of everyone": "of everyone",
  "of group": "of group"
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
