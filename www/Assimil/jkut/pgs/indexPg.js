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
    source: "Index",
    rq: "idata",
    group: gr
  });
  arr.sort(Entries,function( e1,  e2)  {sys.$params(arguments.length, 2);  return e1[entry.id] < e2[entry.id];});

  const inp =sys.$checkNull( Q("textarea")
    .att("rows", 4)
    .att("cols", 80)
    .att("spellcheck", false))
  ;
  const response =sys.$checkNull( Q("div"));

  

  
  
   async  function setIndex(i)  {sys.$params(arguments.length, 1);
    await client.send({
      prg: cts.appName,
      source: "Index",
      rq: "setIndex",
      dbKey:dbKey,
      group: gr,
      index: i
    });
    mk(wg, group);
  };

  
   async  function setTranscription(text)  {sys.$params(arguments.length, 1);
    await client.send({
      prg: cts.appName,
      source: "Index",
      rq: "setTranscription",
      dbKey:dbKey,
      group: gr,
      index:index,
      text:text
    });
    mk(wg, group);
  };


  
   function goPrevious(ev)  {sys.$params(arguments.length, 1); setIndex(index - 1);};

  
   function goNext(ev)  {sys.$params(arguments.length, 1); setIndex(index + 1);};

  
   function listen(audio)  {sys.$params(arguments.length, 1);
    const url = "audios/" + gr + "/" + audio;
    const a = new  Audio(url);
    a.play();
  };

  
   function showText(oldTx)  {sys.$params(arguments.length, 1);
    const newTx =sys.$checkNull( str.trim(inp.getValue()));

    
     function showWg(msg, question, yesFn)  {sys.$params(arguments.length, 3);
      response
        .removeAll()
        .add(Q("table")
          .add(Q("tr")
            .add(Q("td")
              .att("colspan", 3)
              .klass("frame3")
              .html(msg)))
          .add(Q("tr")
            .add(Q("td")
              .att("colspan", 3)
              .text(question)))
          .add(Q("tr")
            .add(Q("td")
              .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); response.removeAll();})
                .klass("link")
                .text(II("No"))))
            .add(Q("td")
              .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); yesFn();})
                .klass("link")
                .text(II("Yes"))))
            .add(Q("td"))))
      ;
    };

    if (sys.$eq(oldTx , "")) {
      if (sys.$eq(newTx , "")) {
        showWg(
          II("Threre is not transcription yet"),
          II("Continue to next audio?"),
          function()  {sys.$params(arguments.length, 0); setIndex(index + 1);}
        );
      } else {
        showWg(
          II("Threre is not transcription yet"),
          II("Set the above text as transcription?"),
          function()  {sys.$params(arguments.length, 0); setTranscription(newTx);}
        );
      }
    } else {
      if (sys.$eq(newTx , "")) {
        showWg(
          II("Transcription") + ":<br><pre>" + oldTx + "</pre>",
          II("Continue to next audio?"),
          function()  {sys.$params(arguments.length, 0); setIndex(index + 1);}
        );
      } else {
        if (sys.$eq(newTx , oldTx)) {
          showWg(
            II("Transcription is ok."),
            II("Continue to next audio?"),
            function()  {sys.$params(arguments.length, 0); setIndex(index + 1);}
          );
        } else   {
          showWg(
            II("Transcription does not match") + ":<br><pre>" + oldTx + "</pre>",
            II("Set the above text as transcription?"),
            function()  {sys.$params(arguments.length, 0); setTranscription(newTx);}
          );
        }
      }
    }
  };

  

  const menuWg =sys.$checkNull( menu.mk(
    [ menu.tlink("0&" + cts.current, II("Current")),
      menu.separator(),
      menu.tlink("0&" + cts.archive, II("Archive")),
      menu.separator(),
      menu.tlink("0&" + cts.trash, II("Trash"))
    ],
    [ menu.tlink("0&" + gr, II("List")) ],
    "1&" + gr
  ));

  
   function mkTable()  {sys.$params(arguments.length, 0);
    if (index >= arr.size(Entries)) {
      setIndex(0);
    }
     const e =sys.$checkNull( Entries[index]);

    const controls =sys.$checkNull( Q("div")
      .add(Q("table")
        .add(Q("tr")
          .add(Q("td")
            .add(ui.link(goPrevious).add(ui.img("go-previous"))))
          .add(Q("td")
            .add(ui.link(goNext).add(ui.img("go-next"))))
          .add(Q("td")
            .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); listen(e[entry.id]);}).add(ui.img("speaker"))))
          .add(Q("td")
            .add(ui.link(function(ev)  {sys.$params(arguments.length, 1); showText(e[entry.text]);}).add(ui.img("text"))))
            )))
    ;
    const id =sys.$checkNull( Q("div").text(e[entry.id]));

     return Q("table")
      .add(Q("tr").add(Q("td").add(controls)))
      .add(Q("tr").add(Q("td").add(id)))
      .add(Q("tr").add(Q("td").add(inp)))
      .add(Q("tr").add(Q("td").add(response)))
    ;
  };

  wg
    .removeAll()
    .add(menuWg)
    .add(!sys.asBool(Entries)
        ? Q("table")
          .att("align", "center")
          .klass("frame")
          .add(Q("tr").add(Q("td").text (II("Without Data"))))
        : mkTable()
      )
  ;
};
