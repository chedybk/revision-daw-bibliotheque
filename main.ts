import { Artist , Album } from "./types"; 

async function fetchArtists(){
  const response = await fetch ("http://localhost:3000/artists");
  if (response.ok){
    const artists: Artist [] = await response.json();
    return artists;
  }
}

async function displayArtists(){
  const artists = await fetchArtists();
  if (artists){
    document.querySelector<HTMLSelectElement>('#artist-select')!.textContent = "";
    for(const artist of artists ){
      const option = document.createElement("option");
      option.value = String(artist.id);
      option.textContent = artist.name;
      document.querySelector<HTMLSelectElement>('#artist-select')!.appendChild(option)
    }

  }
}


async function addArtist(){
  const name = document.querySelector<HTMLInputElement>('#artist-name')?.value
  const response = await fetch("http://localhost:3000/artists",{
    method : "POST",
    headers : {"content-type": "application/json" },
    body : JSON.stringify({name: name})
  })
  if(response.ok){
    document.querySelector<HTMLInputElement>('#artist-name')!.value = "";
    displayArtists();
  }
}


async function fetchAlbums(){
  const response = await fetch("http://localhost:3000/albums");
  if (response.ok){
    const albums : Album[] = await response.json();
    return albums;
  }
}


async function displayAlbums(){
  const albums = await fetchAlbums();
  if (albums){
    document.querySelector<HTMLUListElement>("#album-list")!.textContent = "";
    for(const album of albums){
      const item = document.createElement("li");
      item.textContent = album.title + "-" + album.year;
      document.querySelector<HTMLUListElement>('#album-list')!.appendChild(item);
    }
  }
}

async function addAlbum(){
  const title = document.querySelector<HTMLInputElement>("#album-title")?.value;
  const year = parseInt(document.querySelector<HTMLInputElement>("#album-year")!.value);
  const artist_id = parseInt(document.querySelector<HTMLSelectElement>("#artist-select")!.value)
  const response = await fetch("http://localhost:3000/albums", {
    method : "POST",
    headers : {"content-type" : "application/json"},
    body : JSON.stringify({title: title, year: year, artist_id: artist_id})
  }) 
  if(response.ok){
    document.querySelector<HTMLInputElement>("#album-title")!.value ="";
    document.querySelector<HTMLInputElement>("#album-year")!.value = "";
    displayAlbums();
  }
}

document.querySelector<HTMLButtonElement>("#artist-btn")?.addEventListener("click", () => {
  addArtist();
})


document.querySelector<HTMLButtonElement>("#album-btn")?.addEventListener("click", () => {
  addAlbum();
})


displayAlbums()
displayArtists()