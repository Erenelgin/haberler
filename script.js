let m = document.getElementById("menu");
let i = document.getElementById("iletisim");
let k = document.getElementById("kapama");
async function veriler(){
    const respons = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https://www.trthaber.com/sondakika.rss");
    const data = await respons.json()
    let tummenu = document.getElementById("icerik")
    let container = document.createElement("div");
    let ilkAlan = document.getElementById("ilkalan")
    let paragraf = document.createElement("p")
    paragraf.textContent = data.feed.description;
    paragraf.classList.add("paragraf");
    ilkAlan.appendChild(paragraf)
    tummenu.appendChild(container);
    console.log(data)
    for(let d of data.items){
        let haberkapsayicisi = document.createElement("div")
        haberkapsayicisi.classList.add("haberkapagi")
        container.appendChild(haberkapsayicisi);
        let haberBaslik = document.createElement("h4")
        haberBaslik.classList.add('haberbaslik')
        haberBaslik.textContent = d.title;
        haberkapsayicisi.appendChild(haberBaslik)
        let haberKaynak = document.createElement("a");
        haberKaynak.classList.add('haberkaynak')
        haberKaynak.setAttribute("href", d.link);
        haberKaynak.textContent = "Haberin devamına buradan ulaşabilirsiniz";
        haberkapsayicisi.appendChild(haberKaynak);
        let haberTarih = document.createElement("strong");
        haberTarih.classList.add('habertarih')
        haberTarih.textContent = d.pubDate;
        haberTarih.style.display="block";
        haberkapsayicisi.appendChild(haberTarih)
       


    }
}
async function veriler2(){
    let respons = await fetch("https://api.spaceflightnewsapi.net/v4/articles/")
    const data = await respons.json()
    let uzaykap = document.getElementById("uzayhaberleri")
    for(let d of data.results){
         let uzayhaberkap = document.createElement("div");
         uzayhaberkap.classList.add("uzayhaberkap")
         uzaykap.appendChild(uzayhaberkap)
         let uzaybaslik = document.createElement("h3");
         uzaybaslik.textContent = d.title
         uzaybaslik.classList.add("haberbaslik")
         uzayhaberkap.appendChild(uzaybaslik)
         let uzayresim = document.createElement("img")
         uzayresim.setAttribute("src", d.image_url);
         uzayresim.classList.add("uzayresim");
         uzayhaberkap.appendChild(uzayresim);
         let uzaykaynak = document.createElement("a")
         uzaykaynak.classList.add('haberkaynak')
         uzaykaynak.setAttribute("href", d.url);
         uzaykaynak.textContent = "Kaynağın devamına buradan ulaşabilirsiniz";
         uzaykaynak.style.display = "block";
         uzayhaberkap.appendChild(uzaykaynak)
    }
    console.log(data)
}
veriler();
veriler2()

m.addEventListener("click", function(){
     i.style.display="block";
})
k.addEventListener("click", function(e){
    e.stopPropagation();
     i.style.display="none";
  
})