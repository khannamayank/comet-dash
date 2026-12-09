# Comet Dash

A fast, free-to-play HTML5 space arcade game. Fly your rocket, dodge the falling rocks, grab stars for combos, and see how long you can survive. Play alone, share one screen with a friend, or race a friend online from your own laptop.

## Features

- **Three difficulty levels:** Easy, Medium and Hard, each with its own best score.
- **It gets tougher as you play:** a new stage starts every 12 seconds with faster rocks, bigger crowds, rocks that aim at you, and fast pink rocks.
- **1 Player:** play solo and beat your best score.
- **2 Players (same screen):** Player 1 uses W A S D, Player 2 uses the arrow keys. On touch screens, Player 1 drags on the left half and Player 2 on the right half.
- **Online multiplayer:** create a room, share the 4-letter code, and play with a friend on a different device.
- **Works on desktop and mobile**, with mouse, touch and keyboard controls.
- **No downloads, images or external libraries.** The whole game is one HTML file.

## How to play

- Move your rocket to dodge the rocks.
- Collect stars to build a combo (up to x8). A higher combo makes your score grow faster.
- Survive as long as you can. Every stage is harder than the last.
- In 2-player and online games, the player with the higher score wins once both rockets have crashed.

## Controls

| Action | Control |
| --- | --- |
| Move (1 Player) | Mouse, touch drag, arrow keys or W A S D |
| Player 1 (same screen) | W A S D, or touch the left side |
| Player 2 (same screen) | Arrow keys, or touch the right side |
| Pause (offline only) | P |
| Sound on/off | M |
| Choose difficulty (menu) | 1, 2, 3 |
| Switch 1 or 2 players (menu) | N |
| Start / play again | Space or Enter, or tap |

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm start
```

Open `http://localhost:8080` in your browser. To test online play, open the same address in two browser windows.

If you only want single-player or same-screen play, you can open `index.html` directly in a browser. No server is needed for those modes.

## Play online with friends

1. One player taps **Play online**, then **Create room**, and gets a 4-letter code.
2. The friend opens the same game link, taps **Play online**, then **Join with a code**, and enters the code.
3. The host taps **Start game**.

Both players need to open the game from the same link, because that link is also the game server.

## Deploy for free

1. Upload `index.html`, `server.js` and `package.json` to a GitHub repository.
2. Create a new **Web Service** on [Render](https://render.com) from that repository.
3. Set **Build command** to `npm install` and **Start command** to `npm start`, and choose the free plan.
4. Share the link Render gives you.

On the free plan the server sleeps after about 15 minutes without visitors, so the first visit afterwards can take up to a minute to load.

### Hosting the game on another site

If you upload the game to a platform such as itch.io, CrazyGames or Poki, set `SERVER_URL` near the top of `index.html` to your own server, for example:

```js
const SERVER_URL = 'wss://your-app.onrender.com';
```

Each platform has its own review process and rules, and some require their own SDK.

## Project files

| File | What it does |
| --- | --- |
| `index.html` | The complete game (graphics, sound, controls and online client) |
| `server.js` | Serves the game and passes messages between two players in a room |
| `package.json` | Server settings and the `ws` dependency |

## How online play works

The host's browser runs the game for both players. The guest sends their controls to the host, and the host sends the game state back about 30 times per second. The server only passes messages between the two players. Online games use a fixed 960×600 play area so both screens show the same field.

## License

Choose a license for your project (for example MIT) and add it here.
