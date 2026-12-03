import * as arr from './_js/arr.js';import * as bytes from './_js/bytes.js';import * as storage from './_js/storage.js';import * as sys from './_js/sys.js';import * as client from './_js/client.js';import * as b64 from './_js/b64.js';import * as ui from './_js/ui.js';import * as js from './_js/js.js';import * as iter from './_js/iter.js';import * as math from './_js/math.js';import * as str from './_js/str.js';import * as timer from './_js/timer.js';import * as domo from './_js/domo.js';import * as dic from './_js/dic.js';import * as cryp from './_js/cryp.js';import * as time from './_js/time.js';




import * as modalBox from  "./libdm/modalBox.js";
import * as diskInfo from  "./data/diskInfo.js";
import * as partInfo from  "./data/partInfo.js";
import * as msgPg from  "./pgs/msgPg.js";
import * as cts from  "./cts.js";
import * as i18n from  "./i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);


 async  function mk(wg)  {sys.$params(arguments.length, 1);
  const ok =sys.$checkNull( await  client.connect());
  if (!sys.asBool(ok)) {
    ui.alert(II("Session is closed.\nAuthenticating from Main."));
    window.location.assign("http://" + window.location.host + "/Main");
    return;
  }

  
   const {lang} = await  client.send({
    prg: "Main", 
    source: "Main",
    rq: "lang"
  });
  if (sys.$eq(lang , "en")) i18n.en();

   const box =sys.$checkNull( modalBox.mk(ui.img("wait.gif"), false));

  const {mainDisk,  OtherDisks} 
  = await  client.send({
    prg: cts.appName,
    source: "Main",
    rq: "idata"
  });

  

  
   async  function openDisk(path)  {sys.$params(arguments.length, 1);
     const {error} = await  client.send({
      prg: cts.appName,
      source: "Main",
      rq: "open",
      path:path
    });
     return error;
  };

  
   async  function mountDisk(name, isUnmount)  {sys.$params(arguments.length, 2);
     const {error} = await  client.send({
      prg: cts.appName,
      source: "Main",
      rq: "mount",
      isUnmount:isUnmount,
      name:name
    });
     return error;
  };

  
   async  function mountAndOpenDisk(name)  {sys.$params(arguments.length, 1);
     const {error} = await  client.send({
      prg: cts.appName,
      source: "Main",
      rq: "mountAndOpen",
      name:name
    });
     return error;
  };

  
   async  function updateDisks()  {sys.$params(arguments.length, 0);
     const {error} = await  client.send({
      prg: cts.appName,
      source: "Main",
      rq: "update"
    });
     return error;
  };


  
   async  function mount(name)  {sys.$params(arguments.length, 1);
    modalBox.show(box,true);
    const error =sys.$checkNull( await  mountDisk(name, false));
    modalBox.show(box,false);
    if (sys.$neq(error , "")) ui.alert(error);
    else window.location.reload(true);
  };

  
   async  function unmount(name)  {sys.$params(arguments.length, 1);
    modalBox.show(box,true);
    const error =sys.$checkNull( await  mountDisk(name, true));
    modalBox.show(box,false);
    if (sys.$neq(error , "")) ui.alert(error);
    else window.location.reload(true);
  };

  
   async  function open(path)  {sys.$params(arguments.length, 1);
    modalBox.show(box,true);
    const error =sys.$checkNull( await  openDisk(path));
    modalBox.show(box,false);
    if (sys.$neq(error , "")) ui.alert(error);
  };

  
   async  function mountAndOpen(name)  {sys.$params(arguments.length, 1);
    modalBox.show(box,true);
    const error =sys.$checkNull( await  mountAndOpenDisk(name));
    modalBox.show(box,false);
    if (sys.$neq(error , "")) ui.alert(error);
    else window.location.reload(true);
  };

  
   async  function update(ev)  {sys.$params(arguments.length, 1);
    modalBox.show(box,true);
    const error =sys.$checkNull( await  updateDisks());
    modalBox.show(box,false);
    if (sys.$neq(error , "")) ui.alert(error);
    window.location.reload(true);
  };

  

  
   function addPart(tb,  p, isMain)  {sys.$params(arguments.length, 3);
    tb
      .add(Q("tr")
        .add(Q("td"))
        .add(Q("td")
          .add(sys.$eq(p[partInfo.error] , "")
              ? ui.img("ok")
              : ui.img("error").att("title", p[partInfo.error])
            ))
        .adds(isMain
            ? []
            : sys.$neq(p[partInfo.error] , "")
              ? [Q("td")]
              : [Q("td")
                  .klass("frame2")
                  .add(p[partInfo.isMounted]
                      ? ui.link(function(ev)  {sys.$params(arguments.length, 1); unmount(p[partInfo.name]);})
                        .klass("link")
                        .text(II("Unmount"))
                      : ui.link(function(ev)  {sys.$params(arguments.length, 1); mount(p[partInfo.name]);})
                        .klass("link")
                        .text(II("Mount"))
                    )
                ]
          )
        .add(Q("td")
          .style("text-align: left")
          .add(sys.$neq(p[partInfo.error] , "")
              ? Q("span").text(p[partInfo.name])
              : p[partInfo.isMounted]
                ? Q("span").text(p[partInfo.name] + "(" + p[partInfo.size] + ")")
                : ui.link(function(ev)  {sys.$params(arguments.length, 1); mountAndOpen(p[partInfo.name]);})
                    .klass("link")
                    .text(p[partInfo.name] + "(" + p[partInfo.size] + ")")
            ))
        .add(Q("td")
          .style("text-align: left")
          .add(sys.$neq(p[partInfo.error] , "")
            ? Q("span").text("")
            : p[partInfo.isMounted] && !sys.asBool(isMain)
              ? ui.link(function(ev)  {sys.$params(arguments.length, 1); open(p[partInfo.path]);})
                  .klass("link")
                  .text(p[partInfo.path])
              : Q("span").style("color:#999999").text(p[partInfo.path]))))
    ;
  };

  
   function addDisk(tb,  d, isMain)  {sys.$params(arguments.length, 3);
    tb
      .add(Q("tr")
        .add(Q("td")
          .add(sys.$eq(d[diskInfo.error] , "")
              ? ui.img("ok")
              : ui.img("error").att("title", d[diskInfo.error])
            ))
        .add(Q("td")
          .att("colspan", isMain ? 3 : 4)
          .style("text-align:left")
          .text(sys.$eq(d[diskInfo.error] , "")
              ? d[diskInfo.name] + "(" + d[diskInfo.size] + ")"
              : d[diskInfo.name]
            )))
    ;

    if (sys.$eq(d[diskInfo.error] , "")) arr.each(d[diskInfo.Partitions], function(p)  {sys.$params(arguments.length, 1); addPart(tb, p, isMain);});
  };

  const mainTable =sys.$checkNull( Q("table")
    .att("align", "center")
    .klass("frame"))
  ;
  addDisk(mainTable, mainDisk, true);

  const otherTable =sys.$checkNull( Q("table")
    .att("align", "center")
    .klass("frame"))
  ;
  arr.each(OtherDisks,function(d)  {sys.$params(arguments.length, 1); addDisk(otherTable, d, false);});


  wg
    .removeAll()
    .add(modalBox.mkWg(box))
    .add(Q("div")
      .klass("head")
      .text(II("Main")))
    .add(Q("div")
      .klass("head")
      .text(" "))
    .add(mainTable)
    .add(Q("div")
      .klass("head")
      .text(II("Others")))
    .add(Q("div")
      .style("text-align:center")
      .add(ui.link(update)
        .klass("link")
        .text(II("Update"))))
    .add(Q("div")
      .klass("head")
      .text(" "))
    .add(otherTable)
  ;
};



const wg =sys.$checkNull( Q("div"));


client.init(true, "KtWeb", function(isExpired)  {sys.$params(arguments.length, 1);
  const message =sys.$checkNull( isExpired
    ? II("Session is expired.")
    : II("Data base is out of date."))
  ;
  const msgWg =sys.$checkNull( Q("div"));
  msgPg.mk(msgWg, message, true);
  Q("@body")
    .removeAll()
    .add(msgWg)
    .add(cts.foot)
  ;
});

Q("@body")
  .removeAll()
  .add(wg)
  .add(cts.foot)
;

mk(wg);
