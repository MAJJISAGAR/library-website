const API_BASE = 'http://localhost:5000/api';


async function fetchLibraries(q=''){
const res = await fetch(`${API_BASE}/libraries?search=${encodeURIComponent(q)}`);
return res.json();
}


function renderList(libraries){
const el = document.getElementById('libraryList');
el.innerHTML = '';
libraries.forEach(lib=>{
const card = document.createElement('div');
card.className = 'card';
card.innerHTML = `
<h3>${lib.name}</h3>
<p>${lib.city} • ${lib.book_count} books</p>
<p>${lib.short_description || ''}</p>
<a href="library.html?id=${lib.id}">View details</a>
`;
el.appendChild(card);
});
}


// initial load
window.addEventListener('DOMContentLoaded', async ()=>{
const data = await fetchLibraries();
renderList(data);
const search = document.getElementById('searchInput');
search.addEventListener('input', async (e)=>{
const q = e.target.value;
const d = await fetchLibraries(q);
renderList(d);
});
});


// library detail page loader
if(window.location.pathname.endsWith('library.html')){
const params = new URLSearchParams(window.location.search);
const id = params.get('id');
if(id){
fetch(`${API_BASE}/libraries/${id}`).then(r=>r.json()).then(lib=>{
const el = document.getElementById('libraryDetails');
el.innerHTML = `
<div class="card">
<h2>${lib.name}</h2>
<p>${lib.address}</p>
<p><strong>Books:</strong> ${lib.book_count}</p>
<p>${lib.description || ''}</p>
</div>
`;
});
}
}