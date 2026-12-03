import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as shop from  "../data/shop.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
  const {dbKey,  Shops} = await  client.send({
      prg: "Menus",
      source: "Shops",
      rq: "idata"
    });
  arr.sort(Shops,function( s1,  s2)  {sys.$params(arguments.length, 2);
     return str.toUpper(s1[shop.id]) < str.toUpper(s2[shop.id]);}
  );

  
  
   function show(eIx)  {sys.$params(arguments.length, 1);
    

    
     function check(id, name)  {sys.$params(arguments.length, 2); 
      return sys.$eq(id , "")
        ? II("'Id' is missing")
        : str.len(id) > 4
          ? II("'Id' has more than 4 characters")
          : sys.$eq(name , "")
            ? II("'Name' is missing")
            : str.len(name) > 20
              ? II("'Name' has more than 20 characters")
              : ""
      ;};

    
     async  function add(id, name)  {sys.$params(arguments.length, 2);
      const chk =sys.$checkNull( check(id, name));
      if (sys.$neq(chk , "")) {
        ui.alert(chk);
        return;
      }
      const msg =sys.$checkNull( arr.reduce(Shops,"", function(r,  e)  {sys.$params(arguments.length, 2);
         return sys.$eq(e[shop.id] , id)
          ? i18n.fmt(II("Id '%0' is duplicated"), [id])
          : sys.$eq(e[shop.name] , name)
            ? i18n.fmt(II("Name '%0' is duplicated"), [name])
            : r
        ;}
      ));
      if (sys.$neq(msg , "")) {
        ui.alert(msg);
        return;
      }

      await client.send({
        prg: "Menus",
        source: "Shops",
        rq: "add",
        dbKey:dbKey,
        id:id,
        name:name
      });

      mk(wg);
    };

    
     async  function del(ix)  {sys.$params(arguments.length, 1);
      const id =sys.$checkNull( Shops[ix][shop.id]);
      if (ui.confirm(i18n.fmt(II("Remove '%0'?"), [id]))){
        
          const {InMeals} = await  client.send({
          prg: "Menus",
          source: "Shops",
          rq: "delete",
          dbKey:dbKey,
          id:id
        });
        if (!sys.asBool(!sys.asBool(InMeals))) {
          ui.alert(i18n.fmt(
            II("%0 can not be deleted.\nNext menus reference it:\n\n%1"),
            [id, arr.join(InMeals,"\n")]
          ));
        }
        mk(wg);
      }
    };

     
     async  function update(ix, id, name)  {sys.$params(arguments.length, 3);
       const oldS =sys.$checkNull( Shops[ix]);
      const oldId =sys.$checkNull( oldS[shop.id]);
      const oldName =sys.$checkNull( oldS[shop.name]);

      const chk =sys.$checkNull( check(id, name));
      if (sys.$neq(chk , "")) {
        ui.alert(chk);
        return;
      }

      const msg =sys.$checkNull( arr.reduce(Shops,"", function(r,  e)  {sys.$params(arguments.length, 2);
         return sys.$eq(e[shop.id] , id) && sys.$neq(id , oldId)
          ? i18n.fmt(II("Id '%0' is duplicated"), [id])
          : sys.$eq(e[shop.name] , name) && sys.$neq(name , oldName)
            ? i18n.fmt(II("Name '%0' is duplicated"), [name])
            : r
        ;}
      ));
      if (sys.$neq(msg , "")) {
        ui.alert(msg);
        return;
      }

      await client.send({
        prg: "Menus",
        source: "Shops",
        rq: "update",
        dbKey:dbKey,
        oldId:oldId,
        id:id,
        name:name
      });

      mk(wg);
    };

    

    const newId =sys.$checkNull( ui.field("newName").att("id", "newId").att("size", 5));
    const newName =sys.$checkNull( ui.field("newBt").att("id", "newName").att("size", 26));
    const newBt =sys.$checkNull( Q("button")
              .style("width:80px")
              .att("id", "newBt")
              .add(ui.img("enter")
                .att("style", "vertical-align:-10%"))
              .on("click", function(e)  {sys.$params(arguments.length, 1); add(newId.getValue(), newName.getValue());}))
    ;
    const upId =sys.$checkNull( ui.field("upName").att("id", "upId").att("size", 5));
    const upName =sys.$checkNull( ui.field("upId").att("id", "upName").att("size", 20));

    if (eIx >= 0) {
      newBt.disabled(true);
      newId.disabled(true);
      newName.disabled(true);
    }

    const Trs = []; 

    if (eIx < 0) {
      for ( const [i, s]  of sys.$forObject2( Shops))
        arr.push(Trs,Q("tr")
          .add(Q("td")
            .style("text-align:center;")
            .add(sys.$eq(s[shop.id] , "REST")
              ? ui.lightImg("edit")
              : ui.link(function(e)  {sys.$params(arguments.length, 1); show(i);})
                  .add(ui.img("edit"))
              ))
          .add(Q("td")
            .style("text-align:center;")
            .add(sys.$eq(s[shop.id] , "REST")
              ? ui.lightImg("delete")
              : ui.link(function(e)  {sys.$params(arguments.length, 1); del(i);})
                  .add(ui.img("delete"))
            ))
          .add(Q("td")
            .klass("frame")
            .text(s[shop.id]))
          .add(Q("td")
            .klass("frame")
            .text(s[shop.name]))
        );
    } else {
      for ( const [i, s]  of sys.$forObject2( Shops)) {
        const tr =sys.$checkNull( Q("tr"));
        if (sys.$eq(i , eIx)) {
          upId.value(s[shop.id]);
          upName.value(s[shop.name]);
          tr
            .add(Q("td")
              .style("text-align:center;")
              .add(ui.link(function(e)  {sys.$params(arguments.length, 1); show( -1);})
                .add(ui.img("cancel"))))
            .add(Q("td")
              .style("text-align:center;")
              .add(ui.link(function(e)  {sys.$params(arguments.length, 1); update(i, upId.getValue(), upName.getValue());})
                .add(ui.img("enter"))))
            .add(Q("td").add(upId))
            .add(Q("td").add(upName))
          ;
        } else {
          tr
            .add(Q("td")
              .style("text-align:center;")
              .add(ui.lightImg("edit")))
            .add(Q("td")
              .style("text-align:center;")
              .add(ui.lightImg("delete")))
            .add(Q("td")
              .klass("frame")
              .text(s[shop.id]))
            .add(Q("td")
              .klass("frame")
              .text(s[shop.name]))
          ;
        }
        arr.push(Trs,tr);
      }
    }

    wg
      .removeAll()
      .add(Q("div")
        .klass("head")
        .text(II("Shops")))
      .add(Q("table")
        .att("class", "border")
        .att("align", "center")
        .att("style", "background-color: rgb(255, 250, 250)")
        .add(Q("tr")
          .add(Q("td")
            .att("colspan", "2")
            .add(newBt))
          .add(Q("td")
            .add(newId))
          .add(Q("td")
            .add(newName)))
        .add(Q("tr")
          .add(Q("td"))
          .add(Q("td"))
          .add(Q("td")
            .html("<b>" + II("Id") + "<b>"))
          .add(Q("td")
            .html("<b>" + II("Name") + "<b>")))
        .adds(Trs))
    ;

    if (eIx < 0) newId.e.focus();
    else upId.e.focus();

  };

  show( -1);
};
