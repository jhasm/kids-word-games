import "./styles/main.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = `
    <h1>Kids Word Games</h1>
    <p>Welcome! Select a game to play:</p>
    <nav id="game-list">
      <p><em>Games coming soon...</em></p>
    </nav>
  `;
}
