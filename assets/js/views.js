import { games } from './data.js';

export function renderGameDetail(id) {
  const game = games.find(g => g.id === id);
  const app = document.getElementById("app");
    console.log(id);

  if (!game) {
    app.innerHTML = "<p>Juego no encontrado</p>";
    return;
  }

  app.innerHTML = `
  
    
    <section class="sec-bento"> 
    <div class="title-game">
        <h3 class=" h3-game" >${game.name}</h3>
    </div>   
    <div class="bento"> 
      <div class="item i">
        <img class="img-item" src="${game.image3}">
        <p>${game.description}</p>
      </div>
      <div class="item j">
        <img class="img-item" src="${game.image4}">
        <p>${game.description_second_image}</p>
      </div>
      <div class="item f">
        <img class="img-item" src="${game.imagetop}">
      </div>
      <div class="item g">
        <a href="${game.link}">
          <img class="img-item" src="${game.image1}">
          <p>${game.description_store}</p>
        </a>
        </div>
      <div class="item b">
        <video 
          autoplay 
          muted 
          loop 
          playsinline
          class="v-game" 
          poster="${game.video}" 
          >
            <source src="${game.video}" type="video/webm">
        </video>
      </div>
      <div class="item a div-description">
        <div class="bg-desc" >
        <h3>Description</h3>
        <p>${game.description_note}</p>
        </div>
      </div>
    </div>
    <div class="cellview">
      <div class="slider">
        <img class="img-item"  draggable="false" src="${game.image2}">
        <img class="img-item"  draggable="false" src="${game.image3}">
        <img class="img-item"  draggable="false" src="${game.image6}">
        <img class="img-item"  draggable="false" src="${game.image1}">
      </div>
      <div>
        <div class="item-sm">
          <div class="bg-desc" >
            <h3>Description</h3>
            <p>${game.description_note}</p>
          </div>
        </div>
        <div class="img-steam">
            <a  href="${game.link}">
              <img src="${game.steam}">
            </a>
        </div> 
      </div>     
    </div>
    </section> 
    
  `;
}

export function renderGallery() {
  const app = document.getElementById("app");

  app.innerHTML = games.map(game => `

    <div class="div-game">
      <a onclick="goToGame(${game.id})">
        <img src="${game.imagemenu}" class="img-game" >
        <h3>${game.name}</h3>
      </a>
    </div>
    
  `).join("");
}

window.goHome = function () {
  window.location.hash = "#/";
};

window.goToGame = function (id) {
  window.location.hash = `#/game/${id}`;
};
