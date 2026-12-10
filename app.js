
var S={id:"JP1001",name:"DIVYANSH SINGH",cls:"Class 10-A",roll:"10-A / 07",sess:"2026-2027"};
var fees=[
 {m:"Apr 2026",a:1000,st:"paid",d:"05-04-2026",r:"RCP-26041"},
 {m:"May 2026",a:1000,st:"paid",d:"04-05-2026",r:"RCP-26088"},
 {m:"Jun 2026",a:1000,st:"paid",d:"03-06-2026",r:"RCP-26130"},
 {m:"Jul 2026",a:1000,st:"paid",d:"07-07-2026",r:"RCP-26192"},
 {m:"Aug 2026",a:1000,st:"paid",d:"06-08-2026",r:"RCP-26241"},
 {m:"Sep 2026",a:1000,st:"due"},
 {m:"Oct 2026",a:1000,st:"due"},
 {m:"Nov 2026",a:1000,st:"due"},
 {m:"Dec 2026",a:1000,st:"due"}];
var att={
 "2026-11":{wd:20,map:{2:1,3:1,4:1,5:2,6:1,7:1,9:2,10:1,11:2,12:1,13:1,16:1,17:1,18:1,19:1,20:1,21:1,23:2,24:1,25:2,26:2,27:1,28:2,30:1}},
 "2026-12":{wd:8,map:{1:1,2:1,3:1,4:1,7:1,8:2,9:1,10:1}}};
var notifs=[
 {n:1,d:"10-12-2026 12:27",t:"Attendance",b:"Your ward ANKUSH PATEL of class 10th has left the campus at 10/12/2026 12:26. JP Public School"},
 {n:2,d:"10-12-2026 12:17",t:"Attendance",b:"Your ward DILIP GUPTA of class 10th has entered the campus at 10/12/2026 12:17. JP Public School"},
 {n:3,d:"09-12-2026 14:05",t:"Circular",b:"Half-yearly report cards will be distributed on 14 Dec (Saturday) between 10 AM - 1 PM. Parents are requested to attend."},
 {n:4,d:"08-12-2026 09:40",t:"Fee Reminder",b:"Fee for Sep-Dec 2026 is pending. Pay online from the app or at the school counter before 20 Dec to avoid late fine."},
 {n:5,d:"06-12-2026 11:00",t:"Homework",b:"Science holiday homework uploaded. Check the Homework section."}];
var hw=[
 {s:"Science",t:"Chapter 6: Life Processes - answer Q1-Q12 in notebook. Draw the diagram of the human heart.",by:"Mr. Verma",d:"Due 12 Dec"},
 {s:"Mathematics",t:"Ex 8.2 complete (Q1-Q10). Extra: 5 word problems on quadratic equations.",by:"Mrs. Gupta",d:"Due 11 Dec"},
 {s:"English",t:"Write an application to the Principal about the library. 150 words.",by:"Ms. Rani",d:"Due 13 Dec"},
 {s:"Hindi",t:"Lesson 4-5 revise. 10 difficult words + meanings in the notebook.",by:"Mr. Tiwari",d:"Due 12 Dec"}];
var results=[
 {e:"Half-Yearly (Oct 2026)",rows:[["Hindi",72,90],["English",65,90],["Mathematics",58,90],["Science",66,90],["Social Science",74,90],["Computer",88,100]]},
 {e:"Unit Test 2 (Sep 2026)",rows:[["Hindi",40,50],["English",36,50],["Mathematics",33,50],["Science",38,50],["Social Science",41,50],["Computer",48,50]]}];
