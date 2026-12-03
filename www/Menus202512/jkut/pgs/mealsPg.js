import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as modalBox from  "../libdm/modalBox.js";
import * as shop from  "../data/shop.js";
import * as meal from  "../data/meal.js";
import * as shopsSelector from  "../wgs/shopsSelector.js";
import * as noteMaker from  "../wgs/noteMaker.js";
import * as noteButton from  "../wgs/noteButton.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);




export  async  function mk(wg)  {sys.$params(arguments.length, 1);
  const {dbKey,  Shops,  Meals} = await  client.send({
      prg: "Menus",
      source: "Meals",
      rq: "idata"
    });
  arr.sort(Shops,function( s1,  s2)  {sys.$params(arguments.length, 2);
     return str.toUpper(s1[shop.id]) < str.toUpper(s2[shop.id]);}
  );
  arr.sort(Meals,function( s1,  s2)  {sys.$params(arguments.length, 2);
     return str.toUpper(s1[meal.id]) < str.toUpper(s2[meal.id]);}
  );

  const box =sys.$checkNull( modalBox.mk(Q("div"), false));

   const nmakerEditor =sys.$checkNull( noteMaker.mk(box));
   const nmakerViewer =sys.$checkNull( noteMaker.mk(box));

  
  
   function show(eIx)  {sys.$params(arguments.length, 1);
    

    
     function check(id, fat, ch, pr, salt, kcal, Shops)  {sys.$params(arguments.length, 7);
      const msgV = [""];
      
       function checkId(s)  {sys.$params(arguments.length, 1);
        if (sys.$eq(s , "")) msgV[0] =sys.$checkNull( II("'Id' is missing"));
        if (str.len(s) > 30) msgV[0] =sys.$checkNull( II("'Id' has more than 30 characters"));
      };
      
       function checkPc(field, s)  {sys.$params(arguments.length, 2);
        if (sys.$eq(s , "")) msgV[0] =sys.$checkNull( i18n.fmt(II("'%0' is missing"), [field]));
        const nOp =sys.$checkNull( math.fromIso(s));
        if (!sys.asBool(nOp)) msgV[0] =sys.$checkNull( i18n.fmt(II("'%0': Wrong number"), [field]));
        if (nOp[0] > 100) msgV[0] =sys.$checkNull( i18n.fmt(II("'%0': Value > 100"), [field]));
      };
      
       function checkKcal(s)  {sys.$params(arguments.length, 1);
        if (sys.$eq(s , "")) msgV[0] =sys.$checkNull( II("'Kcal' is missing"));
        const nOp =sys.$checkNull( math.fromIso(s));
        if (!sys.asBool(nOp)) msgV[0] = "'Kcal': Wrong number";
      };
      
       function checkShops(s)  {sys.$params(arguments.length, 1); if (sys.$eq(s , [])) msgV[0] =sys.$checkNull( II("'Shops' is missing"));};

      checkId(id);
      checkPc(II("Fat"), fat);
      checkPc(II("Ch."), ch);
      checkPc(II("Pr."), pr);
      checkPc(II("Salt"), salt);
      checkKcal(kcal);
      checkShops(Shops);

       return msgV[0];
    };

    
     async  function add(id, fat, ch, pr, salt, kcal, Shops, note)  {sys.$params(arguments.length, 8);
      const chk =sys.$checkNull( check(id, fat, ch, pr, salt, kcal, Shops));
      if (sys.$neq(chk , "")) {
        ui.alert(chk);
        return;
      }
      const msg =sys.$checkNull( arr.reduce(Meals,"", function(r,  e)  {sys.$params(arguments.length, 2);
         return sys.$eq(e[meal.id] , id)
          ? i18n.fmt(II("Id '%0' is duplicated"), [id])
          : r
        ;}
      ));
      if (sys.$neq(msg , "")) {
        ui.alert(msg);
        return;
      }

      await client.send({
        prg: "Menus",
        source: "Meals",
        rq: "add",
        dbKey:dbKey,
        id:id,
        fat: math.fromIso(fat)[0],
        ch: math.fromIso(ch)[0],
        pr: math.fromIso(pr)[0],
        salt: math.fromIso(salt)[0],
        kcal: math.fromIso(kcal)[0],
        Shops:Shops,
        note:note
      });

      mk(wg);
    };

    
     async  function del(ix)  {sys.$params(arguments.length, 1);
      if (ui.confirm(i18n.fmt(II("Remove '%0'?"), [Meals[ix][meal.id]]))){
        await client.send({
          prg: "Menus",
          source: "Meals",
          rq: "delete",
          dbKey:dbKey,
          id: Meals[ix][shop.id]
        });

        mk(wg);
      }
    };

    
     async  function update(ix, id, fat, ch, pr, salt, kcal, Shops, note)  {sys.$params(arguments.length, 9);
       const oldM =sys.$checkNull( Meals[ix]);
      const oldId =sys.$checkNull( oldM[meal.id]);
      const chk =sys.$checkNull( check(id, fat, ch, pr, salt, kcal, Shops));
      if (sys.$neq(chk , "")) {
        ui.alert(chk);
        return;
      }

      const msg =sys.$checkNull( arr.reduce(Meals,"", function(r,  e)  {sys.$params(arguments.length, 2);
         return sys.$eq(e[meal.id] , id) && sys.$neq(id , oldId)
          ? i18n.fmt(II("Id '%0' is duplicated"), [id])
          : r
        ;}
      ));
      if (sys.$neq(msg , "")) {
        ui.alert(msg);
        return;
      }

      await client.send({
        prg: "Menus",
        source: "Meals",
        rq: "update",
        dbKey:dbKey,
        oldId:oldId,
        id:id,
        fat: math.fromIso(fat)[0],
        ch: math.fromIso(ch)[0],
        pr: math.fromIso(pr)[0],
        salt: math.fromIso(salt)[0],
        kcal: math.fromIso(kcal)[0],
        Shops:Shops,
        note:note
      });

      mk(wg);
    };

    

    const newId =sys.$checkNull( ui.field("newFat").att("id", "newId").att("size", 31));
    const newFat =sys.$checkNull( ui.changePoint(ui.field("newCh").att("id", "newFat").att("size", 5)));
    const newCh =sys.$checkNull( ui.changePoint(ui.field("newPr").att("id", "newCh").att("size", 5)));
    const newPr =sys.$checkNull( ui.changePoint(ui.field("newSalt").att("id", "newPr").att("size", 5)));
    const newSalt =sys.$checkNull( ui.changePoint(ui.field("newKcal").att("id", "newSalt").att("size", 5)));
    const newKcal =sys.$checkNull( ui.changePoint(ui.field("newBt").att("id", "newKcal").att("size", 6)));
     const newShops =sys.$checkNull( shopsSelector.mk(box, Shops, [], newId, true));
    const newNoteButton =sys.$checkNull( noteButton.mk(
      nmakerEditor, "", newId,
      eIx < 0 ? noteButton.edition : noteButton.disabled
    ));
    const newBt =sys.$checkNull( Q("button")
      .style("width:80px")
      .att("id", "newBt")
      .add(ui.img("enter")
        .att("style", "vertical-align:-10%"))
      .on("click", function(e)  {sys.$params(arguments.length, 1);
          add(newId.getValue(), newFat.getValue(), newCh.getValue(),
            newPr.getValue(),  newSalt.getValue(), newKcal.getValue(),
            shopsSelector.Shops(newShops),
            noteMaker.text(nmakerEditor)
          );}
        ))
    ;

    const upId =sys.$checkNull( ui.field("upFat").att("id", "upId").att("size", 31));
    const upFat =sys.$checkNull( ui.changePoint(ui.field("upCh").att("id", "upFat").att("size", 5)));
    const upCh =sys.$checkNull( ui.changePoint(ui.field("upPr").att("id", "upCh").att("size", 5)));
    const upPr =sys.$checkNull( ui.changePoint(ui.field("upSalt").att("id", "upPr").att("size", 5)));
    const upSalt =sys.$checkNull( ui.changePoint(ui.field("upKcal").att("id", "upSalt").att("size", 5)));
    const upKcal =sys.$checkNull( ui.changePoint(ui.field("upId").att("id", "upKcal").att("size", 6)));

    if (eIx >= 0) {
      newBt.disabled(true);
      newId.disabled(true);
      newFat.disabled(true);
      newCh.disabled(true);
      newPr.disabled(true);
      newSalt.disabled(true);
      newKcal.disabled(true);
      shopsSelector.disabled(newShops,true);
    }

    const Trs = []; 

    if (eIx < 0) {
      for ( const [i, m]  of sys.$forObject2( Meals)) {
        arr.push(Trs,Q("tr")
          .add(Q("td")
            .style("text-align:center;")
            .add(str.starts(m[meal.id], "REST(")
              ? ui.lightImg("edit")
              : ui.link(function(e)  {sys.$params(arguments.length, 1); show(i);})
                  .add(ui.img("edit"))
              ))
          .add(Q("td")
            .style("text-align:center;")
            .add(str.starts(m[meal.id], "REST(")
              ? ui.lightImg("delete")
              : ui.link(function(e)  {sys.$params(arguments.length, 1); del(i);})
                  .add(ui.img("delete"))
            ))
          .add(Q("td").klass("frame").text(m[meal.id]))
          .add(Q("td").klass("frame").text(math.toIso(m[meal.fat], 2)))
          .add(Q("td").klass("frame").text(math.toIso(m[meal.ch], 2)))
          .add(Q("td").klass("frame").text(math.toIso(m[meal.pr], 2)))
          .add(Q("td").klass("frame").text(math.toIso(m[meal.salt], 2)))
          .add(Q("td").klass("frame").text(math.toIso(m[meal.kcal], 2)))
          .add(Q("td").klass("frame").text(arr.join(m[meal.Shops], ", ")))
          .add(Q("td").klass("frame")
            .add(noteButton.mk(nmakerViewer, m[meal.note], newId, noteButton.viewer)))
        );
      }
    } else {
      for ( const [i, m]  of sys.$forObject2( Meals)) {
        const tr =sys.$checkNull( Q("tr"));
        if (sys.$eq(i , eIx)) {
          upId.value(m[meal.id]);
          upFat.value(math.toIso(m[meal.fat], 2));
          upCh.value(math.toIso(m[meal.ch], 2));
          upPr.value(math.toIso(m[meal.pr], 2));
          upSalt.value(math.toIso(m[meal.salt], 2));
          upKcal.value(math.toIso(m[meal.kcal], 2));
           const upShops =sys.$checkNull(
            shopsSelector.mk(box, Shops, m[meal.Shops], upId, false));

          tr
            .add(Q("td")
              .style("text-align:center;")
              .add(ui.link(function(e)  {sys.$params(arguments.length, 1); show( -1);})
                .add(ui.img("cancel"))))
            .add(Q("td")
              .style("text-align:center;")
              .add(ui.link(function(e)  {sys.$params(arguments.length, 1); update(i,
                  upId.getValue(), upFat.getValue(), upCh.getValue(),
                  upPr.getValue(), upSalt.getValue(), upKcal.getValue(),
                  shopsSelector.Shops(upShops),
                  noteMaker.text(nmakerEditor)
                );})
                .add(ui.img("enter"))))
            .add(Q("td").add(upId))
            .add(Q("td").add(upFat))
            .add(Q("td").add(upCh))
            .add(Q("td").add(upPr))
            .add(Q("td").add(upSalt))
            .add(Q("td").add(upKcal))
            .add(shopsSelector.wg(upShops))
            .add(Q("td").klass("frame")
              .add(noteButton.mk(nmakerEditor, m[meal.note], upId, noteButton.edition)))
          ;
          arr.push(Trs,tr);
        } else {
          tr
            .add(Q("td")
              .style("text-align:center;")
              .add(ui.lightImg("edit")))
            .add(Q("td")
              .style("text-align:center;")
              .add(ui.lightImg("delete")))
            .add(Q("td").klass("frame").text(m[meal.id]))
            .add(Q("td").klass("frame").text(math.toIso(m[meal.fat], 2)))
            .add(Q("td").klass("frame").text(math.toIso(m[meal.ch], 2)))
            .add(Q("td").klass("frame").text(math.toIso(m[meal.pr], 2)))
            .add(Q("td").klass("frame").text(math.toIso(m[meal.salt], 2)))
            .add(Q("td").klass("frame").text(math.toIso(m[meal.kcal], 2)))
            .add(Q("td").klass("frame").text(arr.join(m[meal.Shops], ", ")))
            .add(Q("td").klass("frame")
              .add(noteButton.mk(nmakerViewer, m[meal.note], newId, noteButton.viewer)))
          ;
          arr.push(Trs,tr);
        }
      }
    }

    wg
      .removeAll()
      .add(Q("div")
        .klass("head")
        .text(II("Menus")))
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
            .add(newFat))
          .add(Q("td")
            .add(newCh))
          .add(Q("td")
            .add(newPr))
          .add(Q("td")
            .add(newSalt))
          .add(Q("td")
            .add(newKcal))
          .add(shopsSelector.wg(newShops))
          .add(Q("td")
            .klass("frame")
            .add(newNoteButton)))
        .add(Q("tr")
          .add(Q("td"))
          .add(Q("td"))
          .add(Q("td")
            .html("<b>" + II("Id") + "<b>"))
          .add(Q("td")
            .html("<b>" + II("Fat") + "<b>"))
          .add(Q("td")
            .html("<b>" + II("Ch.") + "<b>"))
          .add(Q("td")
            .html("<b>" + II("Pr.") + "<b>"))
          .add(Q("td")
            .html("<b>" + II("Salt") + "<b>"))
          .add(Q("td")
            .html("<b>" + II("Kcal") + "<b>"))
          .add(Q("td")
            .html("<b>" + II("Shops") + "<b>"))
          .add(Q("td")
            .style("text-align:center")
            .html("<b>" + II("Note") + "<b>")))
        .adds(Trs)
        .add(modalBox.mkWg(box))
      )
    ;

    if (eIx < 0) newId.e.focus();
    else upId.e.focus();

  };

  show( -1);
};
