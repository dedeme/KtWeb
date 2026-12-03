import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';



const esDic = {
  "%0 can not be deleted.\nNext menus reference it:\n\n%1": "%0 no puede ser borrado.\nLos siguientes menús le hacen referencia:\n\n%1",
  "'%0' is missing": "No se ha indicado el campo '%0'",
  "'%0': Value > 100": "'%0': Valor > 100",
  "'%0': Wrong number": "'%0': Número no válido",
  "'Id' has more than 30 characters": "'Id' tiene más de 30 caracteres",
  "'Id' has more than 4 characters": "'Id' tiene más de 4 caracteres",
  "'Id' is missing": "No se ha indicado el 'Id'",
  "'Kcal' is missing": "No se ha indicado el campo 'Kcal'",
  "'Name' has more than 20 characters": "'Nombre' tiene más de 20 caracteres",
  "'Name' is missing": "No se ha indicado el 'Nombre'",
  "'Shops' is missing": "No se ha indicado el campo 'Tiendas'",
  "** No available menu **": "** No hay menús disponibles **",
  "** Nothing to buy **": "** Nada para comprar **",
  "2 Days": "2 días",
  "Accept": "Aceptar",
  "All": "Todo",
  "All log entries will be deleted.\nContinue?": "Todas las entradas serán eliminadas.\n¿Continuar?",
  "Cancel": "Cancelar",
  "Ch.": "Ch.",
  "Click %0 to continue.": "Click %0 para continuar.",
  "Current": "Actual",
  "Current Week": "Actual semana",
  "Data base is out of date.": "La base de datos está obsoleta.",
  "Date": "Fecha",
  "Delete": "Eliminar",
  "Diet": "Dieta",
  "Dinner": "Cena",
  "Errors": "Errores",
  "Fat": "Gr.",
  "Historic": "Histórico",
  "Id": "Id",
  "Id '%0' is duplicated": "El id '%0' está repetido",
  "Kcal": "Kcal",
  "List": "Lista",
  "Log": "Registro",
  "Lunch": "Comida",
  "Menus": "Menus",
  "Name": "Nombre",
  "Name '%0' is duplicated": "El nombre '%0' está repetido",
  "Next Week": "Siguiente semana",
  "No shop was selected": "No se ha seleccionado ninguna tienda",
  "Pr.": "Pr.",
  "Reload": "Recargar",
  "Remove '%0'?": "¿Eliminar '%0'?",
  "Salt": "Sal",
  "Selector": "Selector",
  "Session is closed.\nAuthenticating from Main.": "La sesión ha sido cerrada.\nHay que autenticarse en Main.",
  "Session is expired.": "La sesión ha expirado.",
  "Shopping": "Compras",
  "Shops": "Tiendas",
  "Total": "Total",
  "here": "aquí"
};

export  function es() {sys.$params(arguments.length, 0); Lang[0] = "es";};

const enDic = {
  "%0 can not be deleted.\nNext menus reference it:\n\n%1": "%0 can not be deleted.\nNext menus reference it:\n\n%1",
  "'%0' is missing": "'%0' is missing",
  "'%0': Value > 100": "'%0': Value > 100",
  "'%0': Wrong number": "'%0': Wrong number",
  "'Id' has more than 30 characters": "'Id' has more than 30 characters",
  "'Id' has more than 4 characters": "'Id' has more than 4 characters",
  "'Id' is missing": "'Id' is missing",
  "'Kcal' is missing": "'Kcal' is missing",
  "'Name' has more than 20 characters": "'Name' has more than 20 characters",
  "'Name' is missing": "'Name' is missing",
  "'Shops' is missing": "'Shops' is missing",
  "** No available menu **": "** No available menu **",
  "** Nothing to buy **": "** Nothing to buy **",
  "2 Days": "2 Days",
  "Accept": "Accept",
  "All": "All",
  "All log entries will be deleted.\nContinue?": "All log entries will be deleted.\nContinue?",
  "Cancel": "Cancel",
  "Ch.": "Ch.",
  "Click %0 to continue.": "Click %0 to continue.",
  "Current": "Current",
  "Current Week": "Current Week",
  "Data base is out of date.": "Data base is out of date.",
  "Date": "Date",
  "Delete": "Delete",
  "Diet": "Diet",
  "Dinner": "Dinner",
  "Errors": "Errors",
  "Fat": "Fat",
  "Historic": "Historic",
  "Id": "Id",
  "Id '%0' is duplicated": "Id '%0' is duplicated",
  "Kcal": "Kcal",
  "List": "List",
  "Log": "Log",
  "Lunch": "Lunch",
  "Menus": "Menus",
  "Name": "Name",
  "Name '%0' is duplicated": "Name '%0' is duplicated",
  "Next Week": "Next Week",
  "No shop was selected": "No shop was selected",
  "Pr.": "Pr.",
  "Reload": "Reload",
  "Remove '%0'?": "Remove '%0'?",
  "Salt": "Salt",
  "Selector": "Selector",
  "Session is closed.\nAuthenticating from Main.": "Session is closed.\nAuthenticating from Main.",
  "Session is expired.": "Session is expired.",
  "Shopping": "Shopping",
  "Shops": "Shops",
  "Total": "Total",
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