var tt={"Mon":[["I","Hindi"],["II","English"],["III","Mathematics"],["IV","Science"],["V","Social Science"],["VI","Computer"],["VII","Games"]],"Tue":[["I","Mathematics"],["II","Science"],["III","Hindi"],["IV","English"],["V","Drawing"],["VI","Library"],["VII","Games"]],"Wed":[["I","English"],["II","Hindi"],["III","Social Science"],["IV","Mathematics"],["V","Science"],["VI","Music"],["VII","Games"]],"Thu":[["I","Science"],["II","Mathematics"],["III","Computer"],["IV","Hindi"],["V","English"],["VI","Games"],["VII","Sports"]],"Fri":[["I","Social Science"],["II","Computer"],["III","Science"],["IV","Mathematics"],["V","Hindi"],["VI","English"],["VII","Games"]],"Sat":[["I","Hindi"],["II","English"],["III","Science"],["IV","Social Science"],["V","Mathematics"],["VI","Activity"],["VII","Games"]]};
var extt=[["18 Dec 2026","Friday","Pre-Board I - Hindi & English"],["21 Dec 2026","Monday","Pre-Board I - Mathematics"],["23 Dec 2026","Wednesday","Pre-Board I - Science"],["26 Dec 2026","Saturday","Pre-Board I - Social Science & Computer"]];
var syl=[["Hindi","Gadya: Kabir ke pad, Meera ke pad; Padya: Aws ki kahani; Vyakaran: ras, alankar"],["English","A Letter to God, Nelson Mandela, Dust of Snow; Grammar: tenses, reported speech"],["Mathematics","Real Numbers, Polynomials, Pair of Linear Equations, Triangles, Trigonometry"],["Science","Chemical Reactions, Acids-Bases, Life Processes, Light - Reflection & Refraction"],["Social Science","Nationalism in India, Resources & Development, Power Sharing, Federalism"],["Computer","HTML basics, CSS styling, Introduction to Python, Loops"]];
var circ=[["05-12-2026","Winter uniform mandatory from 15 Dec."],["28-11-2026","PTM for classes 9-10 on Saturday 5 Dec, 10 AM."],["20-11-2026","Annual Sports Day 10 Jan 2027. Registration open at the office."]];
var gal=[["Science Exhibition","12 Dec 2026"],["Independence Day","15 Aug 2026"],["Annual Function","02 Nov 2026"],["Sports Meet","18 Oct 2026"]];
var curPage="dash", curMonth="2026-12";

