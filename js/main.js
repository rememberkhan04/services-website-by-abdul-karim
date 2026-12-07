const WHATSAPP_NUMBER = "923555766687";
function sendBooking(d) {
  const message = ["SERVICE BOOKING REQUEST","-----------------------","Provider: "+(window.KAMIL_OWNER_NAME || "Kamil Hussain"),"Customer Name: "+d.name,"Contact Number: "+d.phone,"Service Type: "+d.service,"Price Basis: "+d.price,"Customer Location: "+d.location,"Requirements: "+(d.details||"Not provided"),"","Please confirm availability, exact price and next steps.","Thank you."].join("\n");
  window.open("https://wa.me/"+(window.KAMIL_WHATSAPP_NUMBER || WHATSAPP_NUMBER)+"?text="+encodeURIComponent(message),"_blank","noopener");
}
document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
  if(toggle&&nav)toggle.addEventListener("click",()=>{const open=toggle.getAttribute("aria-expanded")==="true";toggle.setAttribute("aria-expanded",String(!open));nav.classList.toggle("open",!open);});
  const modal=document.querySelector("#booking-modal"),form=document.querySelector("#booking-form");
  const close=()=>{if(modal){modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("booking-open");}};
  document.querySelectorAll(".book-service").forEach(btn=>btn.addEventListener("click",()=>{
    if(!modal||!form)return;form.reset();form.dataset.service=btn.dataset.service||"General enquiry";form.dataset.price=btn.dataset.price||"To be discussed";
    document.querySelector("#booking-service-name").textContent=form.dataset.service;document.querySelector("#booking-price").textContent=form.dataset.price;
    const priceNote=document.querySelector("#booking-price-note");if(priceNote)priceNote.hidden=!form.dataset.price.startsWith("2,000 PKR");
    modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");document.body.classList.add("booking-open");
    window.setTimeout(()=>document.querySelector("#booking-name")?.focus(),80);
  }));
  if(modal){modal.querySelector(".booking-close")?.addEventListener("click",close);modal.addEventListener("click",e=>{if(e.target===modal)close();});document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});}
  if(form)form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);sendBooking({name:d.get("name"),phone:d.get("phone"),location:d.get("location"),details:d.get("details"),service:form.dataset.service,price:form.dataset.price});close();});
  const search=document.querySelector("#service-search"),input=document.querySelector("#search-input"),cards=[...document.querySelectorAll(".service-card")],empty=document.querySelector("#search-empty");
  function filter(q){let n=0;cards.forEach(c=>{const ok=(c.dataset.service+" "+c.innerText).toLowerCase().includes(q.toLowerCase());c.hidden=!ok;if(ok)n++;});if(empty)empty.hidden=n!==0;if(q)document.querySelector("#services")?.scrollIntoView({behavior:"smooth",block:"start"});}
  if(search&&input){search.addEventListener("submit",e=>{e.preventDefault();filter(input.value.trim());});input.addEventListener("input",()=>{if(!input.value.trim())filter("");});}
  const contact=document.querySelector("#whatsapp-contact-form");
  if(contact)contact.addEventListener("submit",e=>{e.preventDefault();if(!contact.reportValidity())return;const d=new FormData(contact);sendBooking({name:d.get("name"),phone:d.get("phone"),location:d.get("location"),details:d.get("message"),service:d.get("service")||"General enquiry",price:"To be discussed"});});
  const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
});