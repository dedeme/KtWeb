import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';



const esDic = {
  "%": "%",
  "2 Days": "2 días",
  "Acc.": "Cont.",
  "All": "Todo",
  "All log entries will be deleted.\nContinue?": "Todas las entradas serán borradas.\n¿Continuar?",
  "Alls": "Todos",
  "Assets": "Activo",
  "Average": "Media",
  "Averages": "Medias",
  "Base": "Base",
  "Base Increment": "Incremento de la base",
  "Buys": "Compras",
  "Cash": "Caja",
  "Charts": "Gráficos",
  "Click %0 to continue.": "Click %0 para continuar.",
  "Close": "Cierre",
  "Companies": "Compañías",
  "Daily": "Diario",
  "Data base is out of date.": "La base de datos está obsoleta.",
  "Date": "Fecha",
  "Delete": "Borrar",
  "Description": "Descripción",
  "Deviation": "Desviación",
  "Deviations": "Desviaciones",
  "Errors": "Errores",
  "Historic": "Histórico",
  "History": "Historial",
  "Hot Maps": "Mapas de calor",
  "Id": "Id",
  "In portfolio": "En cartera",
  "In quarantine": "En cuarentena",
  "Investor": "Inversor",
  "Last": "Último",
  "Log": "Log",
  "Model": "Modelo",
  "Models": "Modelos",
  "Monthly": "Mensual",
  "N.": "N.",
  "Name": "Nombre",
  "Operations": "Operaciones",
  "Order": "Orden",
  "Orders": "Órdenes",
  "Points": "Puntos",
  "Portfolio": "Cartera",
  "Prf.": "Bf.",
  "Profits (%)": "Benefs. (%)",
  "Pts.": "Ptos.",
  "Quarantine": "Cuarentena",
  "Ranks": "Clasificaciones",
  "Real": "Real",
  "Real Refs.": "Real Refs.",
  "Ref.": "Ref.",
  "Refs.": "Refs.",
  "Reload": "Recarga",
  "Results": "Resultados",
  "RfPrf.": "RfBf.",
  "Sales": "Vtas.",
  "Sales(2)": "Ventas",
  "Sells": "Ventas",
  "Session is closed.\nAuthenticating from Main.": "La sesión ha sido cerrada.\nHay que autenticarse en Main.",
  "Session is expired.": "La sesión ha expirado.",
  "Summary": "Resumen",
  "To change model modify": "Para cambiar el modelo modificar",
  "Value": "Valor",
  "Values": "Valores",
  "Weekly": "Semanal",
  "Withdrawals": "Retiradas",
  "Without Data": "Sin datos",
  "Year": "Año",
  "here": "Aquí"
};

export  function es() {sys.$params(arguments.length, 0); Lang[0] = "es";};

const enDic = {
  "%": "%",
  "2 Days": "2 Days",
  "Acc.": "Acc.",
  "All": "All",
  "All log entries will be deleted.\nContinue?": "All log entries will be deleted.\nContinue?",
  "Alls": "All",
  "Assets": "Assets",
  "Average": "Average",
  "Averages": "Averages",
  "Base": "Base",
  "Base Increment": "Base Increment",
  "Buys": "Buys",
  "Cash": "Cash",
  "Charts": "Charts",
  "Click %0 to continue.": "Click %0 to continue.",
  "Close": "Close",
  "Companies": "Companies",
  "Daily": "Daily",
  "Data base is out of date.": "Data base is out of date.",
  "Date": "Date",
  "Delete": "Delete",
  "Description": "Description",
  "Deviation": "Deviation",
  "Deviations": "Deviations",
  "Errors": "Errors",
  "Historic": "Historic",
  "History": "History",
  "Hot Maps": "Hot Maps",
  "Id": "Id",
  "In portfolio": "In portfolio",
  "In quarantine": "In quarantine",
  "Investor": "Investor",
  "Last": "Last",
  "Log": "Log",
  "Model": "Model",
  "Models": "Models",
  "Monthly": "Monthly",
  "N.": "N.",
  "Name": "Name",
  "Operations": "Operations",
  "Order": "Order",
  "Orders": "Orders",
  "Points": "Points",
  "Portfolio": "Portfolio",
  "Prf.": "Prf.",
  "Profits (%)": "Profits (%)",
  "Pts.": "Pts.",
  "Quarantine": "Quarantine",
  "Ranks": "Rankings",
  "Real": "Real",
  "Real Refs.": "Real Refs.",
  "Ref.": "Ref.",
  "Refs.": "Refs.",
  "Reload": "Reload",
  "Results": "Results",
  "RfPrf.": "RfPrf.",
  "Sales": "Sales",
  "Sales(2)": "Sales",
  "Sells": "Sells",
  "Session is closed.\nAuthenticating from Main.": "Session is closed.\nAuthenticating from Main.",
  "Session is expired.": "Session is expired.",
  "Summary": "Summary",
  "To change model modify": "To change model modify",
  "Value": "Value",
  "Values": "Values",
  "Weekly": "Weekly",
  "Withdrawals": "Withdrawals",
  "Without Data": "Without Data",
  "Year": "Year",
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
