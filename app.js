
var WA_NUMBER = "923000000000";
function waDisplay(){ return "+" + WA_NUMBER.slice(0,2) + " " + WA_NUMBER.slice(2,5) + " " + WA_NUMBER.slice(5); }
document.getElementById("waDisplay").textContent = waDisplay();
document.getElementById("footWa").textContent = "WhatsApp: " + waDisplay() + " · Karachi";
function fmt(n){ return "PKR " + n.toLocaleString("en-PK"); }

var SERVICES = [
 {img:window.__PIMGS[5], name:"Bridal Makeup", desc:"Signature full-glam bridal look with lashes, hairstyling and dupatta setting.", price:35000, alt:"Bride in red lehenga with gold jewellery"},
 {img:window.__PIMGS[6], name:"Party Makeup", desc:"Evening glam for dinners, engagements and events — soft or full, your call.", price:8000, alt:"Woman with glamorous party makeup and sequinned outfit"},
 {img:window.__PIMGS[7], name:"Mehndi Look", desc:"Bright, joyful colour that pops against yellow, green and orange outfits.", price:15000, alt:"Mehndi bride in green outfit with henna on her hands"},
 {img:window.__PIMGS[8], name:"Walima Look", desc:"Soft, luminous pastels and a fresh finish for your walima day.", price:30000, alt:"Bride with soft pink walima makeup and curled hair"},
 {img:window.__PIMGS[9], name:"HD Makeup", desc:"High-definition base that looks like skin in person and perfect on camera.", price:12000, alt:"Makeup artist applying foundation with a brush"},
 {img:window.__PIMGS[10], name:"Airbrush Makeup", desc:"Feather-light, long-wear airbrush finish for all-day events.", price:18000, alt:"Airbrush makeup being applied"},
 {img:window.__PIMGS[11], name:"Hairstyling", desc:"Bridal buns, soft curls, braids and party hairstyles with setting.", price:6000, alt:"Elegant bridal updo hairstyle"},
 {img:window.__PIMGS[12], name:"Saree / Lehenga Draping", desc:"Neat, secure draping and dupatta setting that stays put all night.", price:4000, alt:"Woman in an elegantly draped saree"}
];
var svcGrid = document.getElementById("svcGrid");
SERVICES.forEach(function(s){
  var d = document.createElement("article"); d.className = "card reveal";
  d.innerHTML = '<img src="'+s.img+'" alt="'+s.alt+'" loading="lazy"><div class="card-body"><h3>'+s.name+'</h3><p>'+s.desc+'</p>'+
    '<div class="price-row"><span class="price">'+fmt(s.price)+'</span><button class="book-mini" type="button">Book</button></div></div>';
  d.querySelector("button").addEventListener("click", function(){ preselect(s.name); });
  svcGrid.appendChild(d);
});

var LOOKS = [
 {img:window.__PIMGS[13], name:"Signature Bridal", desc:"Reds, gold shimmer & full glam", price:35000},
 {img:window.__PIMGS[14], name:"Soft Walima", desc:"Pastels, glow & soft curls", price:30000},
 {img:window.__PIMGS[15], name:"Mehndi Pop", desc:"Bright colour & joyful finish", price:15000},
 {img:window.__PIMGS[16], name:"Party Glam", desc:"Smoky eyes & nude lips", price:8000}
];
var SHADES = [
 {name:"Classic Red — matte", color:"#b3001b", add:0},
 {name:"Rose Pink — satin", color:"#e75480", add:0},
 {name:"Berry Plum — matte", color:"#7b1e4f", add:500},
 {name:"Nude Peach — gloss", color:"#d98a68", add:500},
 {name:"Coral Glow — satin", color:"#ff6f61", add:0},
 {name:"Mauve Dream — gloss", color:"#a2678a", add:500}
];
var curLook = 0, curShade = 1;
var lookBtns = document.getElementById("lookBtns"), shadesEl = document.getElementById("shades");
LOOKS.forEach(function(l,i){
  var b = document.createElement("button"); b.className = "look-btn"; b.type = "button";
  b.innerHTML = "<b>"+l.name+"</b><span>"+l.desc+" · "+fmt(l.price)+"</span>";
  b.addEventListener("click", function(){ curLook = i; renderLook(); });
  lookBtns.appendChild(b);
});
SHADES.forEach(function(s,i){
  var b = document.createElement("button"); b.className = "shade"; b.type = "button";
  b.style.background = "radial-gradient(circle at 32% 28%, rgba(255,255,255,.35), transparent 45%), " + s.color;
  b.setAttribute("aria-label", s.name);
  b.addEventListener("click", function(){ curShade = i; renderLook(); });
  shadesEl.appendChild(b);
});
function renderLook(){
  var l = LOOKS[curLook], s = SHADES[curShade];
  var img = document.getElementById("lookImg");
  if(img.getAttribute("src") !== l.img){
    img.style.opacity = 0;
    setTimeout(function(){ img.src = l.img; img.alt = l.name + " makeup look";
      img.onload = function(){ img.style.opacity = 1; };
      setTimeout(function(){ img.style.opacity = 1; }, 300); }, 150);
  }
  document.getElementById("lookName").textContent = l.name;
  document.getElementById("lookDesc").textContent = l.desc;
  document.getElementById("tint").style.background = s.color;
  document.getElementById("shadeName").textContent = "Shade: " + s.name + (s.add ? " (+" + fmt(s.add) + " premium finish)" : " (included)");
  document.getElementById("lookPrice").textContent = fmt(l.price + s.add);
  Array.prototype.forEach.call(lookBtns.children, function(b,i){ b.classList.toggle("active", i === curLook); });
  Array.prototype.forEach.call(shadesEl.children, function(b,i){ b.classList.toggle("active", i === curShade); });
}
renderLook();
document.getElementById("bookLook").addEventListener("click", function(){
  preselect(LOOKS[curLook].name + " (" + SHADES[curShade].name + ")");
});

