import * as arr from '../_js/arr.js';import * as bytes from '../_js/bytes.js';import * as storage from '../_js/storage.js';import * as sys from '../_js/sys.js';import * as client from '../_js/client.js';import * as b64 from '../_js/b64.js';import * as ui from '../_js/ui.js';import * as js from '../_js/js.js';import * as iter from '../_js/iter.js';import * as math from '../_js/math.js';import * as str from '../_js/str.js';import * as timer from '../_js/timer.js';import * as domo from '../_js/domo.js';import * as dic from '../_js/dic.js';import * as cryp from '../_js/cryp.js';import * as time from '../_js/time.js';




import * as modalBox from  "../libdm/modalBox.js";
import * as shop from  "../data/shop.js";
import * as i18n from  "../i18n.js";

const Q =sys.$checkNull( ui.q);
const II =sys.$checkNull( i18n.tlt);








export  function mk( box,  AllShops,  SelShops, focusTarget, isNew)  {sys.$params(arguments.length, 5);
   const NewSelShops =sys.$checkNull( arr.copy(SelShops));
  const disabledV = [false];

   const Cks =sys.$checkNull( arr.map(AllShops,function( s)  {sys.$params(arguments.length, 1);  return [
    Q("input").att("type", "checkbox").checked(false),  
    s[shop.id] + " (" + s[shop.name] + ")",                         
    s[shop.id]                                                
  ];}));

  for (const sh  of sys.$forObject( SelShops)) {
    for ( const [i, s]  of sys.$forObject2( AllShops)) if (sys.$eq(s[shop.id] , sh)) {
      Cks[i][0].checked(true);
    }
  }

  const td =sys.$checkNull( Q("td").klass("frame").style("cursor:pointer;"));
  const divButton =sys.$checkNull( Q("div").klass("frame2").style("cursor:pointer;width:240px;"));

  

  
   function showBox()  {sys.$params(arguments.length, 0);
    if (disabledV[0]) return;
    modalBox.getContent(box)
      .removeAll()
      .add(Q("div")
        .klass("head")
        .text(II("Shops")))
      .add(Q("table")
        .klass("main")
        .adds(arr.map(Cks,function(ck)  {sys.$params(arguments.length, 1);  return Q("tr")
            .add(Q("td")
              .add(ck[0]))
            .add(Q("td")
              .style("text-align:left")
              .text(ck[1]))
          ;}))
        .add(Q("tr")
          .add(Q("td")
            .att("colspan", 2)
            .html("<hr>"))))
      .add(Q("button")
        .text(II("Cancel"))
        .on("click", function(e)  {sys.$params(arguments.length, 1);
            arr.clear(NewSelShops);
            arr.cat(NewSelShops,SelShops);
            for (const Ck  of sys.$forObject( Cks)) Ck[0].checked(false);
            for (const sh  of sys.$forObject( SelShops)) {
              for ( const [i, s]  of sys.$forObject2( AllShops)) if (sys.$eq(s[shop.id] , sh))
                Cks[i][0].checked(true);
            }
            if (!sys.asBool(isNew)) td.text(arr.join(SelShops, ", "));
            modalBox.show(box,false);
            focusTarget.e.focus();
          }))
      .add(Q("span").html("&nbsp;"))
      .add(Q("button")
        .text(II("Accept"))
        .on("click", function(e)  {sys.$params(arguments.length, 1);
            if (!sys.asBool(arr.any(Cks,function(ck)  {sys.$params(arguments.length, 1);  return ck[0].isChecked();}))) {
              ui.alert(II("No shop was selected"));
            } else {
              arr.clear(NewSelShops);
              arr.cat(NewSelShops,arr.map(
                arr.filter(Cks, function(ck)  {sys.$params(arguments.length, 1);  return ck[0].isChecked();}),
                function(ck)  {sys.$params(arguments.length, 1);  return ck[2];}
              ));
              if (!sys.asBool(isNew)) td.text(arr.join(NewSelShops, ", "));
              modalBox.show(box,false);
              focusTarget.e.focus();
            }
          }))
    ;
    modalBox.show(box,true);
  };

  

  const wg =sys.$checkNull( isNew
    ? td
      .removeAll()
      .add(divButton
        .on("click", function(ev)  {sys.$params(arguments.length, 1); showBox();}))
    : td
        .text(arr.join(SelShops, ", "))
        .on("click", function(ev)  {sys.$params(arguments.length, 1); showBox();}))
  ;

   return [wg, NewSelShops, function(value)  {sys.$params(arguments.length, 1);
      disabledV[0] = value;
      divButton.klass(value ? "frame5" : "frame2");
      divButton.setStyle("cursor", value ? "default" : "pointer");
    }
  ];
};




export  function wg(sselector)  {sys.$params(arguments.length, 1);  return sselector[0];};



export  function Shops(sselector)  {sys.$params(arguments.length, 1);  return sselector[1];};




export  function disabled(sselector, value)  {sys.$params(arguments.length, 2);  return sselector[2](value);};