function $(i){return document.getElementById(i)}
function toast(t){var e=$("toast");e.textContent=t;e.classList.add("on");setTimeout(function(){e.classList.remove("on")},2200)}
function side(o){$("side").classList.toggle("open",!!o);$("mask").classList.toggle("on",!!o)}
function mclose(i){$(i).classList.remove("on")}
function doLogin(){
 if($("uid").value.trim().toUpperCase()!=="JP1001"||$("pwd").value!=="demo123"){toast("Wrong User ID or Password. Use JP1001 / demo123");return}
 $("login").style.display="none";$("hdr").style.display="flex";$("app").style.display="block";go("dash");setTimeout(showNotif,600);
}
function logout(){$("login").style.display="flex";$("hdr").style.display="none";$("app").style.display="none";side(0)}
function showNotif(){
 var h='<div class="mbox" style="position:relative"><button class="mx" onclick="this.parentNode.parentNode.remove()">&#10005;</button><div style="text-align:center;font-size:40px;color:#e8901c">&#10071;</div><h3>Notification</h3><table class="tb ntf"><tr><th>S.No</th><th>Date</th><th>Notification</th></tr>';
 notifs.forEach(function(n){h+='<tr><td>'+n.n+'</td><td>'+n.d+'</td><td><b>'+n.t+'</b><br>'+n.b+'</td></tr>'});
 h+='</table></div>';
 var m=document.createElement("div");m.className="modal on";m.innerHTML=h;document.body.appendChild(m);
 m.addEventListener("click",function(e){if(e.target===m)m.remove()});
}
function attPct(k){var m=att[k];if(!m)return 0;var p=0,c=0;for(var d in m.map){c++;if(m.map[d]===1)p++}return c?Math.round(p/c*100):0}
var T={dash:"DASHBOARD",att:"ATTENDANCE",attlog:"ATTENDANCE LOG",hw:"HOMEWORK",fee:"FEES & PAYMENT",res:"RESULT",tt:"DAILY TIMETABLE",notif:"NOTIFICATIONS",notes:"ACADEMIC NOTES",vid:"ACADEMIC VIDEO",pyq:"PREVIOUS YEAR PAPERS",gal:"NEWS GALLERY",syl:"SYLLABUS",circ:"CIRCULAR",extt:"EXAM TIME TABLE",leave:"APPLY LEAVE",cert:"APPLY CERTIFICATE",contact:"CONTACT US"};
function go(p){
 side(0);curPage=p;
 $("hT").textContent=T[p]||"JP PUBLIC SCHOOL";$("app").innerHTML=P[p]();window.scrollTo(0,0);
 if(p==="tt")ttDay(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][new Date().getDay()]||"Mon",null,true);
}
var P={};
P.dash=function(){
 var due=fees.filter(function(f){return f.st==="due"}).length*1000;
 var pct=attPct("2026-12");
 var tiles=[["att","&#128100;","Attendance"],["hw","&#128218;","Homework"],["fee","&#128179;","Fees"],["res","&#128203;","Result"],["tt","&#8862;","Timetable"],["pyq","&#128220;","PYQ"],["notes","&#128196;","Notes"],["vid","&#9654;&#65039;","Videos"],["gal","&#128247;","Gallery"],["syl","&#128218;","Syllabus"],["circ","&#128221;","Circular"],["extt","&#128197;","Exam Dates"],["leave","&#128694;","Apply Leave"],["cert","&#128203;","Certificate"],["notif","&#128276;","Notices"]];
 var h='<div class="hero"><div class="ava">D</div><div><b>'+S.name+'</b><p>'+S.cls+' &middot; '+S.sess+'</p><p>Roll: '+S.roll+'</p></div></div>';
 h+='<div class="stats"><div><div class="v ok">'+pct+'%</div><div class="l">Attendance</div></div><div><div class="v">'+fees.filter(function(f){return f.st==="paid"}).length+'/9</div><div class="l">Fee Paid</div></div><div><div class="v due">&#8377;'+due+'</div><div class="l">Due Fee</div></div></div>';
 h+='<div class="tiles">'+tiles.map(function(t){return '<button class="tile" onclick="go(\''+t[0]+'\')"><div class="em">'+t[1]+'</div><div class="nm">'+t[2]+'</div></button>'}).join("")+'</div>';
 h+='<div class="sec-t">Latest Updates</div><div class="card">'+notifs.slice(0,3).map(function(n){return '<div class="row"><div class="tx"><b>'+n.t+'</b><span>'+n.d+' &middot; '+n.b.slice(0,60)+'...</span></div></div>'}).join("")+'</div>';
 h+='<div class="note">JP Public School, Siswa Bazar &middot; Demo build by DS Tech Studio</div>';
 return h;
};
P.att=function(){
 var p=curMonth.split("-");var yy=+p[0],mm=+p[1];
 var first=new Date(yy,mm-1,1).getDay();var days=new Date(yy,mm,0).getDate();
 var names=["January","February","March","April","May","June","July","August","September","October","November","December"];
 var m=att[curMonth]||{wd:0,map:{}};
 var h='<div class="cal"><div class="hd"><button onclick="attNav(-1)">&lt;</button><b>'+names[mm-1].toUpperCase()+' '+yy+'</b><button onclick="attNav(1)">&gt;</button></div>';
 h+='<table><tr><th>SUN</th><th>MON</th><th>TUE</th><th>WED</th><th>THU</th><th>FRI</th><th>SAT</th></tr><tr>';
 for(var i=0;i<first;i++)h+='<td></td>';
 for(var day=1;day<=days;day++){
  var st=m.map[day]||0;var inner='';
  if(st===1)inner='<span class="dot d-p"></span>';else if(st===2)inner='<span class="dot d-a"></span>';else if(st===3)inner='<span class="dot d-l"></span>';
  h+='<td>'+(day===10&&curMonth==="2026-12"?'<span class="today">'+day+'</span>':day)+'<br>'+inner+'</td>';
  if((first+day)%7===0&&day<days)h+='</tr><tr>';
 }
 h+='</tr></table></div>';
 h+='<div class="leg"><span><span class="dot d-p"></span> Present</span><span><span class="dot d-a"></span> Absent</span><span><span class="dot d-l"></span> Leave</span></div>';
 var pc=attPct(curMonth);var c1=0,c2=0;for(var dd in m.map){if(m.map[dd]===1)c1++;if(m.map[dd]===2)c2++}
 h+='<div class="pct">'+pc+'% Attendance</div>';
 h+='<div class="sum3"><div><div class="l">Working Days</div><div class="v">'+m.wd+'</div></div><div><div class="l">Present</div><div class="v">'+c1+'</div></div><div><div class="l">Absent</div><div class="v red">'+c2+'</div></div></div>';
 return h;
};
function attNav(d){var p=curMonth.split("-");var m=+p[1]+d;if(m<1){m=12;p[0]--}if(m>12){m=1;p[0]++}curMonth=p[0]+"-"+(m<10?"0":"")+m;go("att")}
P.attlog=function(){
 var m=att[curMonth]||{wd:0,map:{}};var ks=Object.keys(m.map).sort(function(a,b){return b-a});
 var lab={1:["Present","g"],2:["Absent","r"],3:["Leave","y"]};
 var em={1:"&#9989;",2:"&#10060;",3:"&#127774;"};
 var h='<div class="card">'+ks.map(function(d){var l=lab[m.map[d]];return '<div class="row"><div class="em">'+em[m.map[d]]+'</div><div class="tx"><b>'+d+'-'+curMonth.split("-")[1]+'-'+curMonth.split("-")[0]+'</b><span>Marked by Class Teacher</span></div><span class="pill '+l[1]+'">'+l[0]+'</span></div>'}).join("")+'</div>';
 if(!ks.length)h='<div class="card"><div class="row"><div class="tx"><b>No records for this month</b><span>Use the arrows on the Attendance page to change month</span></div></div></div>';
 return h;
};
P.hw=function(){return hw.map(function(w){return '<div class="card" style="padding:14px"><b style="font-size:14px">'+w.s+'<span class="tag">'+w.d+'</span></b><p style="font-size:13px;color:#4a5190;margin-top:6px;line-height:1.5">'+w.t+'</p><p style="font-size:11.5px;color:#8a92c0;margin-top:8px">By '+w.by+'</p></div>'}).join("")};
P.notes=function(){return '<div class="card">'+syl.map(function(s){return '<div class="row"><div class="em">&#128196;</div><div class="tx"><b>'+s[0]+' Notes</b><span>PDF &middot; uploaded by teacher</span></div><button class="view" onclick="toast(\'Demo: PDF download started\')">Download</button></div>'}).join("")+'</div>'};
P.vid=function(){return '<div class="card">'+syl.map(function(s){return '<div class="row"><div class="em">&#9654;&#65039;</div><div class="tx"><b>'+s[0]+' - Video Lecture 1</b><span>Duration 12:40 &middot; by school teacher</span></div><button class="view" onclick="toast(\'Demo: video player\')">Watch</button></div>'}).join("")+'</div>'};
P.pyq=function(){return '<div class="card">'+[["2026","Half-Yearly Paper Set"],["2025","Annual Exam Paper Set"],["2025","Half-Yearly Paper Set"]].map(function(p){return '<div class="row"><div class="em">&#128220;</div><div class="tx"><b>Class 10 - '+p[1]+'</b><span>'+p[0]+' &middot; All subjects</span></div><button class="view" onclick="toast(\'Demo: PDF download started\')">View</button></div>'}).join("")+'</div>'};
P.res=function(){
 return results.map(function(r){
  var tot=0,max=0;r.rows.forEach(function(x){tot+=x[1];max+=x[2]});
  var pct=Math.round(tot/max*100);
  var h='<div class="card"><div style="padding:12px 14px;background:#f4f6ff;font-weight:700;font-size:14px;color:#2e3a8c">'+r.e+'</div><table class="tb"><tr><th>Subject</th><th>Marks</th><th>Out of</th></tr>'+r.rows.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td><td>'+x[2]+'</td></tr>'}).join("")+'<tr><td><b>Total</b></td><td><b>'+tot+'</b></td><td><b>'+max+'</b></td></tr></table>';
  h+='<div style="padding:12px 14px;display:flex;align-items:center;gap:10px"><span class="pill '+(pct>=60?'g':'y')+'">'+(pct>=60?'PASS':'NEEDS WORK')+' &middot; '+pct+'%</span><div class="bar" style="flex:1"><i style="width:'+pct+'%"></i></div><button class="view" onclick="toast(\'Demo: marksheet PDF\')">PDF</button></div></div>';
  return h}).join("");
};
P.tt=function(){
 var days=["Mon","Tue","Wed","Thu","Fri","Sat"];
 return '<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:6px">'+days.map(function(d){return '<button class="pill b" style="padding:7px 14px" data-day="'+d+'" onclick="ttDay(\''+d+'\')">'+d+'</button>'}).join("")+'</div><div id="ttB"></div>';
};
function ttDay(d){
 var btn=document.querySelector('.pill[data-day="'+d+'"]');
 if(btn){document.querySelectorAll('.pill[data-day]').forEach(function(b){b.className="pill b"});btn.className="pill r"}
 $("ttB").innerHTML='<div class="card"><table class="tb"><tr><th>Period</th><th>Subject</th></tr>'+tt[d].map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join("")+'</table></div>';
}
P.extt=function(){return '<div class="card"><table class="tb"><tr><th>Date</th><th>Day</th><th>Exam</th></tr>'+extt.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td><td>'+x[2]+'</td></tr>'}).join("")+'</table><div class="note" style="margin:10px">Admit card will be available 3 days before each exam.</div></div>'};
P.gal=function(){return gal.map(function(g){return '<div class="card" style="text-align:center"><div style="height:120px;background:linear-gradient(135deg,#7b8fe8,#4a5fc1);display:flex;align-items:center;justify-content:center;font-size:44px">&#128247;</div><div style="padding:10px"><b style="font-size:14px">'+g[0]+'</b><p style="font-size:12px;color:#7a82a8">'+g[1]+'</p></div></div>'}).join("")};
P.syl=function(){return syl.map(function(s){return '<div class="card" style="padding:13px 14px"><b style="font-size:14px;color:#2e3a8c">'+s[0]+'</b><p style="font-size:12.5px;color:#4a5190;margin-top:5px;line-height:1.5">'+s[1]+'</p></div>'}).join("")};
P.circ=function(){return '<div class="card">'+circ.map(function(c){return '<div class="row"><div class="em">&#128221;</div><div class="tx"><b>'+c[1]+'</b><span>'+c[0]+'</span></div></div>'}).join("")+'</div>'};
P.notif=function(){return '<div class="card"><table class="tb"><tr><th>S.No</th><th>Date</th><th>Notification</th></tr>'+notifs.map(function(n){return '<tr><td>'+n.n+'</td><td>'+n.d+'</td><td><b>'+n.t+'</b><br>'+n.b+'</td></tr>'}).join("")+'</table></div>'};
P.fee=function(){
 var paid=fees.filter(function(f){return f.st==="paid"}).reduce(function(a,f){return a+f.a},0);
 var due=fees.filter(function(f){return f.st==="due"}).reduce(function(a,f){return a+f.a},0);
 var h='<div class="fsum"><div><div class="v ok">&#8377;'+paid+'</div><div class="l">Paid</div></div><div><div class="v red">&#8377;'+due+'</div><div class="l">Due</div></div><div><div class="v">&#8377;'+(paid+due)+'</div><div class="l">Yearly</div></div></div>';
 h+='<div class="sec-t">Month-wise Fee Detail</div>';
 h+='<div class="card"><table class="tb"><tr><th>Sel</th><th>Month</th><th>Amount</th><th>Status</th><th>Paid On / Receipt</th></tr>';
 fees.forEach(function(f,i){
  h+='<tr><td>'+(f.st==="due"?'<input type="checkbox" class="fpick" data-i="'+i+'" onchange="feeSel()">':'')+'</td><td>'+f.m+'</td><td>&#8377;'+f.a+'</td>';
  h+='<td><span class="pill '+(f.st==="paid"?'g':'r')+'">'+f.st.toUpperCase()+'</span></td>';
  h+='<td class="receipt">'+(f.st==="paid"?f.d+'<br>'+f.r:'-')+'</td></tr>';
 });
 h+='</table></div>';
 h+='<div class="note">Tick unpaid months and pay in one go. Every payment gets a receipt number with date, saved against the student forever.</div>';
 h+='<div class="paybar"><div class="amt">Selected: <b id="payAmt">&#8377;0</b></div><button id="payBtn" disabled onclick="openPay()">Pay Now</button></div><div style="height:60px"></div>';
 return h;
};
function feeSel(){
 var t=0,any=false;document.querySelectorAll(".fpick").forEach(function(c){if(c.checked){t+=fees[+c.dataset.i].a;any=true}});
 $("payAmt").textContent='\u20B9'+t;$("payBtn").disabled=!any;return t;
}
function openPay(){
 var t=feeSel();if(!t)return;
 var ms=[];document.querySelectorAll(".fpick").forEach(function(c){if(c.checked)ms.push(fees[+c.dataset.i].m)});
 $("paySum").innerHTML='Paying <b>&#8377;'+t+'</b> for '+ms.join(", ");
 $("payModal").classList.add("on");
}
function payNow(method){
 var t=feeSel();var ms=[];var rcp="";
 document.querySelectorAll(".fpick").forEach(function(c){if(c.checked){var f=fees[+c.dataset.i];f.st="paid";f.d="10-12-2026";f.r="RCP-26"+(400+Math.floor(Math.random()*500));ms.push(f.m);if(!rcp)rcp=f.r}});
 mclose("payModal");
 $("recT").textContent="Payment Successful";
 $("recB").innerHTML='<b style="color:#1e9e5a">&#8377;'+t+'</b> via '+method+'<br>Months: '+ms.join(", ")+'<br>Receipt: <b>'+rcp+'</b><br>Date: 10 Dec 2026<br>School copy + parent copy, both saved.';
 $("recModal").classList.add("on");toast("Fee paid, receipt generated");
 setTimeout(function(){go("fee")},200);
}
P.leave=function(){return '<div class="card"><div class="form"><input placeholder="Date(s) of leave"><select><option>Reason...</option><option>Fever / Illness</option><option>Family function</option><option>Out of station</option><option>Other</option></select><textarea placeholder="Details (optional)"></textarea><button onclick="toast(\'Demo: leave application sent to Class Teacher\')">Submit Application</button></div><div class="note">The class teacher and principal both see the application instantly in their apps.</div></div>'};
P.cert=function(){return '<div class="card"><div class="form"><select><option>Certificate type...</option><option>Transfer Certificate</option><option>Character Certificate</option><option>Bonafide Certificate</option><option>Migration Certificate</option></select><textarea placeholder="Purpose of certificate"></textarea><button onclick="toast(\'Demo: application submitted, collect in 3 working days\')">Submit Application</button></div><div class="note">Track the status right here; school office signs digitally.</div></div>'};
P.contact=function(){return '<div class="card"><div class="row"><div class="em">&#127979;</div><div class="tx"><b>JP Public School</b><span>Bijapar Khas, Siswa Bazar, Maharajganj, UP 273163</span></div></div><div class="row"><div class="em">&#9742;&#65039;</div><div class="tx"><b>+91 90000 00000</b><span>Office, 8 AM - 3 PM</span></div></div><div class="row"><div class="em">&#9993;&#65039;</div><div class="tx"><b>jppublicschool@demo.in</b><span>Principal office</span></div></div><div class="note">In the live app this carries the school\'s real number; calls and WhatsApp open straight from here.</div></div>'};

$("pwd").addEventListener("keydown",function(e){if(e.key==="Enter")doLogin()});