var GALLERY = [
 {img:window.__PIMGS[17], cat:"Bridal", title:"Golden Bridal", sub:"Baraat day glam", alt:"Bride in golden outfit with heavy jewellery"},
 {img:window.__PIMGS[18], cat:"Party", title:"Smoky Evening", sub:"Party glam eyes", alt:"Woman with smoky eye party makeup"},
 {img:window.__PIMGS[19], cat:"Mehndi", title:"Mehndi Hands", sub:"Yellow & henna", alt:"Mehndi bride in yellow framing her face with henna hands"},
 {img:window.__PIMGS[20], cat:"Walima", title:"Pastel Walima", sub:"Soft lilac glow", alt:"Walima bride in lilac with pearl jewellery"},
 {img:window.__PIMGS[21], cat:"Bridal", title:"Candlelight Bride", sub:"Deep red & gold", alt:"Bride in red by candlelight"},
 {img:window.__PIMGS[22], cat:"Party", title:"Pink Party Glow", sub:"Blush & shimmer", alt:"Woman with pink party makeup"},
 {img:window.__PIMGS[23], cat:"Mehndi", title:"Mehndi Colour Palette", sub:"Brights for the dholki", alt:"Colourful eyeshadow palette with brushes"},
 {img:window.__PIMGS[24], cat:"Walima", title:"Fresh Walima Skin", sub:"Natural luminous base", alt:"Woman with natural glowing makeup"}
];
var filtersEl = document.getElementById("filters"), galEl = document.getElementById("gal");
["All","Bridal","Party","Mehndi","Walima"].forEach(function(f,i){
  var b = document.createElement("button"); b.className = "filter" + (i===0 ? " active" : ""); b.textContent = f; b.type = "button";
  b.addEventListener("click", function(){
    Array.prototype.forEach.call(filtersEl.children, function(x){ x.classList.remove("active"); });
    b.classList.add("active");
    Array.prototype.forEach.call(galEl.children, function(fig){
      fig.classList.toggle("hide", f !== "All" && fig.dataset.cat !== f);
    });
  });
  filtersEl.appendChild(b);
});
GALLERY.forEach(function(g){
  var fig = document.createElement("figure"); fig.dataset.cat = g.cat; fig.className = "reveal";
  fig.setAttribute("role","button"); fig.setAttribute("tabindex","0");
  fig.innerHTML = '<img src="'+g.img+'" alt="'+g.alt+'" loading="lazy"><figcaption>'+g.title+'<small>'+g.cat+' · '+g.sub+'</small></figcaption>';
  function open(){
    document.getElementById("lbImg").src = g.img;
    document.getElementById("lbImg").alt = g.alt;
    document.getElementById("lbCap").textContent = g.title + " — " + g.cat;
    document.getElementById("lightbox").classList.add("open");
  }
  fig.addEventListener("click", open);
  fig.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); open(); } });
  galEl.appendChild(fig);
});
var lb = document.getElementById("lightbox");
document.getElementById("lbClose").addEventListener("click", function(){ lb.classList.remove("open"); });
lb.addEventListener("click", function(e){ if(e.target === lb) lb.classList.remove("open"); });
document.addEventListener("keydown", function(e){ if(e.key === "Escape") lb.classList.remove("open"); });

document.getElementById("baBefore").src = document.querySelector("#ba > img").src;
var baRange = document.getElementById("baRange");
function setBA(v){
  document.getElementById("baWrap").style.width = v + "%";
  document.getElementById("baLine").style.left = v + "%";
  document.getElementById("baHandle").style.left = v + "%";
  var w = document.getElementById("ba").clientWidth;
  document.querySelector("#baWrap img").style.width = w + "px";
}
baRange.addEventListener("input", function(){ setBA(baRange.value); });
window.addEventListener("resize", function(){ setBA(baRange.value); });
setBA(50);

