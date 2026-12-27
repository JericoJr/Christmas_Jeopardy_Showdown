# Christmas Jeopardy Showdown

A free Christmas party quiz game for everyone. The host runs it from a tablet or laptop, a TV shows the board, and players join from any phone. No accounts or apps needed.

## Put it online with GitHub Pages (free)

1. Upload `index.html`, `questions.js`, `images.js` and `README.md` to this repo.
2. Go to **Settings → Pages**. Under "Build and deployment", set **Source** to "Deploy from a branch", choose the `main` branch and the `/ (root)` folder, then click **Save**.
3. Wait a minute or two. Your game is live at `https://<githubusername>.github.io/Christmas_Jeopardy_Showdown/`.

## Running a game

1. **Host:** open the site, tap **Host a game**, pick **👥 Teams** or **📱 Phones**, choose your questions and rules, then tap **Create game**.
2. **TV board:** on the laptop connected to the TV, open the site, tap **Show the board** and enter the 4-letter code.
3. **Players:** scan the QR code with any phone. A name is optional. Playing without phones? Choose **👥 Teams** instead and skip this step.
4. The host taps **Start the game**, and **End game** when you're done.

**Difficulty:** every category goes from **100** (easy) to **500** (hardest). The 400s and 500s are meant to be tough.

**Host screen:** the board, scores and main buttons come first. Sound, Spotify, game options, board tools, screen size and connections are all inside one **⚙️ Settings** menu. On a question, **Correct**, **Wrong**, **Flip** and **Back to board** stay at the bottom of the screen.

**Host guide:** a **Next** line on the host always says what to do now, such as whose turn it is and which button to tap. Turn it off under **⚙️ Settings → Game options**.

**Flip card:** each clue is a card with the answer on the back. Tap the card or **🔄 Flip to the answer**, and flip it back and forth as often as you like. The TV and phones flip with the host. The host's private answer shows under the card until the first flip.

**Right and wrong:** the card turns green with the team's name for a correct answer, and flashes red for a wrong one. Back on the board, the opened door stays green with a ✓ if someone got it, or red with a ✗ if every try missed.

## Add questions and categories in the game

On the setup screen or the host screen, tap **➕ Add questions**.

- **New category:** type a name, tap **Create**, and write questions. It joins the game once it has a question for every value, 100 to 500. Random boards always include one of these categories.
- **Existing category:** pick any category that doesn't use music and add questions to it.
- **Reuse questions:** open **Add questions from other categories** inside a category and tap **Add**.
- **Everyone gets them:** additions, edits and deletions reach every open copy of the game within a few seconds, and anyone who opens it later gets them too. New questions are used from the next board you create. A board already in play doesn't change.

### Saved in this repo

Added questions are kept in **`added.json`** in this repo, and everyone who opens the game loads them from there. To turn on saving, open **➕ Add questions → Game owner: save questions to GitHub** on your own device and follow the steps to make a GitHub key. It should be a fine-grained key for this repo only, with **Contents: Read and write**.

- The key is stored only in that browser and is sent only to GitHub. Never put it in a file in this repo.
- That device then saves every change by itself, a few seconds after you stop editing.
- Changes also travel live between open copies of the game through free public message relays (Coreflux, EMQX and HiveMQ). Questions added on other devices are saved to the repo when the owner's device has the game open.
- Anyone with the game link can add, edit or delete these questions, and they aren't private. Every save is a commit, so you can get an older version back from the file's history.
- When the key expires, the game says so. Make a new one the same way.

## Categories

- **Christmas:** Christmas Movies, Emoji Christmas, Finish the Carol, Christmas Scramble, The First Christmas, Christmas Around the World, Christmas Traditions, Santa & His Reindeer
- **Songs:** Name That Carol, Christmas Hits, Christmas Radio, Worship Hits, Christian Radio
- **Faith:** What's That Verse? (King James wording), Finish the Verse, Bible or Not?, Who Said It?, Emoji Bible, Life of Jesus, Books of the Bible, Miracles & Parables, Heroes of the Bible
- **Filipino:** Pinoy Food, Proud to Be Pinoy, Tagalog 101, Pinoy Pop Culture, Pinoy Street Food, Filipino Icons
- **General:** Around the Globe, Name That Flag, Game Day, Back in Time, Science Lab, Animal Kingdom, Food & Drink, Screen Time, Technology, Emoji Movies, Real or Fake?, Name That Slogan, Disney, Superheroes, Gen Z, Millennials, Boomers, Which Came First?

A random board has one song category, one Christmas, one Faith (Christian), one Filipino or general, and one general. When there are categories you added, one of them takes the place of a general one. To choose all five yourself, tap **Pick my own categories**. Each category shows how many questions it has in total and for each value, 100 to 500.

