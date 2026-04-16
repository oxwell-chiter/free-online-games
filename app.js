const gamesDiv = document.getElementById("games")

fetch("https://corsproxy.io/?https://www.freetogame.com/api/games")
.then(res => res.json())
.then(data => {

  data.slice(0,10000).forEach(game => {

    gamesDiv.innerHTML += `
    <div>
      <h3>${game.title}</h3>
      <img src="${game.thumbnail}" width="200">
      <p>${game.genre}</p>
      <a href="${game.game_url}" target="_blank">Play</a>
    </div>
    `

  })

})