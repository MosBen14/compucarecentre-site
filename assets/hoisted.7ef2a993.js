import"./hoisted.53350be5.js";import"./hoisted.ade026a4.js";const a=document.getElementById("searchInput"),t=document.getElementById("searchResults");let r=[];async function o(){try{r=await(await fetch("/search-index.json")).json()}catch(e){console.error("Error building search index:",e)}}function c(e){if(!e){t.classList.add("hidden");return}const s=r.filter(n=>n.title.toLowerCase().includes(e.toLowerCase())||n.excerpt.toLowerCase().includes(e.toLowerCase())||n.category.toLowerCase().includes(e.toLowerCase()));i(s)}function i(e){e.length===0?t.innerHTML='<div class="p-4 text-gray-500">No results found</div>':t.innerHTML=e.map(s=>`
          <a href="/blog/${s.slug}" class="block p-4 hover:bg-gray-50">
            <h3 class="font-semibold text-gray-900">${s.title}</h3>
            <p class="text-sm text-gray-600">${s.excerpt}</p>
          </a>
        `).join(""),t.classList.remove("hidden")}a?.addEventListener("input",e=>{c(e.target.value)});document.addEventListener("click",e=>{!a?.contains(e.target)&&!t?.contains(e.target)&&t?.classList.add("hidden")});o();
