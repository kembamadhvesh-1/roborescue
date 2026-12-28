# STEMsphere: Logic & Launch!

A learning game in one web page. Help Sparky the robot repair an island by writing small programs and launching seed pods, then try the hands-on labs.

Live at https://roborescue.onrender.com

## What is in it

- 7 coding missions: moves, turns, jumps, loops and if statements on a 6 by 6 map
- 5 bug hunts: a program that does not work, to test, understand and fix
- 5 expert coding missions: loops in loops, repeat until, if blocked and a block of your own
- Tools for programmers: run one step at a time with a sentence about what each step did, change the speed, move blocks up and down, undo, and see the program as Python, JavaScript or AP pseudocode. Students can also type the program as Python. Mistakes are explained by line. Programs are saved for each mission
- 7 launch missions: force, mass, angle, wind and gravity, with a log and graph of every shot and the math behind it. Students can predict a landing, then launch to check it
- Trees grow fruit for the shortest program or a landing in the middle of the soil
- Today's map: a new puzzle every day, the same for everyone, easier on Monday and harder by Sunday
- A map builder. A map travels inside its link, so nothing is uploaded
- Labs for ten AP subjects, grouped by STEM: Biology, Chemistry and Environmental Science (science), Computer Science Principles and Cybersecurity (technology), Physics C: Mechanics and Physics C: Electricity and Magnetism (engineering), Precalculus, Calculus AB and Statistics (math). Each has endless practice problems at middle school and high school level, which explain the mistake behind common wrong answers. A mixed review on the progress page draws from all ten, and brings back the kinds of problem a student missed until they get one right on the first try. A ten-problem practice test gives one try each and explains every answer at the end
- A progress page, with a code that moves your progress to another device
- Worksheets to print from the guide: ten practice problems, with the answers on their own page
- An address for every lab, such as `/#statistics`, so a class can open it directly
- A 10-question quiz to take before and after playing, with a results table you can copy as CSV. The second quiz ends with a review of what was missed
- A short tutorial on the first visit. It can be skipped, and it does not come back in that browser
- A page after the tutorial that asks which related courses, AP or not, someone has taken and suggests labs to match
- English and Spanish. Program code in the labs stays in English

## Run it

Open `index.html` in a browser. There is nothing to install.

The fonts are in the `fonts` folder. If you copy `index.html` somewhere without that folder, the page still works and uses the device's own fonts.

## Use it offline

Open the live site once with internet and wait a few seconds. `sw.js` saves the page, fonts and icons on that device, and after that the site opens without internet. When there is internet, it loads the newest version.

On an iPad or iPhone, Safari can delete saved sites after about a week without a visit. To avoid that, tap Share, then Add to Home Screen, and open STEMsphere from the new icon once while online. The icon keeps its own progress, separate from Safari's. To move progress over, copy your code from My progress in Safari and paste it in the icon's version.

## Where data goes

Finished missions, saved programs, daily maps, practice counts, settings, quiz results and whether the tutorial was finished or skipped are saved in the browser on that device. The answers on the past-courses page are not saved. The page does not send anything anywhere, and it loads nothing from other sites. The quiz asks for a student number instead of a name. Clearing the browser's site data removes them.

## Change it

The app is in `index.html`. The fonts, the icons, `manifest.json` (the name and icon on a Home Screen) and `sw.js` (offline use) are separate files.

- **Text:** the English text is in the page. Its Spanish version is in `ES_TEXT`, or beside it in a `tr('English', 'Spanish')` call. If you change an English sentence that is a key in `ES_TEXT`, change the key too.
- **Missions:** they are in `LEVELS`, with Spanish in `LEVELS_ES`. `par` is the fewest blocks that solve the map. `solveMap(level)` in the browser console finds it for missions that use only the six basic blocks, up to 9 blocks long.
- **Page addresses:** they are in `PAGE_ADDRESS`. A new page needs one, or Back will not return to it.
- **Practice problems:** they are in `PRACTICE`. Each function makes one problem with new numbers, its answer, its steps and `traps`: the answers that common mistakes give. Add new functions at the end of a list, because the saved list of missed problems remembers each one by its place.
- **Biology, chemistry, cybersecurity, calculus and electricity labs:** they are in `UNIT_LABS`, with one entry for each unit of the College Board course. `run` takes the slider values and returns the numbers, the drawing and the sentence below it. `first` is the number of the first unit, for a course that does not start at 1. Their multiple-choice puzzles are in `CHOICE_PUZZLES`, and the ones with their own controls in `MADE_PUZZLES`.
- **Lab groups:** the drop-down menus in the page (`labTabs`) and `STEM_GROUPS` hold the same four groups. The guide's "Find an AP unit" list is built from `UNIT_LABS` and `EXTRA_UNITS` (the unit experiments added to an older lab), so new units appear there on their own. Keep the order of `COURSES` and `LAB_SOLVED`, because saved progress goes by position.
- **Typed programs:** `readPython` in `index.html` turns the text into the same blocks the buttons make. It accepts only Sparky's commands and never runs the text as code.
- **Styles:** the page uses [Tailwind CSS](https://v3.tailwindcss.com) classes, and their CSS is built into the page. After using a class that was not in the page before, rebuild it with [Node.js](https://nodejs.org):

  ```sh
  npm --prefix tools install
  npm --prefix tools run css
  ```

  - **Colors and corners:** they are CSS variables at the top of `index.html`. Lagoon (`--lab`) and Sparky's orange (`--go`, only for the main action) are the same in every section. Corners are `--r` or `--r-lg`.

- **Sparky's moods:** each mood is a symbol, such as `s-sparky-happy`, built from the shared body, head and leaves. `react(mood, text)` changes Sparky beside the mission until the program or shot changes. `coachAdvice` holds the lines for the rest of the time.
- **Celebrations:** `cheer()` is for a right answer. `showModal` with its next button on opens the full-screen ending of a mission. Neither moves anything for people who turned on reduced motion.

- **Loading:** `index.html` has two scripts. The first runs the missions. The second, about half of the file, holds the labs, the quiz and practice, so a slow phone can start a mission before it arrives. Code in the first script may use something from the second only after `labsReady` is true. Until then, `labsWaiting` keeps the saved lab progress. The page shows "Loading" before the first script (`booting` on the `html` element) and in the labs before the second (`labs-waiting`).
- **Lab links:** `renderJumps` puts the AP units, Puzzles and Practice links under each lab's title.
- **Files:** if the page starts using a new file, or a font or icon changes, update the list in `sw.js` and raise the number in `CACHE`. Changes to `index.html` need nothing extra.

Pushing to `main` updates the live site.

## Credits

Icons from [Lucide](https://lucide.dev) (ISC license). Fonts: Gabarito, Atkinson Hyperlegible Next, JetBrains Mono and Figtree (only for the digit 0), under the SIL Open Font License in `fonts/OFL.txt`.
