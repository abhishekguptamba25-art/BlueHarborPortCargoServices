// ---- Sample data (a real system would load this from a database) ----
var containers = {
  BHCU1001:{customer:"Sharma Textiles",status:"Discharged",location:"Yard Block C, Row 14",eta:"Ready for pickup tomorrow, 10:00 AM",partner:"Terminal crew B (Crane 3)",contact:"+91 2838 000 011",cargo:"Cotton fabric, 1 x 40-foot container",progress:50},
  BHCU1002:{customer:"Gujarat Agro Exports",status:"Gate Out",location:"Left terminal, Gate 2",eta:"Released today at 11:20 AM",partner:"Transporter: Patel Roadways",contact:"+91 2838 000 012",cargo:"Groundnuts, 1 x 20-foot container",progress:100},
  BHCU1003:{customer:"Metro Auto Parts",status:"Customs Hold",location:"Inspection Bay 2",eta:"Expected release in 24 to 36 hours",partner:"Customs desk: Anil Mehta",contact:"+91 2838 000 013",cargo:"Machine parts, 1 x 20-foot container",progress:70},
  BHCU1004:{customer:"Fresh Fruit Imports",status:"In Yard",location:"Reefer Zone A, Plug 22",eta:"Ready for pickup today, 5:00 PM",partner:"Yard team: Ketan Solanki",contact:"+91 2838 000 014",cargo:"Apples (refrigerated), 1 x 40-foot container",progress:85}
};
var kpi = {containers:4820,vessels:38,tonnes:61400,hours:28.5,pending:312,berth:91.2};
var week = [["Mon",720,38],["Tue",698,45],["Wed",745,41],["Thu",710,52],["Fri",760,30],["Sat",640,36],["Sun",547,26]];

function fmt(n){return n.toLocaleString("en-IN");}

// ---- Dashboard KPIs ----
var items = [["Containers handled (week)",fmt(kpi.containers),""],["Vessel arrivals (week)",fmt(kpi.vessels),""],
  ["Cargo processed (tonnes)",fmt(kpi.tonnes),""],["Avg turnaround",kpi.hours+" hrs",""],
  ["Pending containers",fmt(kpi.pending),"warn"],["Vessels berthed on time",kpi.berth+"%",""]];
document.getElementById("kpis").innerHTML = items.map(function(i){
  return '<div class="kpi '+i[2]+'"><span>'+i[0]+'</span><b>'+i[1]+'</b></div>';}).join("");

// ---- Chart (drawn with plain HTML, no libraries) ----
var max = Math.max.apply(null, week.map(function(w){return w[1];}));
document.getElementById("chart").innerHTML = week.map(function(w){
  return '<div class="col"><div class="bars"><i class="d" style="height:'+(w[1]/max*100)+'%" title="'+w[1]+' handled"></i>'+
  '<i class="l" style="height:'+(w[2]/max*100)+'%" title="'+w[2]+' held"></i></div><span>'+w[0]+' ('+w[1]+'/'+w[2]+')</span></div>';}).join("");

// ---- Track container (the interactive business feature) ----
function track(id){
  var out = document.getElementById("result");
  var key = id.trim().toUpperCase();
  var s = containers[key];
  if(!s){out.innerHTML='<p class="err">No container found for "'+id.replace(/[<>&]/g,"")+'". Check the ID and try again, for example BHCU1002.</p>';return;}
  out.innerHTML='<div class="card '+s.status.replace(/\s/g,"")+'"><h3>'+key+': '+s.status+'</h3><div class="prog"><span style="width:'+s.progress+'%"></span></div><dl>'+
  '<dt>Customer</dt><dd>'+s.customer+'</dd><dt>Cargo</dt><dd>'+s.cargo+'</dd><dt>Current location</dt><dd>'+s.location+'</dd><dt>Pickup / release</dt><dd>'+s.eta+
  '</dd><dt>Handled by</dt><dd>'+s.partner+'</dd><dt>Contact</dt><dd><a href="tel:'+s.contact.replace(/\s/g,"")+'">'+s.contact+'</a></dd></dl></div>';
}
document.getElementById("trackForm").addEventListener("submit",function(e){e.preventDefault();track(document.getElementById("trackId").value);});
document.querySelectorAll(".chip").forEach(function(c){c.addEventListener("click",function(){
  document.getElementById("trackId").value=c.dataset.id;track(c.dataset.id);});});

// ---- Services -> prefill enquiry form ----
document.querySelectorAll("[data-service]").forEach(function(a){a.addEventListener("click",function(){
  document.getElementById("service").value=a.dataset.service;});});

// ---- Enquiry form ----
document.getElementById("enquiry").addEventListener("submit",function(e){
  e.preventDefault();
  var ref="ENQ"+Math.floor(1000+Math.random()*9000);
  var n=document.getElementById("name").value;
  document.getElementById("sent").innerHTML="Thank you, "+n.replace(/[<>&]/g,"")+". Your enquiry "+ref+" is recorded. Our team replies within one working day.";
  this.reset();
});

// ---- Vessels at berth on the home page ----
setInterval(function(){document.getElementById("liveTemp").textContent=3+Math.floor(Math.random()*3);},3000);
