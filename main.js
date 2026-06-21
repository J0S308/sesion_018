const API_KEY = "d50d6a4e";
const BASE_URL = "https://www.omdbapi.com/";
const searchBtn=document.querySelector("#search-btn");
const searchInput=document.querySelector("#search-input");
const yearFilter=document.querySelector("#year-filter");
const typeFilter=document.querySelector("#type-filter");
const results=document.querySelector("#results");
const pagination=document.querySelector("#pagination");
const loading=document.querySelector("#loading");

let currentPage=1;
let currentQuery="";
let totalPages=0;

function mostrarLoading(mostrar){
    if(mostrar){
        loading.classList.remove("hidden");
        results.innerHTML="";
        pagination.innerHTML="";
    }
    else{
        loading.classList.add("hidden");
    }
}

async function buscarPeli(page=1){
    const query=searchInput.value.trim();
    const year=parseInt(yearFilter.value.trim());
    const type=typeFilter.value;
    if(!query){
        alert("ingresa algun termino de busqueda");
        return;
    }
    currentPage=page;
    currentQuery=query;
    mostrarLoading(true);
    try{
        let url=`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}`;
        if(year){url+=`&y=${year}`;}
        if(type && type!==""){url+=`&type=${type}`;}
        console.log(url);
        const response=await fetch(url);
        const data=await response.json();
        if(data.Response==="False"){
            results.innerHTML=`<p style="text-align: center;color: red;">Error: ${data.error || "No se encontraron resultados."}</p>`;
            pagination.innerHTML="";
            mostrarLoading(false);
            totalPages=0;
            return;
        }
        renderMovies(data.Search);
        totalPages=Math.ceil(parseInt(data.totalResults)/10);
        renderPagination();
    }catch(error){
        console.log(Error);results.innerHTML=`<p>Error de Red. Intentalo mas tarde.</p>`;
    }finally{
        mostrarLoading(false);
    }
}
function renderMovies(movies){
    if(movies.length===0 || !movies){
        results.innerHTML=`<p style="text-align:center;">No hay resultados</p>`;
        return;
    }
    const html=movies.map(movie=>{
        return `
        <div class="movie-card" >
        <img src="${movie.Poster!=="N/A"?movie.Poster:"https://via.placeholder.com/300x450?text=No+Poster"} alt="${movie.Title}">
        <div id="info">
        <h3>Titulo: ${movie.Title}.</h3>
        <p>Año:  ${movie.Year}.</p>
        <p>${movie.Type === "movie" ? "🎬 Película" : movie.Type === "series" ? "📺 Serie" : "📼 Episodio"}</p>
        </div>
        </div>
        `;
    }).join("");
    results.innerHTML=html;
}

function renderPagination(){
    alert(currentPage);
    if(totalPages<=1){pagination.innerHTML="";return;}
    pagination.innerHTML=`
    <button ${currentPage===1?"disabled":""} data-page="${currentPage-1}">Anterior</button>
    <span>Pagina ${currentPage} de ${totalPages}</span>
    <button ${currentPage===totalPages?"disabled":""} data-page="${currentPage+1}">Siguiente</button>
    `;
    document.querySelectorAll("#pagination button").forEach(btn=>{
        if(!btn.disabled){
            btn.addEventListener("click",(e)=>{
                const newPage=parseInt(btn.dataset.page);
                if(!isNaN(newPage)){buscarPeli(newPage);}
            });
        }
    });
}

searchInput.addEventListener("keypress",(e)=>{
    if(e.key==="Enter"){
        searchBtn.click();
    }
});
searchBtn.addEventListener("click",()=>{
    buscarPeli(1);
});
yearFilter.addEventListener("change",()=>{
    if(currentQuery){buscarPeli(1);}
});
typeFilter.addEventListener("change",()=>{
     if(currentQuery){buscarPeli(1);}
});

