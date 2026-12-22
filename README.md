# STEMsphere: Logic & Launch!

A learning game in one web page. Help Sparky the robot repair an island by writing small programs and launching seed pods, then try the hands-on labs.

Live at https://roborescue.onrender.com

## What is in it

- 7 coding missions: moves, turns, jumps, loops and if statements on a 6 by 6 map
- 7 launch missions: force, mass, angle, wind and gravity
- Labs for five AP subjects: Computer Science Principles, Statistics, Environmental Science, Precalculus and Physics C
- A 10-question quiz to take before and after playing, with a results table you can copy as CSV
- A short tutorial on the first visit. It can be skipped, and it does not come back in that browser
- A page after the tutorial that asks which related courses, AP or not, someone has taken and suggests labs to match
- English and Spanish. Program code in the labs stays in English

## Run it

Open `index.html` in a browser. There is nothing to install.

The fonts are in the `fonts` folder. If you copy `index.html` somewhere without that folder, the page still works and uses the device's own fonts.

## Use it offline

Open the live site once with internet and wait a few seconds. `sw.js` saves the page, fonts and icons on that device, and after that the site opens without internet. When there is internet, it loads the newest version.

On an iPad or iPhone, Safari can delete saved sites after about a week without a visit. To avoid that, tap Share, then Add to Home Screen, and open STEMsphere from the new icon once while online. The icon keeps its own progress, separate from Safari's.

## Where data goes

Finished missions, settings, quiz results and whether the tutorial was finished or skipped are saved in the browser on that device. The answers on the past-courses page are not saved. The page does not send anything anywhere, and it loads nothing from other sites. The quiz asks for a student number instead of a name. Clearing the browser's site data removes them.

## Change it

The app is in `index.html`. The fonts, the icons, `manifest.json` (the name and icon on a Home Screen) and `sw.js` (offline use) are separate files.

- **Text:** the English text is in the page. Its Spanish version is in `ES_TEXT`, or beside it in a `tr('English', 'Spanish')` call. If you change an English sentence that is a key in `ES_TEXT`, change the key too.
- **Styles:** the page uses [Tailwind CSS](https://v3.tailwindcss.com) classes, and their CSS is built into the page. After using a class that was not in the page before, rebuild it with [Node.js](https://nodejs.org):

  ```sh
  npm --prefix tools install
  npm --prefix tools run css
  ```

  - **Colors:** they are CSS variables at the top of `index.html`. Each section sets its own `--lab` color, and orange (`--go`) is only for the main action.

- **Files:** if the page starts using a new file, or a font or icon changes, update the list in `sw.js` and raise the number in `CACHE`. Changes to `index.html` need nothing extra.

Pushing to `main` updates the live site.

## Credits

Icons from [Lucide](https://lucide.dev) (ISC license). Fonts: Gabarito, Atkinson Hyperlegible Next, JetBrains Mono and Figtree (only for the digit 0), under the SIL Open Font License in `fonts/OFL.txt`.
