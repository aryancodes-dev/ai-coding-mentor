/* ACM_DATA_PROJECTS — 6 guided projects for the AI Coding Mentor Platform.
   Each project is completable inside the platform. Starter/final code is real,
   complete and runnable. Steps are saved to progress.projects[pid].steps. */
var ACM_DATA_PROJECTS = [
  {
    id: "number-guessing",
    title: "Number Guessing Game",
    lang: "Python",
    difficulty: "Beginner",
    overview: "Build a classic number guessing game in Python. The computer picks a secret number between 1 and 100, you guess it, and the game tells you whether each guess is too high or too low. You will practise random numbers, loops, if/else, input handling and keeping score across rounds.",
    steps: [
      {
        title: "Set up the file and import random",
        detail: "Create a file called guessing_game.py. Import the random module — it gives you random.randint() to pick the secret number. Add a welcome message so the player knows the rules before the first guess.",
        code: "import random\n\nprint(\"Welcome to the Number Guessing Game!\")\nprint(\"I am thinking of a number between 1 and 100.\")\nprint(\"Try to guess it in as few attempts as you can.\")"
      },
      {
        title: "Pick the secret number",
        detail: "Use random.randint(1, 100) to choose the secret number. Store it in a variable called secret_number. Also create an attempts counter starting at 0 so you can report the score at the end.",
        code: "secret_number = random.randint(1, 100)\nattempts = 0"
      },
      {
        title: "Read the player's guess safely",
        detail: "Ask for a guess with input(). Players sometimes type letters by mistake, so wrap the conversion in try/except: if int() fails, print a friendly message and ask again instead of crashing.",
        code: "while True:\n    try:\n        guess = int(input(\"Enter your guess: \"))\n        break\n    except ValueError:\n        print(\"Please type a whole number.\")"
      },
      {
        title: "Give higher / lower hints",
        detail: "Compare the guess with the secret number. If it is lower, print 'Too low — try a higher number.' If it is higher, print 'Too high — try a lower number.' Increase the attempts counter on every valid guess.",
        code: "attempts += 1\n\nif guess < secret_number:\n    print(\"Too low - try a higher number.\")\nelif guess > secret_number:\n    print(\"Too high - try a lower number.\")\nelse:\n    print(\"Correct! You guessed it in\", attempts, \"attempts.\")"
      },
      {
        title: "Loop until the player wins",
        detail: "Wrap the guessing logic in a while True loop that only breaks when the guess equals the secret number. This is the main game loop — it keeps asking until the player wins.",
        code: "while True:\n    try:\n        guess = int(input(\"Enter your guess: \"))\n    except ValueError:\n        print(\"Please type a whole number.\")\n        continue\n\n    attempts += 1\n\n    if guess < secret_number:\n        print(\"Too low - try a higher number.\")\n    elif guess > secret_number:\n        print(\"Too high - try a lower number.\")\n    else:\n        print(\"Correct! You guessed it in\", attempts, \"attempts.\")\n        break"
      },
      {
        title: "Add a play-again option",
        detail: "After a win, ask 'Play again? (y/n)'. If the answer is 'y', pick a new secret number, reset attempts to 0 and start a new round. Anything else ends the program with a goodbye message.",
        code: "# Play-again loop - run this on its own to see how it works.\n# In the full game, this sits at the end of the outer while loop.\nwhile True:\n    print(\"Round over.\")\n    play_again = input(\"Play again? (y/n): \").strip().lower()\n    if play_again != \"y\":\n        print(\"Thanks for playing!\")\n        break\n    print(\"Starting a new round...\")"
      },
      {
        title: "Put it together and run it",
        detail: "Combine all the steps into one file. Run it with: python3 guessing_game.py. Play a full round, test a wrong input like 'abc' to check the error handling, and try the play-again option. The complete program is below.",
        code: "import random\n\nprint(\"Welcome to the Number Guessing Game!\")\nprint(\"I am thinking of a number between 1 and 100.\")\n\nwhile True:\n    secret_number = random.randint(1, 100)\n    attempts = 0\n\n    while True:\n        try:\n            guess = int(input(\"Enter your guess: \"))\n        except ValueError:\n            print(\"Please type a whole number.\")\n            continue\n\n        attempts += 1\n\n        if guess < secret_number:\n            print(\"Too low - try a higher number.\")\n        elif guess > secret_number:\n            print(\"Too high - try a lower number.\")\n        else:\n            print(\"Correct! You guessed it in\", attempts, \"attempts.\")\n            break\n\n    play_again = input(\"Play again? (y/n): \").strip().lower()\n    if play_again != \"y\":\n        print(\"Thanks for playing!\")\n        break"
      }
    ]
  },
  {
    id: "todo-app",
    title: "To-Do App",
    lang: "JavaScript + HTML",
    difficulty: "Beginner",
    overview: "Build a to-do list app that runs in the browser. You can add tasks, mark them done, delete them, and your list is saved in localStorage so it is still there after you refresh the page. You will practise the DOM, events, arrays and localStorage.",
    steps: [
      {
        title: "Create the HTML structure",
        detail: "Make index.html with a heading, a text input, an Add button and an empty unordered list. Give each element an id so JavaScript can find it: task-input, add-btn and task-list.",
        code: "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My To-Do App</title>\n</head>\n<body>\n  <h1>My To-Do List</h1>\n  <input id=\"task-input\" type=\"text\" placeholder=\"Add a new task...\">\n  <button id=\"add-btn\">Add</button>\n  <ul id=\"task-list\"></ul>\n  <script src=\"app.js\"></script>\n</body>\n</html>"
      },
      {
        title: "Store tasks in an array and save them",
        detail: "In app.js, keep tasks in an array. Each task is an object { text, done }. Write saveTasks() to store the array in localStorage as JSON, and loadTasks() to read it back when the page opens.",
        code: "let tasks = loadTasks();\n\nfunction saveTasks() {\n  localStorage.setItem(\"tasks\", JSON.stringify(tasks));\n}\n\nfunction loadTasks() {\n  const saved = localStorage.getItem(\"tasks\");\n  return saved ? JSON.parse(saved) : [];\n}"
      },
      {
        title: "Render the task list",
        detail: "Write renderTasks() to rebuild the list from the array: clear the <ul>, then create one <li> per task. Done tasks get a 'done' class so CSS can strike them through. Each item gets a checkbox button and a delete button.",
        code: "const taskList = document.getElementById(\"task-list\");\n\nfunction renderTasks() {\n  taskList.innerHTML = \"\";\n  tasks.forEach((task, index) => {\n    const li = document.createElement(\"li\");\n    if (task.done) li.classList.add(\"done\");\n\n    const toggleBtn = document.createElement(\"button\");\n    toggleBtn.textContent = task.done ? \"Undo\" : \"Done\";\n    toggleBtn.addEventListener(\"click\", () => toggleTask(index));\n\n    const deleteBtn = document.createElement(\"button\");\n    deleteBtn.textContent = \"Delete\";\n    deleteBtn.addEventListener(\"click\", () => deleteTask(index));\n\n    li.append(task.text + \" \", toggleBtn, \" \", deleteBtn);\n    taskList.appendChild(li);\n  });\n}"
      },
      {
        title: "Add a new task",
        detail: "When the Add button is clicked (or Enter is pressed in the input), read the input value, ignore it if it is empty, push { text, done: false } onto the array, save, re-render and clear the input.",
        code: "const taskInput = document.getElementById(\"task-input\");\nconst addBtn = document.getElementById(\"add-btn\");\n\nfunction addTask() {\n  const text = taskInput.value.trim();\n  if (text === \"\") return;\n  tasks.push({ text: text, done: false });\n  saveTasks();\n  renderTasks();\n  taskInput.value = \"\";\n  taskInput.focus();\n}\n\naddBtn.addEventListener(\"click\", addTask);\ntaskInput.addEventListener(\"keydown\", (event) => {\n  if (event.key === \"Enter\") addTask();\n});"
      },
      {
        title: "Toggle and delete tasks",
        detail: "toggleTask flips task.done and re-renders; deleteTask removes the task at that index with splice() and re-renders. Both save the array first so the change survives a refresh.",
        code: "function toggleTask(index) {\n  tasks[index].done = !tasks[index].done;\n  saveTasks();\n  renderTasks();\n}\n\nfunction deleteTask(index) {\n  tasks.splice(index, 1);\n  saveTasks();\n  renderTasks();\n}"
      },
      {
        title: "Render on load and add basic styling",
        detail: "Call renderTasks() once when the script loads so saved tasks appear immediately. Add a small <style> block: strike through .done items, space the list out, and make the buttons readable. Then open index.html in a browser, add tasks, refresh the page and confirm they are still there.",
        code: "<style>\n  body { font-family: sans-serif; max-width: 500px; margin: 40px auto; }\n  li.done { text-decoration: line-through; color: #888; }\n  li { margin: 8px 0; }\n  button { margin-left: 6px; cursor: pointer; }\n</style>\n\n<script>\n  renderTasks();\n</script>"
      }
    ]
  },
  {
    id: "calculator",
    title: "Calculator",
    lang: "JavaScript",
    difficulty: "Beginner",
    overview: "Build a working calculator in the browser with buttons for digits, +, -, x, /, equals and clear. You will practise event handling, keeping state in variables, and writing a small function that safely evaluates the expression you built.",
    steps: [
      {
        title: "Build the button layout",
        detail: "Create index.html with a readonly display input and a grid of buttons: digits 0-9, decimal point, + - * /, C (clear) and = (equals). Give every button the class 'btn' and a data-value attribute holding the character it inserts.",
        code: "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Calculator</title>\n</head>\n<body>\n  <h1>Calculator</h1>\n  <input id=\"display\" type=\"text\" readonly value=\"0\">\n  <div id=\"buttons\">\n    <button class=\"btn\" data-value=\"7\">7</button>\n    <button class=\"btn\" data-value=\"8\">8</button>\n    <button class=\"btn\" data-value=\"9\">9</button>\n    <button class=\"btn\" data-value=\"/\">/</button>\n    <button class=\"btn\" data-value=\"4\">4</button>\n    <button class=\"btn\" data-value=\"5\">5</button>\n    <button class=\"btn\" data-value=\"6\">6</button>\n    <button class=\"btn\" data-value=\"*\">x</button>\n    <button class=\"btn\" data-value=\"1\">1</button>\n    <button class=\"btn\" data-value=\"2\">2</button>\n    <button class=\"btn\" data-value=\"3\">3</button>\n    <button class=\"btn\" data-value=\"-\">-</button>\n    <button class=\"btn\" data-value=\"0\">0</button>\n    <button class=\"btn\" data-value=\".\">.</button>\n    <button class=\"btn\" data-value=\"C\">C</button>\n    <button class=\"btn\" data-value=\"+\">+</button>\n    <button class=\"btn\" id=\"equals\" data-value=\"=\">=</button>\n  </div>\n  <script src=\"app.js\"></script>\n</body>\n</html>"
      },
      {
        title: "Track the current expression",
        detail: "In app.js, keep the expression in a string variable called current, starting as an empty string. Keep a reference to the display element and a function updateDisplay() that writes the current expression (or 0 when empty) into it.",
        code: "const display = document.getElementById(\"display\");\nlet current = \"\";\n\nfunction updateDisplay() {\n  display.value = current === \"\" ? \"0\" : current;\n}"
      },
      {
        title: "Handle digit and operator buttons",
        detail: "Attach one click listener to every .btn. When a button is pressed, read its data-value: C clears, = calculates, anything else appends to current. Update the display after every press.",
        code: "document.querySelectorAll(\".btn\").forEach((button) => {\n  button.addEventListener(\"click\", () => {\n    const value = button.dataset.value;\n    if (value === \"C\") {\n      current = \"\";\n    } else if (value === \"=\") {\n      calculate();\n    } else {\n      current += value;\n    }\n    updateDisplay();\n  });\n});"
      },
      {
        title: "Calculate the result safely",
        detail: "Write calculate() to evaluate the expression. Never use eval() on raw input — instead check the expression only contains digits, operators, dots and spaces with a regular expression, then evaluate it with the Function constructor. If the result is not a finite number, show 'Error'.",
        code: "function calculate() {\n  if (current === \"\") return;\n  if (!/^[0-9+\\-*/.\\s]+$/.test(current)) {\n    current = \"Error\";\n    return;\n  }\n  try {\n    const result = Function(\"return (\" + current + \")\")();\n    current = Number.isFinite(result) ? String(result) : \"Error\";\n  } catch (error) {\n    current = \"Error\";\n  }\n}"
      },
      {
        title: "Add keyboard support",
        detail: "Let users type on their keyboard too: listen for keydown on the document. Digits and operators append, Enter calculates, Escape or 'c' clears, Backspace deletes the last character. Ignore any other key.",
        code: "document.addEventListener(\"keydown\", (event) => {\n  const key = event.key;\n  if (/[0-9+\\-*/.]/.test(key)) {\n    current += key;\n  } else if (key === \"Enter\") {\n    calculate();\n  } else if (key === \"Escape\" || key === \"c\" || key === \"C\") {\n    current = \"\";\n  } else if (key === \"Backspace\") {\n    current = current.slice(0, -1);\n  } else {\n    return;\n  }\n  updateDisplay();\n});"
      },
      {
        title: "Style it and test every operation",
        detail: "Add CSS to lay the buttons out in a 4-column grid and make the display large and right-aligned. Then test: 12 + 7, 9 * 6, 10 / 4, 5 - 8 (negative result), 1 / 0 (should show Error), and pressing C. Fix anything that behaves wrong.",
        code: "<style>\n  body { font-family: sans-serif; max-width: 320px; margin: 40px auto; }\n  #display { width: 100%; font-size: 28px; text-align: right;\n    padding: 10px; box-sizing: border-box; margin-bottom: 10px; }\n  #buttons { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }\n  .btn { font-size: 20px; padding: 14px 0; cursor: pointer; }\n  #equals { grid-column: span 4; }\n</style>"
      }
    ]
  },
  {
    id: "quiz-app",
    title: "Quiz App",
    lang: "JavaScript",
    difficulty: "Intermediate",
    overview: "Build an interactive quiz app: one question at a time, four options, instant feedback, a running score and a final result screen with a restart button. You will practise arrays of objects, rendering from data, and managing app state in JavaScript.",
    steps: [
      {
        title: "Create the HTML shell",
        detail: "Make index.html with a container div: a heading, a question paragraph, a div for the four option buttons, a feedback paragraph, a Next button and a score line. The JavaScript will fill these in as the quiz runs.",
        code: "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Quiz App</title>\n</head>\n<body>\n  <h1>JavaScript Quiz</h1>\n  <p id=\"question\"></p>\n  <div id=\"options\"></div>\n  <p id=\"feedback\"></p>\n  <button id=\"next-btn\">Next</button>\n  <p id=\"score\"></p>\n  <script src=\"app.js\"></script>\n</body>\n</html>"
      },
      {
        title: "Write the questions data",
        detail: "In app.js, create an array called questions. Each item is an object with q (the question), options (an array of 4 strings) and answer (the index of the correct option, 0-3). Write 5 questions about JavaScript basics.",
        code: "const questions = [\n  {\n    q: \"Which keyword declares a variable that can be reassigned?\",\n    options: [\"const\", \"let\", \"var is the only one\", \"static\"],\n    answer: 1\n  },\n  {\n    q: \"What does '2' + 2 evaluate to in JavaScript?\",\n    options: [\"4\", \"'22'\", \"NaN\", \"22\"],\n    answer: 1\n  },\n  {\n    q: \"Which method adds an item to the end of an array?\",\n    options: [\"push()\", \"pop()\", \"shift()\", \"slice()\"],\n    answer: 0\n  },\n  {\n    q: \"What is the result of typeof [] ?\",\n    options: [\"'array'\", \"'list'\", \"'object'\", \"'undefined'\"],\n    answer: 2\n  },\n  {\n    q: \"Which of these is a falsy value?\",\n    options: [\"'0'\", \"[]\", \"0\", \"'false'\"],\n    answer: 2\n  }\n];"
      },
      {
        title: "Track quiz state",
        detail: "Keep two variables: currentQuestion (index of the question being shown) and score (number of correct answers). Also keep answered (true once the current question has been answered) so a player cannot click twice for two points.",
        code: "let currentQuestion = 0;\nlet score = 0;\nlet answered = false;\n\nconst questionEl = document.getElementById(\"question\");\nconst optionsEl = document.getElementById(\"options\");\nconst feedbackEl = document.getElementById(\"feedback\");\nconst nextBtn = document.getElementById(\"next-btn\");\nconst scoreEl = document.getElementById(\"score\");"
      },
      {
        title: "Render one question",
        detail: "Write showQuestion(): set the question text, clear the options div, and create one button per option. Each button calls selectAnswer(i) when clicked. Reset the feedback text and hide the Next button until an answer is chosen.",
        code: "function showQuestion() {\n  answered = false;\n  feedbackEl.textContent = \"\";\n  nextBtn.style.display = \"none\";\n  const item = questions[currentQuestion];\n  questionEl.textContent = (currentQuestion + 1) + \". \" + item.q;\n  optionsEl.innerHTML = \"\";\n  item.options.forEach((option, index) => {\n    const button = document.createElement(\"button\");\n    button.textContent = option;\n    button.addEventListener(\"click\", () => selectAnswer(index));\n    optionsEl.appendChild(button);\n  });\n}"
      },
      {
        title: "Check the answer and give feedback",
        detail: "selectAnswer(i) ignores clicks after the question is answered. If i equals the correct answer index, add 1 to the score and show 'Correct!'. Otherwise show 'Wrong — the correct answer is: ...'. Then show the Next button and update the score line.",
        code: "function selectAnswer(index) {\n  if (answered) return;\n  answered = true;\n  const item = questions[currentQuestion];\n  if (index === item.answer) {\n    score++;\n    feedbackEl.textContent = \"Correct!\";\n  } else {\n    feedbackEl.textContent = \"Wrong - the correct answer is: \" + item.options[item.answer];\n  }\n  scoreEl.textContent = \"Score: \" + score + \" / \" + questions.length;\n  nextBtn.style.display = \"inline-block\";\n}"
      },
      {
        title: "Move to the next question or finish",
        detail: "When Next is clicked, move to the next question. If there are no more questions, show the final result: 'Quiz finished! You scored X out of 5.' and change the Next button into a Restart button that resets the state and shows question 1 again.",
        code: "nextBtn.addEventListener(\"click\", () => {\n  currentQuestion++;\n  if (currentQuestion < questions.length) {\n    showQuestion();\n  } else {\n    questionEl.textContent = \"Quiz finished! You scored \" + score + \" out of \" + questions.length + \".\";\n    optionsEl.innerHTML = \"\";\n    feedbackEl.textContent = \"\";\n    nextBtn.textContent = \"Restart\";\n    nextBtn.onclick = () => {\n      currentQuestion = 0;\n      score = 0;\n      nextBtn.textContent = \"Next\";\n      nextBtn.onclick = null;\n      showQuestion();\n      scoreEl.textContent = \"\";\n    };\n  }\n});"
      },
      {
        title: "Start the quiz and test it",
        detail: "Call showQuestion() once at the bottom of app.js so the first question appears on load. Open index.html, answer all 5 questions, check the score updates, try clicking an option twice (it must not add two points), and restart the quiz from the result screen.",
        code: "showQuestion();"
      }
    ]
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    lang: "HTML/CSS",
    difficulty: "Beginner",
    overview: "Build a personal portfolio website with an About section, a Projects section and a Contact section — the kind of site every developer needs. You will practise semantic HTML, CSS layout with flexbox, and making a page that looks good on a phone as well as a laptop.",
    steps: [
      {
        title: "Plan the sections",
        detail: "A good portfolio has five parts: a header with your name and navigation, a hero section with a one-line introduction, an About section, a Projects section with cards, and a Contact section with links. Sketch this on paper before writing any code — it takes two minutes and saves confusion later."
      },
      {
        title: "Write the semantic HTML",
        detail: "Create index.html using semantic tags: <header>, <nav>, <main>, <section> and <footer>. Use real content about yourself — your name, what you are learning, and two or three real projects you have actually built. Never invent projects you have not made.",
        code: "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Aryan Kumar Shah - Aspiring Software Developer</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <header>\n    <h1>Aryan Kumar Shah</h1>\n    <nav>\n      <a href=\"#about\">About</a>\n      <a href=\"#projects\">Projects</a>\n      <a href=\"#contact\">Contact</a>\n    </nav>\n  </header>\n  <main>\n    <section id=\"hero\">\n      <h2>Aspiring Software Developer</h2>\n      <p>BCA student building real projects in Python, JavaScript and C.</p>\n    </section>\n    <section id=\"about\">\n      <h2>About Me</h2>\n      <p>I am a first-year BCA student at MAKAUT, learning programming by building projects and solving problems every day.</p>\n    </section>\n    <section id=\"projects\">\n      <h2>Projects</h2>\n      <div class=\"project-grid\">\n        <article class=\"project-card\">\n          <h3>Number Guessing Game</h3>\n          <p>A Python game with hints, score tracking and play-again mode.</p>\n        </article>\n        <article class=\"project-card\">\n          <h3>To-Do App</h3>\n          <p>A browser to-do list with add, complete and delete, saved in localStorage.</p>\n        </article>\n      </div>\n    </section>\n    <section id=\"contact\">\n      <h2>Contact</h2>\n      <p>Email me at <a href=\"mailto:arynkmrshh@gmail.com\">arynkmrshh@gmail.com</a></p>\n    </section>\n  </main>\n  <footer>\n    <p>&copy; 2026 Aryan Kumar Shah</p>\n  </footer>\n</body>\n</html>"
      },
      {
        title: "Style the base page",
        detail: "Create style.css. Set a clean font, a dark background with light text (or light background with dark text — pick one and stay consistent), comfortable line spacing, and a centred content column with max-width so lines never stretch across a wide screen.",
        code: "body {\n  font-family: system-ui, -apple-system, sans-serif;\n  background: #0f172a;\n  color: #e2e8f0;\n  line-height: 1.6;\n  margin: 0;\n}\n\nmain, header, footer {\n  max-width: 800px;\n  margin: 0 auto;\n  padding: 0 20px;\n}\n\na { color: #38bdf8; }"
      },
      {
        title: "Lay out the header and hero",
        detail: "Use flexbox to put your name on the left and the navigation links on the right. Give the hero section extra padding and a larger heading so it reads as the first thing on the page.",
        code: "header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 20px;\n  padding-bottom: 20px;\n}\n\nheader h1 { font-size: 22px; margin: 0; }\n\nnav a { margin-left: 16px; text-decoration: none; }\n\n#hero { padding: 60px 20px; text-align: center; }\n#hero h2 { font-size: 36px; margin-bottom: 8px; }"
      },
      {
        title: "Build the project cards",
        detail: "Style .project-grid as a grid with two columns and a gap, and .project-card with a border, rounded corners and padding. Each card has a project title, one honest sentence about what it does, and the technologies used.",
        code: ".project-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n\n.project-card {\n  border: 1px solid #334155;\n  border-radius: 12px;\n  padding: 16px;\n}\n\n.project-card h3 { margin-top: 0; }"
      },
      {
        title: "Make it responsive",
        detail: "Add a media query: below 600px wide, stack the header vertically, shrink the hero heading, and make the project grid a single column. Then test by narrowing your browser window and on a phone — nothing should overflow sideways.",
        code: "@media (max-width: 600px) {\n  header { flex-direction: column; gap: 8px; }\n  #hero h2 { font-size: 26px; }\n  .project-grid { grid-template-columns: 1fr; }\n}"
      }
    ]
  },
  {
    id: "rock-paper-scissors",
    title: "Rock-Paper-Scissors",
    lang: "Python",
    difficulty: "Beginner",
    overview: "Build Rock-Paper-Scissors against the computer in Python. You will practise random choice, comparing strings, keeping a running score over several rounds, and validating input so a typo does not break the game.",
    steps: [
      {
        title: "Set up choices and score",
        detail: "Create rps.py. Import random, define a list of the three choices ['rock', 'paper', 'scissors'], and create score variables for the player, the computer and draws, all starting at 0.",
        code: "import random\n\nchoices = [\"rock\", \"paper\", \"scissors\"]\nplayer_score = 0\ncomputer_score = 0\ndraws = 0\n\nprint(\"Rock, Paper, Scissors - first to 3 wins!\")"
      },
      {
        title: "Get and validate the player's move",
        detail: "Ask the player for a move with input(). Convert it to lowercase and strip spaces. If it is not in the choices list, print the valid options and ask again instead of crashing.",
        code: "while True:\n    player = input(\"Your move (rock/paper/scissors): \").strip().lower()\n    if player in choices:\n        break\n    print(\"Invalid move. Please type rock, paper or scissors.\")"
      },
      {
        title: "Let the computer choose",
        detail: "Use random.choice(choices) to pick the computer's move. Print both moves so the player can see what happened each round.",
        code: "computer = random.choice(choices)\nprint(\"You chose:\", player)\nprint(\"Computer chose:\", computer)"
      },
      {
        title: "Decide the winner of a round",
        detail: "If both moves are equal it is a draw. Otherwise rock beats scissors, scissors beats paper and paper beats rock. Update the right score variable and print the result of the round.",
        code: "if player == computer:\n    draws += 1\n    print(\"It is a draw!\")\nelif (player == \"rock\" and computer == \"scissors\") or \\\n     (player == \"scissors\" and computer == \"paper\") or \\\n     (player == \"paper\" and computer == \"rock\"):\n    player_score += 1\n    print(\"You win this round!\")\nelse:\n    computer_score += 1\n    print(\"Computer wins this round!\")\n\nprint(\"Score - You:\", player_score, \" Computer:\", computer_score, \" Draws:\", draws)"
      },
      {
        title: "Play rounds until someone reaches 3",
        detail: "Wrap the round logic in a while loop that runs while both scores are below 3. When the loop ends, announce the overall winner based on who reached 3 first.",
        code: "while player_score < 3 and computer_score < 3:\n    # one round goes here (steps 2-4)\n    pass\n\nif player_score == 3:\n    print(\"You won the game!\")\nelse:\n    print(\"Computer won the game. Better luck next time!\")"
      },
      {
        title: "Put it together and run it",
        detail: "Combine all the steps into one file, replacing the pass placeholder with the real round code. Run it with: python3 rps.py. Play a full game, test an invalid move like 'stone', and confirm the first-to-3 ending works. The complete program is below.",
        code: "import random\n\nchoices = [\"rock\", \"paper\", \"scissors\"]\nplayer_score = 0\ncomputer_score = 0\ndraws = 0\n\nprint(\"Rock, Paper, Scissors - first to 3 wins!\")\n\nwhile player_score < 3 and computer_score < 3:\n    while True:\n        player = input(\"Your move (rock/paper/scissors): \").strip().lower()\n        if player in choices:\n            break\n        print(\"Invalid move. Please type rock, paper or scissors.\")\n\n    computer = random.choice(choices)\n    print(\"You chose:\", player)\n    print(\"Computer chose:\", computer)\n\n    if player == computer:\n        draws += 1\n        print(\"It is a draw!\")\n    elif (player == \"rock\" and computer == \"scissors\") or \\\n         (player == \"scissors\" and computer == \"paper\") or \\\n         (player == \"paper\" and computer == \"rock\"):\n        player_score += 1\n        print(\"You win this round!\")\n    else:\n        computer_score += 1\n        print(\"Computer wins this round!\")\n\n    print(\"Score - You:\", player_score, \" Computer:\", computer_score, \" Draws:\", draws)\n\nif player_score == 3:\n    print(\"You won the game!\")\nelse:\n    print(\"Computer won the game. Better luck next time!\")"
      }
    ]
  }
];
