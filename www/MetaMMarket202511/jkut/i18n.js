import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';



const esDic = {
  "2 Days": "2 Días",
  "All": "Todo",
  "All log entries will be deleted.\nContinue?": "Todas las entradas del registro será borradas.\n¿Continuar?",
  "Assets": "Activo",
  "Balance": "Balance",
  "Best 3": "3 Mejores",
  "Best 7": "7 Mejores",
  "Buys": "Compras",
  "Cash": "Caja",
  "Click %0 to continue.": "Hacer click %0 para continuar.",
  "Co.": "Cia.",
  "Companies": "Empresas",
  "Cost": "Coste",
  "Current Year": "Año actual",
  "Data base is out of date.": "La base de datos está obsoleta.",
  "Date": "Fecha",
  "Delete": "Eliminar",
  "Errors": "Errores",
  "Historic": "Histórico",
  "In portfolio": "En cartera",
  "In quarantine": "En cuarentena",
  "Last Month": "Último mes",
  "Last Year": "Último año",
  "Log": "Registro",
  "Orders": "Órdenes",
  "Portfolio": "Cartera",
  "Price": "Precio",
  "Profits": "Beneficios",
  "Quarantine": "Cuarentena",
  "Rebuys": "Recompras",
  "Reload": "Recargar",
  "Sales Number": "Número de ventas",
  "Sells": "Ventas",
  "Session is closed.\nAuthenticating from Main.": "La sesión ha sido cerrada.\nHay que autenticarse en Main.",
  "Session is expired.": "La sesión ha expirado.",
  "Stocks": "Acciones",
  "Sum": "Suma",
  "Summary": "Resumen",
  "Value": "Valor",
  "Withdrawals": "Retiradas",
  "Without Data": "Sin datos",
  "Without operations": "Sin operaciones",
  "here": "aquí"
};

export  function es() {sys.$params(arguments.length, 0); Lang[0] = "es";};

const enDic = {
  "2 Days": "2 Days",
  "All": "All",
  "All log entries will be deleted.\nContinue?": "All log entries will be deleted.\nContinue?",
  "Assets": "Assets",
  "Balance": "Balance",
  "Best 3": "Best 3",
  "Best 7": "Best 7",
  "Buys": "Buys",
  "Cash": "Cash",
  "Click %0 to continue.": "Click %0 to continue.",
  "Co.": "Co.",
  "Companies": "Companies",
  "Cost": "Cost",
  "Current Year": "Current Year",
  "Data base is out of date.": "Data base is out of date.",
  "Date": "Date",
  "Delete": "Delete",
  "Errors": "Errors",
  "Historic": "Historic",
  "In portfolio": "In portfolio",
  "In quarantine": "In quarantine",
  "Last Month": "Last Month",
  "Last Year": "Last Year",
  "Log": "Log",
  "Orders": "Orders",
  "Portfolio": "Portfolio",
  "Price": "Price",
  "Profits": "Profits",
  "Quarantine": "Quarantine",
  "Rebuys": "Rebuys",
  "Reload": "Reload",
  "Sales Number": "Sales Number",
  "Sells": "Sells",
  "Session is closed.\nAuthenticating from Main.": "Session is closed.\nAuthenticating from Main.",
  "Session is expired.": "Session is expired.",
  "Stocks": "Stocks",
  "Sum": "Sum",
  "Summary": "Summary",
  "Value": "Value",
  "Withdrawals": "Withdrawals",
  "Without Data": "Without Data",
  "Without operations": "Without operations",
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
