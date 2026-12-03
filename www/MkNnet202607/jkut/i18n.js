import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';



const esDic = {
  "% year": "% año",
  "(B)uy": "C",
  "(S)ale": "V",
  "2 Days": "2 días",
  "Accounting": "Contabilidad",
  "All": "Todo",
  "All log entries will be deleted.\nContinue?": "Todas las entradas serán borradas.\n¿Continuar?",
  "Amount:": "Cantidad:",
  "B/S": "C/V",
  "Buy at most one company by day": "Compra como máximo una compañía por día",
  "Buy at most two companies by day": "Compra como máximo dos compañías por día",
  "Buy up to initial €100,000": "Compra hasta 100.000€ iniciales",
  "Buy up to initial €300,000": "Compra hasta 300.000€ iniciales",
  "Buys": "Compras",
  "Charts": "Gráficos",
  "Click %0 to continue.": "Click %0 para continuar.",
  "Co.": "Cía.",
  "Companies": "Compañías",
  "Cos.": "Cias.",
  "Creation:": "Creación:",
  "Current Year": "Año actual",
  "Data base is out of date.": "La base de datos está obsoleta.",
  "Date": "Fecha",
  "Days left": "Días restantes",
  "Delete": "Borrar",
  "Delete machine [%0, %1, %2]?": "¿Eliminar la máquina [%0, %1, %2]?",
  "Errors": "Errores",
  "Historic": "Histórico",
  "Investors": "Inversores",
  "Last Month": "Mes actual",
  "Last Year": "Último año",
  "Last quotes date:": "Fecha de las últimas cotizaciones:",
  "Log": "Registro",
  "Machines": "Máquinas",
  "Ordered by ratio": "Ordenado por ratio",
  "Orders": "Órdenes",
  "Price": "Precio",
  "Profits": "Beneficios",
  "Profits /<br>Sales": "Beneficios /<br>Ventas",
  "Profits<br>%": "Beneficios<br>%",
  "Profits<br>%-year": "Beneficios<br>%-año",
  "Reload": "Recarga",
  "Restart": "Reiniciar",
  "Sales": "Ventas",
  "Session is closed.\nAuthenticating from Main.": "La sesión ha sido cerrada.\nHay que autenticarse en Main.",
  "Session is expired.": "La sesión ha expirado.",
  "Stocks": "Acciones",
  "Summary": "Resumen",
  "Total": "Total",
  "Updated": "Actualizado",
  "Without Operations": "Sin operaciones",
  "Year %:": "Año %:",
  "here": "Aquí"
};

export  function es() {sys.$params(arguments.length, 0); Lang[0] = "es";};

const enDic = {
  "% year": "% year",
  "(B)uy": "B",
  "(S)ale": "S",
  "2 Days": "2 Days",
  "Accounting": "Accounting",
  "All": "All",
  "All log entries will be deleted.\nContinue?": "All log entries will be deleted.\nContinue?",
  "Amount:": "Amount:",
  "B/S": "B/S",
  "Buy at most one company by day": "Buy at most one company by day",
  "Buy at most two companies by day": "Buy at most two companies by day",
  "Buy up to initial €100,000": "Buy up to initial €100,000 =",
  "Buy up to initial €300,000": "Buy up to initial €300,000 =",
  "Buys": "Buys",
  "Charts": "Charts",
  "Click %0 to continue.": "Click %0 to continue.",
  "Co.": "Co.",
  "Companies": "Companies",
  "Cos.": "Cos.",
  "Creation:": "Creation:",
  "Current Year": "Current Year",
  "Data base is out of date.": "Data base is out of date.",
  "Date": "Date",
  "Days left": "Days left",
  "Delete": "Delete",
  "Delete machine [%0, %1, %2]?": "Delete machine [%0, %1, %2]?",
  "Errors": "Errors",
  "Historic": "Historic",
  "Investors": "Investors",
  "Last Month": "Last Month",
  "Last Year": "Last Year",
  "Last quotes date:": "Last quotes date:",
  "Log": "Log",
  "Machines": "Machines",
  "Ordered by ratio": "Ordered by ratio",
  "Orders": "Orders",
  "Price": "Price",
  "Profits": "Profits",
  "Profits /<br>Sales": "Profits /<br>Sales",
  "Profits<br>%": "Profits<br>%",
  "Profits<br>%-year": "Profits<br>%-year",
  "Reload": "Reload",
  "Restart": "Restart",
  "Sales": "Sales",
  "Session is closed.\nAuthenticating from Main.": "Session is closed.\nAuthenticating from Main.",
  "Session is expired.": "Session is expired.",
  "Stocks": "Stocks",
  "Summary": "Summary",
  "Total": "Total",
  "Updated": "Updated",
  "Without Operations": "Without Operations",
  "Year %:": "Year %:",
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
