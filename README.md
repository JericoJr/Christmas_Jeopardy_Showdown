# Christmas Jeopardy Showdown

A free Christmas party quiz game for everyone. The host runs it from a tablet or laptop, a TV shows the board, and players join from any phone. No accounts or apps needed.

## Put it online with GitHub Pages (free)

1. Upload `index.html`, `questions.js`, `images.js` and `README.md` to this repo.
2. Go to **Settings → Pages**. Under "Build and deployment", set **Source** to "Deploy from a branch", choose the `main` branch and the `/ (root)` folder, then click **Save**.
3. Wait a minute or two. Your game is live at `https://<githubusername>.github.io/Christmas_Jeopardy_Showdown/`.

## Running a game

1. **Host:** open the site, tap **Host a game**, choose your rules, then tap **Create game**.
2. **TV board:** on the laptop connected to the TV, open the site, tap **Show the board** and enter the 4-letter code.
3. **Players:** scan the QR code with any phone and enter a name.
4. The host taps **Start the game**, and **End game** when you're done.

**Difficulty:** every category goes from **100** (easiest) to **500** (hardest).

## The birthday category

On the setup screen, tap **Add questions** under **🎂 Birthday category**. Type the birthday person's name and at least one question for each value, 100 to 500.

- Everything saves on that device as you type. It isn't uploaded, so the birthday person can't find it in this repo.
- Once all five values have a question, the category goes on every random board. The switch on the setup screen turns it off.
- Add several questions to the same value and the game picks one at random.
- Hosting on another device? Use **Copy my questions**, send the text to yourself, and use **Paste questions here** on the other device.
- During the game, the host has a **🎂 Happy birthday** button that plays the tune and drops confetti on every screen.

## Categories

- **Christmas:** Christmas Movies, Christmas Around the World, Christmas Traditions, Santa & Friends, Christmas Treats, The First Christmas, Emoji Christmas, Finish the Carol
- **Songs:** Name That Carol, Christmas Hits, Who Sings It?, Pinoy Christmas Songs
- **Filipino:** Pinoy Food, Proud to Be Pinoy, Paskong Pinoy, Tagalog 101
- **General:** Around the Globe, Name That Flag, Game Day, Back in Time, Science Lab, Animal Kingdom, Food & Drink, Screen Time, Music Mix, Tech & Internet, Rhyme Time, Emoji Movies, Story Time, The Human Body

A random board has one song category, one Christmas, one Filipino and two general. With the birthday category on, it has the birthday category, one song, one Filipino, one general, and either a Christmas or a second general category. To choose all five yourself, tap **Pick my own categories**.

The game remembers which questions this device has used and saves them for last, so a second game on the same night is different.

### Song categories

- **Name That Carol** is played by the game itself. It works anywhere, with no Spotify.
- **Christmas Hits**, **Who Sings It?** and **Pinoy Christmas Songs** play 10-second clips from Spotify. Log in at open.spotify.com in the same browser on the screen that plays the sound; without a login, Spotify only plays its own 30-second previews.
- The host taps **Play clip**, and can also play any part of the full song.
- Clips start around the second chorus. If one starts in a bad spot, open **Song Tuner** and mark a better one.
- No Spotify tonight? Open **Categories in the mix** and turn off the three Spotify categories.

## Adding your own questions

Open `questions.js` on GitHub, click the ✏️ pencil, make your changes and click **Commit changes**. The top of the file explains every field. Keep the commas between items and the "double quotes" around text.

## Rules and settings

### Teams

- **No phones needed:** the host can run the whole game alone. In the lobby, tap **Add 2 teams**, **Add 3** or **Add 4** (or type a team name and tap **Add team**), then type each player's name into their team's **Add a player's name** box. Rename teams in their name box. Start the game, pick clues and score everything from the host screen; the TV board shows the teams and names. Phones can still join the same game at any time.

- Every player starts on their own team, named Team 1, Team 2, Team 3 in the order they join.
- In the lobby, players can leave their team to join another one, or go back to playing solo. Teams can be any size, and sizes can differ.
- Renaming a team is optional. Any player on the team, or the host, can do it.
- The host can also add or delete teams, move or remove players, and shuffle everyone into random teams.

### Turn order

- Teams take turns in the order they joined: Team 1 → Team 2 → Team 3, then back to Team 1.
- When the host taps **Start the game**, a random team goes first, and a "🎲 Team 3 goes first!" banner shows on the TV, the phones and the host. From there the order stays the same and wraps around (for example Team 3 → Team 1 → Team 2 → Team 3).

### Game styles

Pick one in setup:

- **Classic Jeopardy** (default): a right answer earns the points, and that team picks the next clue. A wrong answer loses the points, and the clue passes to the next team in order. Each team gets one try. If nobody gets it right, nobody earns the points, and the next team in order after the one that picked gets to pick. (On the TV show, the player who picked would keep control. This game passes it on so every team gets turns.)
- **Team Order:** teams take turns in order (Team 1, Team 2, Team 3, then back to Team 1), no matter who answers right. Wrong answers don't lose points unless the host turns that on. If a team misses, the host can pass the clue to any other team, once per clue.

