import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as board from  "../data/board.js";
import * as cts from  "../cts.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);

const msgYellowWins =sys.$checkNull( II("Yellow Wins"));
const msgBlueWins =sys.$checkNull( II("Blue Wins"));
const msgDrawn =sys.$checkNull( II("Drawn"));




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
    const {MchIds} = await  client.send({
    prg: cts.appName,
    source: "GamePg",
    rq: "idata"
  });
  const startedV = [false];
  const colorV = [0];
  const columnV = [ -1];
  const Mvs = []; 
  const hmsgV = ["&nbsp;"];

  const menu1 =sys.$checkNull( Q("div"));
  const menu2 =sys.$checkNull( Q("div"));
  const menu3 =sys.$checkNull( Q("div"));

  const showV = [[]];

  

  
   async  function machineMove()  {sys.$params(arguments.length, 0);
     const {mv} = await  client.send({
      prg: cts.appName,
      source: "GamePg",
      rq: "play",
      mchId: MchIds[math.rndi(arr.size(MchIds))],
      Mvs:Mvs
    });

    arr.push(Mvs,mv);
    if (sys.$eq(arr.size(Mvs) , 42)) {
      startedV[0] = false;
      hmsgV[0] = msgDrawn;
    } else {
       const b =sys.$checkNull( board.fromMoves(Mvs));
      if (board.isWinner(b,mv)) {
        startedV[0] = false;
        hmsgV[0] =sys.$checkNull( sys.$eq(colorV[0] , 0) ? msgYellowWins : msgBlueWins);
      }
    }
    showV[0]();
  };

  
   function start(disc)  {sys.$params(arguments.length, 1);
    startedV[0] = true;
    colorV[0] = disc;
    columnV[0] = 3;
    arr.clear(Mvs);
    if (sys.$eq(disc , 0)) machineMove();
    else showV[0]();
  };

  
   function undo()  {sys.$params(arguments.length, 0);
  };

  
   function restart()  {sys.$params(arguments.length, 0);
    if (ui.confirm(II("Finish game?"))) {
      startedV[0] = false;
      colorV[0] = 0;
      columnV[0] =  -1;
      arr.clear(Mvs);
      hmsgV[0] = "&nbsp;";
      showV[0]();
    }
  };

  
   function left()  {sys.$params(arguments.length, 0);
    columnV[0] -= 1;
    showV[0]();
  };

  
   function go(column)  {sys.$params(arguments.length, 1);
    arr.push(Mvs,column);
    if (sys.$eq(arr.size(Mvs) , 42)) {
      startedV[0] = false;
      hmsgV[0] = msgDrawn;
      showV[0]();
    } else {
       const b =sys.$checkNull( board.fromMoves(Mvs));
      if (board.isWinner(b,column)) {
        startedV[0] = false;
        hmsgV[0] =sys.$checkNull( sys.$eq(colorV[0] , 1) ? msgYellowWins : msgBlueWins);
        showV[0]();
      } else {
        machineMove();
      }
    }
  };

  
   function right()  {sys.$params(arguments.length, 0);
    columnV[0] += 1;
    showV[0]();
  };

  
   function startMenu()  {sys.$params(arguments.length, 0);
    menu1
      .removeAll()
      .style("font-weight:bold;color:#004060;text-align:center")
      .text(II("Start"))
    ;
    menu2
      .removeAll()
      .add(Q("table")
        .att("align", "center")
        .add(Q("tr")
          .add(Q("td")
            .add(ui.link(function(e)  {sys.$params(arguments.length, 1); start(1);})
              .klass("link")
              .add(ui.img("discY")
                .style(
                    "border: 1px solid rgb(110,130,150);" +
                    "border-radius: 4px;"
                  ))))
          .add(Q("td").style("width:80px"))
          .add(Q("td")
            .add(ui.link(function(e)  {sys.$params(arguments.length, 1); start(0);})
              .klass("link")
              .add(ui.img("discB")
                .style(
                    "border: 1px solid rgb(110,130,150);" +
                    "border-radius: 4px;"
                  ))))))
    ;
    menu3
      .removeAll()
      .add(Q("table")
        .att("align", "center")
        .add(Q("tr")
          .add(Q("td")
            .klass("frame")
            .html(hmsgV[0]))))
    ;
  };

  
   function playMenu( bd)  {sys.$params(arguments.length, 1);
    const Tds = [];
    for (let i = 0;i < 7; ++i) {
      if (board.canMove(bd,i))
        arr.push(Tds,Q("td")
          .klass("cframe")
          .style("width:35px;color: #000080;cursor:pointer")
          .text("" + (i + 1))
          .on("click", function(e)  {sys.$params(arguments.length, 1); go(i);})
          .on("mouseover",
              function(ev)  {sys.$params(arguments.length, 1); Q(ev.target).setStyle("background", "#c9c9c9");}
            )
          .on("mouseout",
              function(ev)  {sys.$params(arguments.length, 1); Q(ev.target).setStyle("background", "#fafafa");}
            )
        );
      else
        arr.push(Tds,Q("td")
          .klass("cframe")
          .style("width:35px;color: #c0c0c0")
          .text("" + (i + 1))
        );
    }

    menu1
      .removeAll()
      .add(Q("table")
        .att("align", "center")
        .add(Q("tr")
          .add(Q("td")
            .style("text-align:left")
            .add(arr.size(Mvs) < 2
              ? ui.img("undo2")
              : ui.link(function(e)  {sys.$params(arguments.length, 1); undo();})
                .klass("link")
                .add(ui.img("undo"))))
          .add(Q("td").style("width:80px"))
          .add(Q("td")
            .style("text-align:right")
            .add(ui.link(function(e)  {sys.$params(arguments.length, 1); restart();})
              .klass("link")
              .add(ui.img("close"))))))
    ;

    menu2
      .removeAll()
      .add(Q("table")
        .att("align", "center")
        .add(Q("tr")
          .add(Q("td")
            .style("text-align:left")
            .add(sys.$eq(columnV[0] , 0)
              ? ui.img("left2")
              : ui.link(function(e)  {sys.$params(arguments.length, 1); left();})
                .klass("link")
                .add(ui.img("left"))))
          .add(Q("td")
            .style("text-align:center;width:80px;")
            .add(!sys.asBool(board.canMove(bd,columnV[0]))
              ? ui.img("go2")
              : ui.link(function(e)  {sys.$params(arguments.length, 1); go(columnV[0]);})
                .klass("link")
                .add(ui.img("go"))))
          .add(Q("td")
            .style("text-align:left")
            .add(sys.$eq(columnV[0] , 6)
              ? ui.img("right2")
              : ui.link(function(e)  {sys.$params(arguments.length, 1); right();})
                .klass("link")
                .add(ui.img("right"))))))
    ;

    menu3
      .removeAll()
      .add(Q("table")
        .att("align", "center")
        .add(Q("tr")
          .adds(Tds)))
    ;

  };

  

  showV[0] = function()  {sys.$params(arguments.length, 0);
    const bdV = [board.mk()];
    for (const m  of sys.$forObject( Mvs)) bdV[0] =sys.$checkNull( board.move(bdV[0], m));

    if (!sys.asBool(startedV[0])) {
      startMenu();
    } else {
      playMenu(bdV[0]);
    }

    wg
      .removeAll()
      .add(Q("table")
        .att("align", "center")
        .add(Q("tr").add(Q("td").add(menu1)))
        .add(Q("tr").add(Q("td").add(menu2)))
        .add(Q("tr").add(Q("td").add(menu3))))
      .add(mkBoard(columnV[0], colorV[0], bdV[0]))
    ;
  };

  showV[0]();
};


 function mkBoard(column, color,  bd)  {sys.$params(arguments.length, 3);
  const B =sys.$checkNull( bd[board.Bd]);

   function mkRowSel()  {sys.$params(arguments.length, 0);
    const Tds = [];
    for (let i = 0;i < 7; ++i)
      arr.push(Tds,Q("td")
        .style("padding:0px;")
        .add(ui.img(
            sys.$eq(column , i)
              ? sys.$eq(color , 1)
                ? "discY"
                : "discB"
              : "blank"
          )
          .style("display:block"))
      );
     return Q("tr").adds(Tds);
  };

  
   function mkRow(r)  {sys.$params(arguments.length, 1);
    const Row =sys.$checkNull( B[r]);
    const Tds = [];
    for (const td  of sys.$forObject( Row)) arr.push(Tds,Q("td")
      .style("padding:0px;")
      .add((  
          sys.$eq(td,0)? ui.img("discB2").style("display:block"):
          sys.$eq(td,1)? ui.img("discY2").style("display:block"):
           ui.img("empty").style("display:block")
        )
      ));
     return Q("tr").adds(Tds);
  };

  const Rows = [mkRowSel()];
  for (let i = 0;i < 6; ++i) arr.push(Rows,mkRow(i));

   return Q("table")
    .att("align", "center")
    .klass("flat border")
    .style("background:#24394e")
    .adds(Rows)
  ;
};
