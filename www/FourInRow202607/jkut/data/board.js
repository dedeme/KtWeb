import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




















export function mk0 (Bd,isWhite) { sys.$params(arguments.length, 2); return [ Bd, isWhite];}export const Bd = 0;export const isWhite = 1;



export  function mk()  {sys.$params(arguments.length, 0);  return mk0(arr.mk(6, arr.mk(7, 2)), true);};



export  function fromMoves(Mvs)  {sys.$params(arguments.length, 1);
  const BdV = [ mk() ];
  for (const m  of sys.$forObject( Mvs)) BdV[0] =sys.$checkNull( move(BdV[0], m));
   return BdV[0];
};



export  function copy(bd)  {sys.$params(arguments.length, 1);
  const NewB = [];
  for (const  Row  of sys.$forObject( bd[Bd])) arr.push(NewB,arr.copy(Row));
   return mk0(NewB, bd[isWhite]);
};





export  function canMove(bd, mv)  {sys.$params(arguments.length, 2);  return sys.$eq(bd[Bd][0][mv] , 2);};




export  function playLeft(bd, c)  {sys.$params(arguments.length, 2);
  {const _s=-1;const _f=sys.$forCmp(_s);for (let i = c-1;_f(i, 0);i += _s ) if (canMove(bd, i))  return i;}
    return -1;
};




export  function playRight(bd, c)  {sys.$params(arguments.length, 2);
  for (let i = c+1;i < 7; ++i) if (canMove(bd, i))  return i;
    return -1;
};






export  function move(bd, mv)  {sys.$params(arguments.length, 2);
  const newBd =sys.$checkNull( copy(bd));
  const B =sys.$checkNull( newBd[Bd]);
  const rV = [6];
  for (let r = 0;r < 6; ++r) if (sys.$neq(B[r][mv] , 2)) {
    rV[0] = r;
    break;
  }
  const rowToChange = rV[0] - 1;
  if (rowToChange < 0)
    throw new Error( str.fmt("Move '%v' no valid because board is complete", [mv]));

  const isW =sys.$checkNull( bd[isWhite]);
  B[rowToChange][mv] =sys.$checkNull( isW ? 1 : 0);
  newBd[isWhite] = !sys.asBool(isW);

   return newBd;
};




export  function isWinner(bd, mv)  {sys.$params(arguments.length, 2);
  const Board =sys.$checkNull( bd[Bd]);
  const rV = [ -1];
  for (let r = 0;r < 6; ++r) if (sys.$neq(Board[r][mv] , 2)) {
    rV[0] = r;
    break;
  }
  const row =sys.$checkNull( rV[0]);

  const color =sys.$checkNull( Board[row][mv]);

  
   function cellOk(r, c)  {sys.$params(arguments.length, 2);
     return (r < 0 || r > 5 || c < 0 || c > 6)
      ? false
      : sys.$eq(Board[r][c] , color)
    ;
  };

  
   function packOk(r, c, dr, dc)  {sys.$params(arguments.length, 4);
    const rV = [r];
    const cV = [c];
    for (let i = 0;i < 4; ++i) {
      if (!sys.asBool(cellOk(rV[0], cV[0])))  return false;
      rV[0] += dr;
      cV[0] += dc;
    }
     return true;
  };

  
   function lineOk(r, c, dr, dc)  {sys.$params(arguments.length, 4);
    const rV = [r];
    const cV = [c];
    for (let i = 0;i < 4; ++i) {
      if (packOk(rV[0], cV[0], dr, dc))  return true;
      rV[0] += dr;
      cV[0] += dc;
    }
     return false;
  };

    return lineOk(row - 3, mv - 3, 1, 1) ||
          lineOk(row - 3, mv, 1, 0) ||
          lineOk(row - 3, mv + 3, 1,  -1) ||
          lineOk(row, mv - 3, 0, 1)
  ;
};
