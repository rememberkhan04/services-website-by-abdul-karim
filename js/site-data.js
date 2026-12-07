import {supabase} from "./supabase-client.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const wa=n=>"https://wa.me/"+String(n||"").replace(/\D/g,"");
const price=s=>s.pricing_unit==="custom"?"Contact for price":Number(s.price||0).toLocaleString("en-PK")+" PKR / "+({per_visit:"Per Visit",per_day:"Per Day",per_month:"Per Month"}[s.pricing_unit]||"");
async function load(){
 const [sr,rr]=await Promise.all([supabase.from("site_settings").select("*").eq("id",1).maybeSingle(),supabase.from("services").select("*").eq("active",true).order("sort_order").order("name")]);
 const s=sr.data,services=rr.data||[];
 if(s){
  document.querySelectorAll('a[href*="wa.me"]').forEach(a=>{a.href=wa(s.whatsapp_number);});
  document.querySelectorAll('a[href^="tel:"]').forEach(a=>{a.href="tel:"+String(s.whatsapp_number||"").replace(/\D/g,"");});
  document.querySelectorAll(".footer-contact p").forEach(p=>p.innerHTML='<i class="fa-solid fa-location-dot"></i> '+esc(s.address));
  document.querySelectorAll(".footer-contact a[href^='tel:']").forEach(a=>a.textContent=s.contact_phone);
  document.querySelectorAll(".map-frame").forEach(f=>{if(s.map_embed_url)f.src=s.map_embed_url;let a=f.parentElement.querySelector(".map-open-link");if(!a){a=document.createElement("a");a.className="map-open-link";a.textContent="Open location in Google Maps";a.style.cssText="display:inline-block;margin-top:10px;color:#12352d;font-size:12px;font-weight:700";f.insertAdjacentElement("afterend",a);}a.href=s.map_link||s.map_embed_url;a.target="_blank";a.rel="noopener";});
  document.querySelectorAll(".contact-item").forEach(el=>{const t=el.querySelector("b")?.textContent,small=el.querySelector("small");if(!small)return;if(t==="Call Kamil"){const a=document.createElement("a");a.href="tel:"+s.whatsapp_number;a.textContent=s.contact_phone;small.replaceChildren(a);}if(t==="Business location")small.textContent=s.address;if(t==="WhatsApp"){const a=document.createElement("a");a.href=wa(s.whatsapp_number);a.textContent="Chat directly with Kamil";small.replaceChildren(a);}});
  [["Facebook",s.facebook_url],["TikTok",s.tiktok_url],["Instagram",s.instagram_url]].forEach(([name,url])=>document.querySelectorAll(".social-links a[aria-label='"+name+"']").forEach(a=>{if(url){a.href=url;a.target="_blank";a.rel="noopener";}else a.hidden=true;}));
  window.KAMIL_WHATSAPP_NUMBER=String(s.whatsapp_number||"").replace(/\D/g,"");window.KAMIL_OWNER_NAME=s.owner_name||"Kamil Hussain";document.querySelectorAll(".brand").forEach(el=>{const t=el.querySelector("span:last-child");if(t&&s.business_name)t.innerHTML=esc(s.business_name)+"<small>GILGIT · GB</small>";});
 }
 if(!services.length)return;
 const grid=document.querySelector("#services .service-grid");
 if(grid)grid.innerHTML=services.map((s,i)=>homeCard(s,i)).join("");
 const details=document.querySelector(".service-detail-grid");
 if(details)details.innerHTML=services.map(s=>detailCard(s)).join("");
 const select=document.querySelector("#whatsapp-contact-form select[name=service]");if(select){select.innerHTML='<option value="">Choose a service</option>'+services.map(x=>'<option>'+esc(x.name)+'</option>').join("")+'<option>Other enquiry</option>';}
 document.querySelectorAll(".book-service").forEach(b=>b.addEventListener("click",()=>{const f=document.querySelector("#booking-form");if(f){f.dataset.service=b.dataset.service;f.dataset.price=b.dataset.price;const n=document.querySelector("#booking-service-name"),p=document.querySelector("#booking-price");if(n)n.textContent=b.dataset.service;if(p)p.textContent=b.dataset.price;const modal=document.querySelector("#booking-modal");if(modal){modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");document.body.classList.add("booking-open");}}}));
}
function homeCard(s,i){const icons={plumbing:"fa-faucet-drip",electrical:"fa-bolt",carpentry:"fa-hammer",welding:"fa-fire-burner"};const photo=s.image_url?' style="background-image:url(\''+esc(s.image_url)+'\')"':"";const p=esc(price(s));const fallback=({ "room-for-rent":"photo-room","house-for-rent":"photo-house" }[s.slug]||("photo-"+s.slug));return '<article class="service-card" data-service="'+esc(s.name.toLowerCase())+'"><div class="service-photo '+fallback+'"'+photo+'><span class="photo-number">0'+(i+1)+'</span><span class="photo-tag">SERVICE</span></div><div class="service-info"><span class="service-icon"><i class="fa-solid '+(icons[s.slug]||"fa-house")+'"></i></span><h3>'+esc(s.name)+'</h3><p>'+esc(s.description)+'</p><div class="service-bottom"><span>Price<b>'+p+'</b></span><button class="round-arrow book-service" type="button" data-service="'+esc(s.name)+'" data-price="'+p+'"><i class="fa-solid fa-arrow-up-right-from-square"></i></button></div></div></article>';}
function detailCard(s){const p=esc(price(s));return '<article class="detail-card" id="'+esc(s.slug)+'"><div class="service-icon" style="position:static"><i class="fa-solid fa-house"></i></div><h3>'+esc(s.name)+'</h3><p>'+esc(s.description)+'</p><b>Price: '+p+'</b><br><button class="button book-service" data-service="'+esc(s.name)+'" data-price="'+p+'" style="border:0;cursor:pointer">Enquire now <i class="fa-solid fa-arrow-right"></i></button></article>';}
window.addEventListener("DOMContentLoaded",load);
