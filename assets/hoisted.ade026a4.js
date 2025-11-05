const c=[{patterns:[/hours|open|time|schedule/i,/when.*open/i],response:"We're open Monday to Saturday, 10 AM to 7 PM."},{patterns:[/location|address|where|find/i,/where.*located/i],response:"We're located at 16 St James Street, London E17 7PF."},{patterns:[/phone|call|contact|number/i,/how.*contact/i],response:"You can call us at +44 208 509 0038."},{patterns:[/price|cost|rate|fee/i,/how.*much/i],response:"Our basic repairs start from £49. We offer free diagnostics for all devices."},{patterns:[/warranty|guarantee/i,/how.*long.*warranty/i],response:"All our repairs come with a 6-month warranty covering both parts and labor."},{patterns:[/service|repair|fix/i,/what.*offer/i],response:"We offer computer repair, laptop repair, Mac repair, virus removal, and data recovery services."},{patterns:[/diagnostic|check/i,/how.*long/i],response:"We offer free diagnostics, and most repairs are completed within 24-48 hours."},{patterns:[/virus|malware|security/i,/computer.*slow/i],response:"We provide comprehensive virus and malware removal services, starting from £49. This includes a full system scan and security setup."},{patterns:[/data|recovery|lost|files/i,/recover.*files/i],response:"Our data recovery service can help recover lost files from any storage device. We offer free evaluation and quote."},{patterns:[/screen|display|broken/i,/laptop.*screen/i],response:"We repair and replace screens for all laptop brands. Free diagnostic and quote available."},{patterns:[/mac|macbook|apple/i,/apple.*repair/i],response:"We're experts in Mac and MacBook repairs, including screen replacement, logic board repair, and upgrades."}],l="I can help you with information about our repair services, location, hours, and pricing. What would you like to know?";function d(e){const r=e.toLowerCase();for(const t of c)if(t.patterns.some(a=>a.test(r)))return t.response;return l}async function p(e){try{return d(e)}catch(r){return console.error("Chat error:",r),"I apologize, but I'm experiencing technical difficulties. Please try again later or contact us directly at +44 208 509 0038."}}const u=document.getElementById("chat-button"),i=document.getElementById("chat-window"),m=document.getElementById("close-chat"),h=document.getElementById("chat-form"),n=document.getElementById("chat-input"),s=document.getElementById("chat-messages");u?.addEventListener("click",()=>{i?.classList.toggle("hidden"),n?.focus()});m?.addEventListener("click",()=>{i?.classList.add("hidden")});h?.addEventListener("submit",async e=>{e.preventDefault();const r=n?.value.trim();if(!r)return;o(r,"user"),n&&(n.value="");const t=g();try{const a=await p(r);t.remove(),o(a,"ai")}catch(a){console.error("Chat error:",a),t.remove(),o("Sorry, I encountered an error. Please try again or contact us directly at +44 208 509 0038.","ai")}});function o(e,r){const t=document.createElement("div");t.className="flex items-start"+(r==="user"?" justify-end":""),r==="ai"?t.innerHTML=`
      <div class="flex-shrink-0">
        <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
      </div>
      <div class="ml-3 bg-gray-100 rounded-lg py-2 px-4 max-w-[80%]">
        <p class="text-sm">${e}</p>
      </div>
    `:t.innerHTML=`
      <div class="bg-primary text-white rounded-lg py-2 px-4 max-w-[80%]">
        <p class="text-sm">${e}</p>
      </div>
    `,s?.appendChild(t),s?.scrollTo(0,s.scrollHeight)}function g(){const e=document.createElement("div");return e.className="flex items-start",e.innerHTML=`
    <div class="flex-shrink-0">
      <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      </div>
    </div>
    <div class="ml-3 bg-gray-100 rounded-lg py-2 px-4">
      <div class="flex space-x-1">
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
      </div>
    </div>
  `,s?.appendChild(e),s?.scrollTo(0,s.scrollHeight),e}
