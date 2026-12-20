/* Записи, які веде Стас. Сторінка підтягує їх і зливає зі змінами Аліни (за id).
   ship — коли костюм пішов від нас; from/to — дні оренди; back — коли клієнт відправляє його назад. */
window.OBLIK_SEED = [
 {id:"a-polina-1105", type:"rent", lines:[{c:"Щур",n:2}], costume:"Щур ×2", name:"Поліна", phone:"0505263898", client:"Поліна 0505263898",
  pickup:true, city:"Харків", ship:"2026-11-04", shipT:"19:00", from:"2026-11-05", to:"2026-11-05", back:"2026-11-06", arrive:"2026-11-06", arriveT:"",
  sum:500, dep:1600, prepay:0, paid:true, depTaken:false, note:"час повернення 6-го ще не знає"},
 {id:"b-pavuk-0923", type:"rent", costume:"Павук", client:"клієнт з Direct", city:"Харків",
  ttn:"", ship:"2026-09-22", from:"2026-09-23", to:"2026-09-23", back:"2026-09-24",
  sum:200, dep:500, paid:true, depTaken:true, sent:true,
  note:"віддали 22.09, оренда 23.09, повертають 24.09. Застава 500 ₴ — домовились індивідуально, уже в нас."},
 {id:"b-batman-0927", type:"rent", costume:"Бетмен", client:"anastasia (Direct)", city:"Нова пошта",
  ttn:"20451543462280", ship:"2026-09-23", from:"2026-09-27", to:"2026-09-27", back:"2026-09-28",
  sum:200, dep:800, paid:true, sent:true, depTaken:false,
  note:"оренда оплачена, застава 800 ₴ — накладеним платежем, прийде за ТТН. Відправили 23.09, оренда в неділю 27.09, у понеділок 28.09 відправляють назад. Дві маски в комплекті."},
 {id:"b-rats-1101", type:"rent", costume:"Щур ×3", client:"бронь з Direct", city:"Харків",
  ttn:"", ship:"2026-10-31", from:"2026-11-01", to:"2026-11-01", back:"2026-11-02",
  sum:750, dep:2400, paid:true,
  note:"оренда 750 ₴ уже оплачена. Три щури: віддаємо 31.10, оренда 01.11, повертають 02.11. Заставу беремо при видачі."}
];
/* Старі демо-записи, які треба прибрати з браузера Аліни */
window.OBLIK_DROP = function(o){
 return (o.client==="anastasia (Direct)" && String(o.id).charAt(0)==="z") ||
        (o.costume==="Павук" && o.ship==="2026-09-25");
};

/* Разові виправлення записів у браузері Аліни. Кожне застосовується один раз (позначка fx1). */
window.OBLIK_FIX = function(o){
 // 20.12: покупець відмовився від велюрового Діда (посилка їде назад), костюм знову в оренді
 if(o.id==="s-velur-1219" && !o.fx6){o.cancel=true;o.cancelAt="2026-12-20";o.paid=false;o.note="Відмова 20.12: посилка їде назад, не продано";o.fx6=true;return true}
 if(o.type!=="rent")return false;
 // 15.12: сніговик 13.12, заявка 1212-dxks — клієнтка скасувала, передоплата 150 ₴ лишилась; нову дату призначить пізніше
 if(!o.fx5 && JSON.stringify(o).indexOf("1212-dxks")>=0){
  o.cancel=true;o.cancelAt="2026-12-15";o.depTaken=false;o.depBack=false;
  o.note=(o.note||"")+" · Скасовано 15.12: передоплату не повертаємо, клієнтка попросить іншу дату";o.fx5=true;return true;
 }
 // 3 щури, OLX, 0665385327, оренда 01.11, повернення 02.11 — костюми ще в клієнта, застава 2000 у мене
 if(!o.fx2 && String(o.client||"").replace(/\D/g,"").indexOf("0665385327")>=0 && o.from==="2026-11-01"){
  o.returned=false;o.returnedAt="";o.done=false;o.depBack=false;o.depBackAt="";
  o.depTaken=true;o.depTakenAt=o.depTakenAt||o.from;o.fx2=true;return true;
 }
 // 3 щури, Турка (Львівська обл.), Viber — відправка поштою 02.11
 if(!o.fx3 && /Турка/i.test(o.client||"") && !o.pickup && (o.from||"")>="2026-11-02"){o.ship="2026-11-02";o.fx3=true;return true}
 // Поліна: оплачено, застава не взята
 if(!o.fx4 && o.id==="a-polina-1105"){o.paid=true;o.prepay=0;o.depTaken=false;o.depBack=false;o.fx4=true;return true}
 if(o.fx1)return false;
 // замовлення на 4 щури на 15.10, телефон 0985680010 — самовивіз, ще не віддали
 if(String(o.client||"").replace(/\D/g,"").indexOf("0985680010")>=0 && /Щур/.test(o.costume||"") && o.from==="2026-10-15"){
  o.pickup=true;o.ship=o.from;o.back=o.to||o.from;o.ttn="";o.sent=false;o.fx1=true;return true;
 }
 return false;
};