**Turn order graphic:** the iPad, TV and phones show every team in order at the top of the screen. The team picking or answering glows gold, teams that missed are crossed out, a correct team turns green, and the team that's up next has a dashed outline.

In both styles, any player on the picking team can tap a clue on their phone to open it, or the host can tap it. The scoreboard highlights the team that's answering, and the highlight moves when the clue passes.

### Pass and steal

- **Pass** (on by default): the team that's answering can pass with no penalty, from the host screen or any of its players' phones. The question moves on as if they'd missed it, but no points are lost. Passing isn't allowed on a Daily Double. On the TV show nobody passes; contestants just don't buzz, and only a wrong answer costs points, so passing works the same way.
- **Steal** (setup › After a wrong answer):
  - **Next team in order** (default): after a miss or a pass, the next team in turn order gets to answer.
  - **Any team can buzz to steal**: after a miss or a pass, every team that hasn't tried gets a BUZZ button on their phones, and the fastest team answers. This is how the TV show works. The TV board shows "Steal! Buzz in now," and the turn-order graphic marks who can steal.
- A team that steals correctly earns the points and picks next. In Classic Jeopardy a wrong steal still loses the points.

### Daily Double

- One hidden clue each game is a Daily Double. It always goes to the team that picked it, and only that team answers.
- Before seeing the clue, the team bets between 5 points and its score, or up to 500 points if its score is lower than that. Anyone on that team can type the wager on their phone, or the host can type it on the iPad. Either can change it until the host taps **Show the clue**.
- The wager shows in big numbers on the TV and on every phone as soon as it's set.
- A right answer adds the bet, and a wrong answer subtracts it. The clue's face value doesn't count.

### Music and sounds

- **Theme music:** the Jeopardy theme song from Spotify plays on a loop in the lobby and on the board between questions, starting the moment you create a game. It goes quiet while a question is open and starts from the top when it comes back. The host turns it on or off with the **Theme music** button.
- **Spotify card (host only):** the host's lobby (and **Music & sounds**) has a Spotify card that only the host sees. Players and the TV never see it.
- **Spotify Premium link (recommended, needs Spotify Premium):** log in once on the host device and the TV board plays the whole theme on repeat through your account, with no login needed on the TV.
  - One-time setup on the host device: go to developer.spotify.com/dashboard, tap **Create app**, paste the **Redirect URI** the card shows (for example `https://<githubusername>.github.io/Christmas_Jeopardy_Showdown/`), check **Web API** and **Web Playback SDK**, save, then copy the app's **Client ID** into the card. Then tap **Log in with Spotify**.
  - Your Client ID and login are saved only in that device's browser. Nothing is added to the repo or the game's files, and players' phones never receive them.
  - **Or link Spotify on the TV board itself:** the TV board has its own **🎵 Spotify** dropdown at the top. Log in there (free account) or set up the Premium link on the laptop, with the same steps. This is the way to go when the host is an iPad or iPhone that can't connect to Spotify: the iPad hosts and the laptop plays the full theme. The host's Spotify card shows ✓ once the TV board is linked.
  - On both the host and the TV board, Spotify is a dropdown: one line that shows whether it's linked (✓ or ⚠). Tap it to open or close the details. Everyone watching the TV can see the TV board's dropdown line, so keep it closed during the game.
  - The TV board needs a computer browser (Chrome, Edge, Firefox or Safari). Phones and tablets can't run Spotify's player, so with no TV board connected, an iPhone or iPad host uses the regular Spotify player below.