### Templates

Tap **Pick my own categories**, choose 1 to 5 categories, type a name and tap **Save template**. Use it any time from **⭐ My templates**. If a template has fewer than 5 categories, random ones fill the rest. You can also save the board you're playing from the host screen. Templates are saved on that device only. Each new game still draws different questions.

**View questions:** tap **👁 View questions** on any category (or **👁 View all questions**) on the setup screen, or in the host’s **Settings → Board & questions**, to read every question by value. Answers stay hidden until you tap **Show answer**. Only that device shows them, never the TV board.

The game remembers which questions this device has used and saves them for last, so your next game is different. The game comes with more than 1,650 questions and 110 song clips, with several at every value in each category.

### Song categories

- **Name That Carol** is played by the game itself. It works anywhere, with no Spotify.
- **Christmas Hits**, **Christmas Radio**, **Worship Hits** and **Christian Radio** play 10-second clips from Spotify, from the best-known songs at 100 to the hardest at 500. Log in at open.spotify.com in the same browser on the screen that plays the sound; without a login, Spotify only plays its own 30-second previews.
- Song titles stay hidden on the host until you tap **Peek** or flip the card, and the TV only shows the title while the answer side is up.
- If a browser blocks Spotify, the TV board shows a small player: press ▶ on it once. The host sees a red note when the board needs that.
- Each song in `questions.js` has its length in `seconds`, so clips load right at the chorus instead of starting and then jumping.
- The host taps **Play clip**, and can also play any part of the full song.
- Clips start around the second chorus. If one starts in a bad spot, open **Song Tuner** and mark a better one.
- Not using Spotify? Open **Categories in the mix** and tap **Leave out song categories**.
- **Connect Spotify once:** the first time, open **Connect Spotify** in the host's lobby and log in on the screen that plays the sound. Once it works, or you tap **Done, don't ask again**, the reminders stay hidden on the host and the TV. **🎵 Spotify** is still there if you need the settings. Each browser needs its own login, and clearing its data or using a private window means logging in again.

## Adding your own questions

Open `questions.js` on GitHub, click the ✏️ pencil, make your changes and click **Commit changes**. The top of the file explains every field. Keep the commas between items and the "double quotes" around text.

## Rules and settings

### Teams

Choose how you're playing at the top of the setup screen. You can switch in the lobby any time before the game starts.

- **👥 Teams:** no phones. Add your teams right on the setup screen and name them if you like. Teams say their answers, and the host picks clues and scores. The names are remembered for your next game.
- **📱 Phones:** people join on their phones, or the host adds them with **＋ Player**. Everyone who joins starts on their own team and can move to another one. Names are optional; anyone without one is Player 1, Player 2 and so on.

Teams can have any number of players. When there are players, the lobby has:

- **⚖️ Balance teams:** moves as few people as possible so team sizes are even (at most one apart).
- **🔀 Shuffle players:** mixes everyone at random across the teams you have.
- **Shuffle into 2–6 teams:** makes that many teams and splits everyone at random. Anyone who joins later goes to the smallest team.

The board can show up to 16 teams.

### Turn order

- Teams take turns in the order they joined: Team 1 → Team 2 → Team 3, then back to Team 1.
- When the host taps **Start the game**, a random team goes first, and a "🎲 Team 3 goes first!" banner shows on the TV, the phones and the host. From there the order stays the same and wraps around (for example Team 3 → Team 1 → Team 2 → Team 3).

### Game styles

Pick one in setup:

- **Classic Jeopardy** (default): a right answer earns the points, and that team picks the next clue. If a team misses or has no answer, the host taps **Pass**: no points are lost and the next team in order tries. Only the last team to try gets the **Wrong** button, which loses the points and shows the answer. A team that gets a passed question right earns the points and picks next. Each team gets one try. When every team has missed or passed, the card flips to the answer by itself, nobody earns the points, and the next team in order after the one that picked gets to pick. (On the TV show, the player who picked would keep control. This game passes it on so every team gets turns.)
- **Team Order:** teams take turns in order (Team 1, Team 2, Team 3, then back to Team 1), no matter who answers right. Wrong answers don't lose points unless the host turns that on. If a team misses, the host can pass the clue to any other team, once per clue.

**Turn order graphic:** the iPad, TV and phones show every team in order at the top of the screen. The team picking or answering glows gold, teams that missed are crossed out, a correct team turns green, and the team that's up next has a dashed outline.

In both styles, any player on the picking team can tap a clue on their phone to open it, or the host can tap it. The scoreboard highlights the team that's answering, and the highlight moves when the clue passes.

### Pass and steal

