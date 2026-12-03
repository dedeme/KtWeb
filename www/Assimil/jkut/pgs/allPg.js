import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as menu from  "../libdm/menu.js";
import * as entry from  "../data/entry.js";
import * as i18n from  "../i18n.js";
import * as cts from  "../cts.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);






export  async  function mk(wg, group)  {sys.$params(arguments.length, 2);
  const gr =(   
    sys.$eq(group,cts.current)|| sys.$eq(group,cts.archive)|| sys.$eq(group,cts.trash)? group:
     cts.current
  );

  
   const {Entries, index, dbKey} = await  client.send({
    prg: cts.appName,
    source: "All",
    rq: "idata",
    group: gr
  });
  arr.sort(Entries,function( e1,  e2)  {sys.$params(arguments.length, 2);  return e1[entry.id] < e2[entry.id];});

  

  
   async  function changeIndexTo(i)  {sys.$params(arguments.length, 1);
    await client.send({
      prg: cts.appName,
      source: "All",
      rq: "changeIndexTo",
      dbKey:dbKey,
      group: gr,
      index: i
    });
    mk(wg, gr);
  };

  
   function listen(i)  {sys.$params(arguments.length, 1);
     const e =sys.$checkNull( Entries[i]);
    const url = "audios/" + gr + "/" + e[entry.id];
    const a = new  Audio(url);
    a.play();
  };

  
   async  function archive(i)  {sys.$params(arguments.length, 1);
    await client.send({
      prg: cts.appName,
      source: "All",
      rq: "archive",
      dbKey:dbKey,
      group: gr,
      index: i
    });
    mk(wg, gr);
  };

  
   async  function restore(i)  {sys.$params(arguments.length, 1);
    await client.send({
      prg: cts.appName,
      source: "All",
      rq: "restore",
      dbKey:dbKey,
      group: gr,
      index: i
    });
    mk(wg, gr);
  };

  
   function scroll(ev)  {sys.$params(arguments.length, 1);
    window.document.getElementById("selIx").scrollIntoView();};

  

  const menuWg =sys.$checkNull( menu.mk(
    [ menu.tlink("0&" + cts.current, II("Current")),
      menu.separator(),
      menu.tlink("0&" + cts.archive, II("Archive")),
      menu.separator(),
      menu.tlink("0&" + cts.trash, II("Trash"))
    ],
    [ menu.tlink("1&" + gr, II("Playback")) ],
    "0&" + gr
  ));

   function entryTr(i)  {sys.$params(arguments.length, 1);
     return Q("tr")
      .add(Q("td")
        .klass("border")
        .add(sys.$eq(i , index)
          ? ui.img("bullet_blue")
            .att("id", "selIx")
          : ui.link(function(e)  {sys.$params(arguments.length, 1); changeIndexTo(i);})
            .add(ui.img("bullet_black"))))
      .add(Q("td")
        .klass("border")
        .add(ui.link(function(e)  {sys.$params(arguments.length, 1); listen(i);})
          .add(ui.img("speaker"))))
      .adds(function() {sys.$params(arguments.length, 0);
          const R = [Q("td")
          .klass("border")
          .add((  
              sys.$eq(gr,cts.current)? ui.link(function(e)  {sys.$params(arguments.length, 1); archive(i);}).add(ui.img("door_in")):
              sys.$eq(gr,cts.archive)? ui.link(function(e)  {sys.$params(arguments.length, 1); restore(i);}).add(ui.img("door_out")):
               ui.link(function(e)  {sys.$params(arguments.length, 1); restore(i);}).add(ui.img("restore"))
            ))
          ];
          if (sys.$eq(gr , cts.archive))
            arr.push(R,Q("td")
              .klass("border")
                .add(ui.link(function(e)  {sys.$params(arguments.length, 1); archive(i);}).add(ui.img("delete")))
            );
           return R;
        }())
      .add(Q("td")
        .klass("border")
        .add(sys.$eq(Entries[i][1] , "")
          ? ui.img("no-text")
          : ui.img("text")))
      .add(Q("td")
        .klass("border")
        .text(Entries[i][0]))
    ;
  };

  
   function mkTable()  {sys.$params(arguments.length, 0);
    if (!sys.asBool(Entries)) {
       return Q("table")
        .att("align", "center")
        .klass("frame")
        .add(Q("tr").add(Q("td").text (II("Without Data"))))
      ;
    }
     return Q("table")
      .att("align", "center")
      .style("border-collapse : collapse;")
      .add(Q("tr")
        .add(Q("td")
          .klass("border")
          .add(ui.link(scroll).add(ui.img("go-selected"))))
        .add(Q("td")
          .att("colspan", sys.$eq(gr , cts.archive) ? 5 : 4)))
      .adds(iter.map(iter.$range(0,arr.size(Entries)), entryTr))
    ;
  };

  wg
    .removeAll()
    .add(menuWg)
    .add(mkTable())
    .add(ui.upTop("up"))
    .adds(iter.map(iter.$range(0,20), function(i)  {sys.$params(arguments.length, 1);  return Q("p").html("&nbsp;");}))
  ;
};