- **Without Premium:** the screen playing sound must be logged into Spotify (open.spotify.com in the same browser), or Spotify only plays a 30-second preview from the middle of the song.
  - Sound on the host's device: tap **Log in on this device**, log in (free accounts work), come back and tap **Check again**. On iPhone and iPad, also turn off Settings › Apps › Safari › Prevent Cross-Site Tracking.
  - Sound on the TV board: on the TV laptop, log in at open.spotify.com in the same browser (the TV board's code screen has a **Log in to Spotify** link), then tap **Check again** on the host.
  - **Full song only** (on by default) keeps the theme off instead of playing the 30-second preview. Turn it off to allow the preview.
  - If a browser blocks the theme from starting, tap anywhere on that screen once. Its volume follows the device's volume; the volume slider sets the timer music. To use a different song, paste its Spotify link into `theme` in the `spotify` section of `questions.js`.
- **Timer music:** original suspenseful countdown music that plays while the timer is running and speeds up as time runs out. It stops when the timer is paused or ends. Turn it on or off with the **Timer music** button.
- **Where sound plays:** with no TV board connected, everything plays on the host's device: the theme song, timer music, sound effects, song clips and full songs. Otherwise it all plays on the TV board. If the TV board connects or drops out mid-game (even mid-song), sound switches over right away. The host screen shows where sound is playing (**Sound: TV board** or **Sound: this device**). Song clips pause the music while they play.
- **Starts right away:** the Jeopardy theme loads in the background while you're on the setup screen (or the TV board's code screen), so it starts the moment you tap **Create game**.
- **Seamless loop with your own file:** choose an audio file (MP3 or M4A) or a video such as a screen recording under **Music & sounds** on the host (or **Music on this screen** on the TV board). The game plays its sound, trims silence from the start and end, and loops it with no gap at all. The file never leaves that device. It replaces the Spotify theme on that device, and is remembered there next time. **Use the Spotify theme again** switches back.
- **Timer:** when the host starts the timer, a big countdown number shows on the TV board and players' phones. At zero, a buzzer sounds and a red **Time's up!** animation plays automatically. The host still decides the points.
- **Sound effects and animations:** correct answers get a chime and a green **Correct!** flash; wrong answers get a buzz and a red **Wrong!** shake. They show on the TV board, the host screen and players' phones.
- Turning **Sounds** off on the host also mutes the TV board.
- Browsers can block sound until someone clicks the page. If the TV board shows **Click to turn on sound**, click it once on the laptop.

## Good to know

- **Volume:** the host has a **🔊 Volume** dropdown (lobby, board and question screens) with three sliders: **Theme & timer music**, **Songs & clips** and **Sound effects**. They set the volume on whichever screen plays the sound, usually the TV board. Spotify's regular player doesn't let websites change its volume, so Spotify songs follow the device's own volume unless Spotify Premium is linked on that screen; with Premium linked, the theme and song clips follow the sliders (and clips play the full song through your account).
- **Timer auto-start:** the **⏱ Auto-start timer** switch on the host board (and next to the timer on each question) turns the automatic countdown on or off. With it off, the timer waits until you tap **Start timer**.

- **TV board fits any screen:** the board, scores and questions size themselves to the screen's height, so the whole board fits on a TV, laptop or tablet, including over AirPlay. Picture questions show the picture beside the question on widescreen TVs. The TV board's top bar has a **Size** control (**−** and **+**, or the − and = keys on the laptop) that shrinks the whole board evenly with a margin around it, from 70% to 100%. It starts at 90% so nothing gets cut off when a TV or AirPlay crops the edges, and the laptop remembers your choice. The host can also change it from the iPad with **📺 TV −/+** in the lobby and on the board, and the TV board's code screen has the size control too, so you can set it before the game starts.

- **Full screen:** the host, the TV board and players' phones have a **⛶ Full screen** button during the game (tap again to exit). iPhones don't allow web pages to go full screen, so the button doesn't show there; iPads, Android phones and computers are fine.

- **AirPlay to a TV (for example a Roku TV):** on a Mac, mirroring sends the picture but keeps the sound on the Mac until you pick the TV: open **Control Center › Sound** and choose your TV. On iPhone or iPad, turn the volume up; the game plays sound even when the silent switch is on. On a Roku TV, make sure AirPlay is turned on and the TV volume is up. The TV board's code screen has these tips too.

- **Hosting from a phone:** the host screen fits an iPhone or Android phone. On a phone, the question screen keeps **Correct**, **Wrong** and **Board** pinned at the bottom so you never have to scroll to score, and pictures shrink so the answer stays in view.

- **Works on any device, browser and OS:** iPhone, iPad, Android, Windows, Mac, Chromebook and Linux, in a current version of Chrome, Safari, Edge, Firefox or Samsung Internet. Nothing to install, and no accounts needed for players. Very old browsers (from before about 2020) may not work.
- A few small differences by device: iPhones can't go full screen in the browser (iPads and computers can); Firefox lets screens dim during long pauses, so keep the host and TV board awake in settings; and Spotify clips play best on the TV board laptop with a browser logged into Spotify.

- The host's device runs the game, so keep the host page open and the iPad awake. If the host page reloads, tap **Host a game** to resume, and everyone reconnects within a few seconds.
- **Joining from anywhere:** players don't need to be on the same network as the host. Phones on the same Wi-Fi connect directly. On guest Wi-Fi (which keeps devices apart), cellular data or another network, the game automatically sends the connection through a free public relay (Metered's Open Relay) on the normal web ports, with no account needed.
- **Your own relay (optional):** if the shared public relay is ever slow, open **🌐 Connections** on the host screen and add your own free Metered relay (metered.ca/tools/openrelay, 20 GB a month). Its details are saved only on that device, never in the repo.
- If a phone still can't join, switch it between Wi-Fi and cellular data. Some school or office Wi-Fi blocks game connections; a phone hotspot for the host works too.
- Anyone with the game code can join while the game is running.