- **Pass** (on by default): the team that's answering can pass with no penalty, from the host screen or any of its players' phones. The question moves on as if they'd missed it, but no points are lost. Passing isn't allowed on a Daily Double. On the TV show nobody passes; contestants just don't buzz, and only a wrong answer costs points, so passing works the same way.
- **If the team can't answer** (setup › Rules, or during a game in Settings › Game options):
  - **Pass to each team** (default): the next team in turn order gets to answer, and so on.
  - **Steal:** the team that picked answers first. The host taps **Correct** or **Wrong**. Wrong loses the points and opens the steal. (If they don't answer at all, tap **No answer** to open the steal with no points lost.) Any other team can take it, by buzzing on a phone or by the host tapping their name, one team at a time. Right wins the points and the next pick. Every wrong steal loses the points, and then another team can try. When no one else wants to try, or if nobody steals at all, tap **Nobody steals** (or **No more steals**) to show the answer. Teams that don't try lose nothing. To allow only one steal per question, choose **Only one team**.

### Daily Double

- One hidden clue each game is a Daily Double. It always goes to the team that picked it, and only that team answers.
- Before seeing the clue, the team bets between 5 points and its score, or up to 500 points if its score is lower than that. That includes teams below zero. The host, TV and phones show the limit and what the score becomes if they're right or wrong. Anyone on that team can type the wager on their phone, or the host can type it on the iPad. Either can change it until the host taps **Show the clue**.
- The wager shows in big numbers on the TV and on every phone as soon as it's set.
- A right answer adds the bet, and a wrong answer subtracts it. The clue's face value doesn't count.

### Music and sounds

- **Background music:** the Jeopardy theme from Spotify plays from the setup screen on: in the lobby, on the board and between questions. It stops while a question is open and picks up where it left off. With Spotify logged in on the screen that plays the sound you get the whole song; without a login Spotify loops a short part of it. If Spotify can't play at all, the game plays its own original tune. Turn it off under **⚙️ Settings → Game options → Theme music**.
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
  - **Full song only** (off by default) skips Spotify's 30-second preview of the theme and plays the game's own tune instead.
  - If a browser blocks the theme from starting, tap anywhere on that screen once. Its volume follows the device's volume; the volume slider sets the timer music. To use a different song, paste its Spotify link into `theme` in the `spotify` section of `questions.js`.
- **Timer music:** original suspenseful countdown music that plays while the timer is running and speeds up as time runs out. It stops when the timer is paused or ends. It's off by default so the Jeopardy theme keeps playing. Turn it on with the **Timer music** button.
- **Where sound plays:** with no TV board connected, everything plays on the host's device: the theme song, timer music, sound effects, song clips and full songs. Otherwise it all plays on the TV board. If the TV board connects or drops out mid-game (even mid-song), sound switches over right away. The host screen shows where sound is playing (**Sound: TV board** or **Sound: this device**). Song clips pause the music while they play.
- **Starts right away:** the Jeopardy theme loads in the background while you're on the setup screen (or the TV board's code screen), so it starts the moment you tap **Create game**.
- **Seamless loop with your own file:** choose an audio file (MP3 or M4A) or a video such as a screen recording under **Music & sounds** on the host (or **Music on this screen** on the TV board). The game plays its sound, trims silence from the start and end, and loops it with no gap at all. The file never leaves that device. It replaces the Spotify theme on that device, and is remembered there next time. **Use the Spotify theme again** switches back.
- **Timer:** when the host starts the timer, a big countdown number shows on the TV board and players' phones. At zero, a buzzer sounds and a red **Time's up!** animation plays automatically. The host still decides the points.
- **Sound effects and animations:** correct answers get a chime and a green **Correct!** flash; wrong answers get a buzz and a red **Wrong!** shake. They show on the TV board, the host screen and players' phones.
- Turning **Sounds** off on the host also mutes the TV board.
- Browsers can block sound until someone clicks the page. If the TV board shows **Click to turn on sound**, click it once on the laptop.

## Good to know

- **Sound effects:** correct, wrong and time's up each have their own sound. Test them under **⚙️ Settings → 🔊 Sound**.
- **Which screen plays the sound:** open **⚙️ Settings → 🔊 Sound** on the host. **Auto** uses the TV board, or the host if only the host has a working Spotify login (never an iPad or iPhone, because their browsers block it). You can also pick **TV board** or **This device**.
- **Volume:** the host has a **🔊 Sound** dropdown (lobby, board and question screens) with three sliders: **Theme & timer music**, **Songs & clips** and **Sound effects**. They set the volume on whichever screen plays the sound, usually the TV board. Spotify's regular player doesn't let websites change its volume, so Spotify songs follow the device's own volume unless Spotify Premium is linked on that screen; with Premium linked, the theme and song clips follow the sliders (and clips play the full song through your account).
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