var PACKS = [
 {name:"Mehndi + Baraat", price:45000, hot:false, items:["Mehndi look with hairstyling","Signature bridal makeup","Dupatta setting on both days","Lashes included"]},
 {name:"Full Wedding Week", price:70000, hot:true, items:["Mehndi, baraat & walima looks","Hairstyling on all three days","Draping & dupatta setting","Touch-up kit for the bride","Priority date blocking"]},
 {name:"Bride + Family", price:95000, hot:false, items:["Full wedding week for the bride","Party makeup for 4 family members","Hairstyling for family included","Home service in Karachi"]}
];
var packsEl = document.getElementById("packs");
PACKS.forEach(function(p){
  var d = document.createElement("article"); d.className = "pack reveal" + (p.hot ? " hot" : "");
  d.innerHTML = (p.hot ? '<span class="tag">Complete Bundle</span>' : "") + "<h3>"+p.name+"</h3><div class='amt'>"+fmt(p.price)+"</div><span>sample package price</span><ul>"+
    p.items.map(function(i){ return "<li>"+i+"</li>"; }).join("") + "</ul>"+
    '<button class="btn '+(p.hot ? "btn-grad" : "btn-ghost")+'" type="button">Book This Package</button>';
  d.querySelector("button").addEventListener("click", function(){ preselect(p.name + " package"); });
  packsEl.appendChild(d);
});

var FAQS = [
 ["How early should I book my bridal date?","Wedding-season dates (especially weekends) fill weeks ahead. As soon as your date is fixed, message on WhatsApp to block it — a small advance confirms the booking."],
 ["Do you come home, or do I come to the studio?","Both. The studio is in Karachi, and home service is available across the city. Travel is quoted by area when you book."],
 ["What is the difference between HD and airbrush?","HD is a hand-applied high-definition base with a skin-like finish. Airbrush is sprayed in fine layers — lighter feeling and very long-wearing. We will suggest the right one for your skin and event length."],
 ["Is hairstyling and draping included?","Bridal and walima looks include hairstyling and dupatta setting. For party makeup you can add hairstyling or saree/lehenga draping as extras."],
 ["Can you match makeup to my outfit colour?","Yes — send a photo of your outfit on WhatsApp before the day and we will plan shades around it. The Look & Shade Picker above is a fun place to start."],
 ["Are the prices on this page final?","They are sample prices for guidance. Your final quote depends on the date, venue area and number of people, and is confirmed on WhatsApp before booking."]
];
var faqEl = document.getElementById("faqList");
FAQS.forEach(function(f){
  var d = document.createElement("details");
  d.innerHTML = "<summary>"+f[0]+"</summary><p>"+f[1]+"</p>";
  faqEl.appendChild(d);
});

var sel = document.getElementById("fService");
SERVICES.map(function(s){ return s.name; }).concat(LOOKS.map(function(l){ return l.name; }))
  .concat(PACKS.map(function(p){ return p.name + " package"; })).concat(["Something else"])
  .filter(function(v,i,a){ return a.indexOf(v) === i; })
  .forEach(function(name){ var o = document.createElement("option"); o.textContent = name; sel.appendChild(o); });
function preselect(name){
  var found = false;
  Array.prototype.forEach.call(sel.options, function(o){ if(o.textContent === name){ sel.value = name; found = true; } });
  if(!found){
    var o = document.createElement("option"); o.textContent = name; sel.appendChild(o); sel.value = name;
  }
  document.getElementById("booking").scrollIntoView({behavior:"smooth"});
  document.getElementById("formMsg").textContent = "Selected: " + name + " — now add your name and date.";
}
function buildMsg(){
  var name = document.getElementById("fName").value.trim();
  var date = document.getElementById("fDate").value;
  var area = document.getElementById("fArea").value.trim();
  var notes = document.getElementById("fNotes").value.trim();
  var lines = ["Assalam-o-Alaikum Glow by Zara! I want to book makeup.",
    "Name: " + (name || "-"),
    "Service: " + sel.value,
    "Event date: " + (date || "-")];
  if(area) lines.push("Venue area: " + area);
  if(notes) lines.push("Notes: " + notes);
  lines.push("Please confirm availability and final price. Shukriya!");
  return lines.join("\n");
}
document.getElementById("bookForm").addEventListener("submit", function(e){
  e.preventDefault();
  window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(buildMsg()), "_blank");
  document.getElementById("formMsg").textContent = "WhatsApp opened with your booking message — just press send there.";
});
document.getElementById("copyBtn").addEventListener("click", function(){
  var msg = buildMsg();
  function done(){ document.getElementById("formMsg").textContent = "Message copied — paste it anywhere to send."; }
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(msg).then(done, done); }
  else {
    var ta = document.createElement("textarea"); ta.value = msg; document.body.appendChild(ta);
    ta.select(); try{ document.execCommand("copy"); }catch(err){} document.body.removeChild(ta); done();
  }
});

var io = new IntersectionObserver(function(entries){
  entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
