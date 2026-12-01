// src/data/exam-bank.js — server-side certificate exam question bank (v2.0.0).
// Original questions written for the AI Coding Mentor certificate exams.
// 8 paths x 2 tiers (Basic / Hard) x 10 questions = 160 questions.
// Each question: { id, q, options: [4 strings], answer: index of correct option }.
// The `answer` field is SERVER-ONLY: /api/exam/start strips it before
// sending questions to the client and stores the shuffled mapping with
// the attempt, so the correct answer never leaves the server.
// Pass marks: Basic 90% (9/10), Hard 95% (10/10).
'use strict';

const PASS_MARKS = { Basic: 0.9, Hard: 0.95 };
const PATHS = ['python', 'c', 'cpp', 'java', 'javascript', 'dsa', 'sql', 'web'];
const TIERS = ['Basic', 'Hard'];

// q(id, question, [4 options], correctIndex)
function q(id, text, options, answer) {
  return { id, q: text, options, answer };
}

const EXAM_BANK = {
  python: {
    Basic: [
      q('py-b1', 'What does print(2 + 3 * 4) output in Python?', ['20', '14', '24', '9'], 1),
      q('py-b2', 'Which keyword is used to define a function in Python?', ['func', 'def', 'function', 'define'], 1),
      q('py-b3', 'What is the type of the value True in Python?', ['int', 'str', 'bool', 'NoneType'], 2),
      q('py-b4', 'Which of these creates a list in Python?', ['(1, 2, 3)', '{1, 2, 3}', '[1, 2, 3]', '<1, 2, 3>'], 2),
      q('py-b5', 'What does len("hello") return?', ['4', '5', '6', '0'], 1),
      q('py-b6', 'Which loop repeats while a condition is true?', ['for loop', 'while loop', 'if statement', 'switch'], 1),
      q('py-b7', 'What does x = 7 % 3 store in x?', ['2', '1', '3', '0'], 1),
      q('py-b8', 'How do you write a comment in Python?', ['// comment', '/* comment */', '# comment', '-- comment'], 2),
      q('py-b9', 'What does the input() function always return?', ['An integer', 'A string', 'A float', 'A boolean'], 1),
      q('py-b10', 'Which statement correctly checks if x equals 5?', ['if x = 5:', 'if x == 5:', 'if x := 5:', 'if x equals 5:'], 1),
    ],
    Hard: [
      q('py-h1', 'What does [x * x for x in range(5) if x % 2 == 0] produce?', ['[0, 4, 16]', '[0, 1, 4, 9, 16]', '[0, 4]', '[1, 9]'], 0),
      q('py-h2', 'What is the output of print(bool([]), bool(""), bool(0))?', ['True True True', 'False False False', 'True False True', 'False True False'], 1),
      q('py-h3', 'In Python, what does the "finally" block in try/except do?', ['Runs only when no error occurs', 'Runs only when an error occurs', 'Runs whether or not an error occurs', 'Stops the program'], 2),
      q('py-h4', 'What does dict.get("a", 0) return if "a" is not a key of the dict?', ['None', 'KeyError is raised', '0', '""'], 2),
      q('py-h5', 'Which of these is a generator expression?', ['[x for x in range(3)]', '(x for x in range(3))', '{x for x in range(3)}', 'x for x in range(3)'], 1),
      q('py-h6', 'What does lambda x: x + 1 create?', ['A class', 'An anonymous function', 'A decorator', 'A module'], 1),
      q('py-h7', 'What is the result of sorted([(2, "b"), (1, "a")])?', ['[(1, "a"), (2, "b")]', '[(2, "b"), (1, "a")]', 'Error: tuples cannot be sorted', '["a", "b"]'], 0),
      q('py-h8', 'What does the @ symbol do before a function definition?', ['It comments the function out', 'It applies a decorator to the function', 'It makes the function async', 'It marks the function as private'], 1),
      q('py-h9', 'What is the output of print(2 ** 3 ** 2)? (Exponentiation is right-associative.)', ['64', '512', '36', '18'], 1),
      q('py-h10', 'Which statement about Python sets is TRUE?', ['Sets keep duplicate values', 'Sets are ordered by insertion', 'Sets store only unique values', 'Sets are indexed like lists'], 2),
    ],
  },
  c: {
    Basic: [
      q('c-b1', 'Which header file is needed for printf() in C?', ['<stdlib.h>', '<stdio.h>', '<string.h>', '<math.h>'], 1),
      q('c-b2', 'What is the correct way to start the main function in C?', ['void main()', 'int main()', 'main void()', 'function main()'], 1),
      q('c-b3', 'Which format specifier prints an integer with printf()?', ['%f', '%c', '%d', '%s'], 2),
      q('c-b4', 'What is the size of an int on most modern systems?', ['1 byte', '2 bytes', '4 bytes', '8 bytes'], 2),
      q('c-b5', 'Which operator gives the remainder in C?', ['/', '%', '%%', 'mod'], 1),
      q('c-b6', 'How do you declare an integer variable named age in C?', ['int age;', 'integer age;', 'var age int;', 'age int;'], 0),
      q('c-b7', 'What does the C statement a++; do?', ['Adds 2 to a', 'Adds 1 to a', 'Sets a to 0', 'Multiplies a by 2'], 1),
      q('c-b8', 'Which loop is guaranteed to run at least once in C?', ['for', 'while', 'do-while', 'if'], 2),
      q('c-b9', 'What does char store in C?', ['A whole number only', 'A single character', 'A decimal number', 'A string of any length'], 1),
      q('c-b10', 'Which symbol ends every statement in C?', ['.', ':', ';', ','], 2),
    ],
    Hard: [
      q('c-h1', 'What does int *p = &x; make p?', ['An integer equal to x', 'A pointer holding the address of x', 'A copy of x', 'A function returning x'], 1),
      q('c-h2', 'What is the output of printf("%d", 5 / 2); in C?', ['2.5', '2', '3', '2.0'], 1),
      q('c-h3', 'Which of these correctly allocates memory for 10 ints in C?', ['malloc(10)', 'malloc(10 * sizeof(int))', 'alloc(10)', 'new int[10]'], 1),
      q('c-h4', 'What does the "static" keyword do to a local variable inside a function?', ['It makes it global', 'It keeps its value between calls', 'It makes it read-only', 'It deletes it after the call'], 1),
      q('c-h5', 'What is a segmentation fault most often caused by?', ['A syntax error', 'Accessing memory the program does not own', 'A missing semicolon', 'Dividing by 2'], 1),
      q('c-h6', 'What does free(ptr); do in C?', ['Sets ptr to NULL', 'Releases the memory ptr points to', 'Deletes the pointer variable', 'Resets the memory to zero'], 1),
      q('c-h7', 'In C, what is the value of sizeof(char)?', ['0', '1', '2', '4'], 1),
      q('c-h8', 'Which is TRUE about C arrays?', ['They know their own length', 'They are passed to functions as a pointer to the first element', 'They can grow automatically', 'They are always zero-initialised'], 1),
      q('c-h9', 'What does the preprocessor directive #define PI 3.14 do?', ['Declares a variable named PI', 'Replaces PI with 3.14 before compiling', 'Creates a constant at runtime', 'Includes a library'], 1),
      q('c-h10', 'What is the output of: int a = 5; printf("%d", a++ + ++a); ? (Sequence-point behaviour is undefined in C, so the standard answer is:)', ['11', '12', 'Undefined behaviour — the result is not guaranteed', '10'], 2),
    ],
  },
  cpp: {
    Basic: [
      q('cpp-b1', 'Which header is needed for std::cout in C++?', ['<stdio.h>', '<iostream>', '<cout.h>', '<stream.h>'], 1),
      q('cpp-b2', 'What does std::endl do in C++?', ['Ends the program', 'Inserts a newline and flushes the stream', 'Deletes the last output', 'Clears the screen'], 1),
      q('cpp-b3', 'Which keyword defines a class in C++?', ['struct only', 'class', 'object', 'type'], 1),
      q('cpp-b4', 'What is the correct way to read an integer into x from the console?', ['cin >> x;', 'cin << x;', 'cout >> x;', 'scanf(x);'], 0),
      q('cpp-b5', 'Which of these is a valid C++ comment?', ['# comment', '// comment', '-- comment', '/* only */ is invalid'], 1),
      q('cpp-b6', 'What does the "public:" label in a class do?', ['Makes members accessible from outside the class', 'Makes members private', 'Deletes the members', 'Makes the class abstract'], 0),
      q('cpp-b7', 'Which operator is used for dynamic memory allocation in C++?', ['malloc', 'alloc', 'new', 'create'], 2),
      q('cpp-b8', 'What is a std::string in C++?', ['A C-style char array', 'A class that manages a sequence of characters', 'A keyword', 'A pointer to a char'], 1),
      q('cpp-b9', 'Which loop is best when the number of iterations is known?', ['while', 'do-while', 'for', 'if'], 2),
      q('cpp-b10', 'What does the "bool" type hold in C++?', ['Only 0 or 1', 'true or false', 'Any integer', 'A single character'], 1),
    ],
    Hard: [
      q('cpp-h1', 'What does a virtual function enable in C++?', ['Faster compilation', 'Runtime polymorphism — the derived version is called through a base pointer', 'Multiple inheritance only', 'Static binding'], 1),
      q('cpp-h2', 'What is the difference between "++i" and "i++"?', ['No difference at all', '++i increments then returns the new value; i++ returns the old value then increments', '++i is slower', 'i++ cannot be used in loops'], 1),
      q('cpp-h3', 'What does std::vector<int> v; v.push_back(5); do?', ['Creates a fixed array of 5 ints', 'Appends 5 to a resizable array', 'Sets the 5th element to 0', 'Deletes the vector'], 1),
      q('cpp-h4', 'What is RAII in C++?', ['A design pattern where resources are tied to object lifetime', 'A sorting algorithm', 'A type of pointer', 'A compiler flag'], 0),
      q('cpp-h5', 'What does "const int x = 5;" mean?', ['x can be changed later', 'x cannot be changed after initialisation', 'x is a pointer', 'x is a function'], 1),
      q('cpp-h6', 'Which of these is a reference in C++?', ['int* p', 'int& r = x;', 'int x;', 'int[] a'], 1),
      q('cpp-h7', 'What happens if a derived class does not define a virtual destructor and is deleted through a base pointer?', ['Nothing special', 'Undefined behaviour — the derived destructor may not run', 'A compile error', 'The base destructor runs twice'], 1),
      q('cpp-h8', 'What does the "template" keyword allow in C++?', ['Writing functions/classes that work with any type', 'Including headers', 'Creating threads', 'Overloading operators only'], 0),
      q('cpp-h9', 'What is the output of std::cout << (5 > 3 ? "yes" : "no"); ?', ['yes', 'no', '5', '3'], 0),
      q('cpp-h10', 'Which smart pointer gives exclusive ownership in C++?', ['std::shared_ptr', 'std::weak_ptr', 'std::unique_ptr', 'std::auto_ptr (modern)'], 2),
    ],
  },
  java: {
    Basic: [
      q('java-b1', 'What is the entry point of a Java program?', ['public static void main(String[] args)', 'public void start()', 'static void main()', 'int main()'], 0),
      q('java-b2', 'Which keyword creates an object in Java?', ['make', 'create', 'new', 'alloc'], 2),
      q('java-b3', 'What is the file extension of a compiled Java class file?', ['.java', '.class', '.jar only', '.exe'], 1),
      q('java-b4', 'Which of these is a primitive type in Java?', ['String', 'int', 'ArrayList', 'Object'], 1),
      q('java-b5', 'What does System.out.println("Hi"); do?', ['Reads input', 'Prints "Hi" followed by a newline', 'Prints without a newline', 'Saves "Hi" to a file'], 1),
      q('java-b6', 'Which keyword is used to inherit from a class in Java?', ['implements', 'extends', 'inherits', 'super'], 1),
      q('java-b7', 'What is the default value of an int field in Java?', ['null', '1', '0', 'undefined'], 2),
      q('java-b8', 'Which loop repeats while a condition is true in Java?', ['for-each only', 'while', 'switch', 'do-once'], 1),
      q('java-b9', 'How do you write a single-line comment in Java?', ['# comment', '// comment', '-- comment', '<!-- comment -->'], 1),
      q('java-b10', 'Which of these is a valid Java String?', ['"hello"', "'hello'", '`hello`', '(hello)'], 0),
    ],
    Hard: [
      q('java-h1', 'What is the difference between == and .equals() for Strings in Java?', ['No difference', '== compares references; .equals() compares contents', '== compares contents; .equals() compares references', '.equals() only works for numbers'], 1),
      q('java-h2', 'What does the "final" keyword do when applied to a variable?', ['It makes the variable static', 'It prevents the variable from being reassigned', 'It makes the variable public', 'It deletes the variable'], 1),
      q('java-h3', 'Which collection allows duplicate elements and keeps insertion order?', ['HashSet', 'ArrayList', 'TreeSet', 'HashMap'], 1),
      q('java-h4', 'What is an interface in Java?', ['A class with only private methods', 'A contract of method signatures a class must implement', 'A GUI window', 'A database connection'], 1),
      q('java-h5', 'What happens when an exception is thrown and not caught in Java?', ['The program continues normally', 'The program terminates with an error trace', 'The exception is ignored', 'The JVM restarts'], 1),
      q('java-h6', 'What does "static" mean for a method in Java?', ['It belongs to the class, not to an instance', 'It cannot be called', 'It runs only once', 'It is abstract'], 0),
      q('java-h7', 'Which of these is TRUE about Java garbage collection?', ['The programmer must free memory manually', 'The JVM automatically reclaims unreachable objects', 'Objects are never freed', 'free() must be called'], 1),
      q('java-h8', 'What is the output of: String s = "abc"; System.out.println(s.length()); ?', ['2', '3', '4', '0'], 1),
      q('java-h9', 'Which keyword prevents a class from being extended?', ['static', 'final', 'private', 'sealed-only'], 1),
      q('java-h10', 'What does a lambda expression in Java represent?', ['A loop', 'An anonymous function / implementation of a functional interface', 'A thread', 'A class file'], 1),
    ],
  },
  javascript: {
    Basic: [
      q('js-b1', 'Which keyword declares a block-scoped variable in JavaScript?', ['var only', 'let', 'dim', 'int'], 1),
      q('js-b2', 'What does console.log(1 + "2") output?', ['3', '"12"', '12', 'NaN'], 1),
      q('js-b3', 'How do you write a function in JavaScript?', ['function greet() {}', 'def greet():', 'func greet() {}', 'fn greet() {}'], 0),
      q('js-b4', 'What is the type of [] in JavaScript?', ['array (object)', 'list', 'string', 'undefined'], 0),
      q('js-b5', 'Which of these is a valid JavaScript comment?', ['# comment', '// comment', '-- comment', '/* only */ is invalid'], 1),
      q('js-b6', 'What does document.getElementById("x") do in a browser?', ['Creates an element', 'Returns the element with id "x"', 'Deletes the element', 'Styles the element'], 1),
      q('js-b7', 'What does the === operator check in JavaScript?', ['Value only', 'Type only', 'Value AND type, with no conversion', 'Reference only'], 2),
      q('js-b8', 'Which method adds an item to the end of an array?', ['push()', 'pop()', 'shift()', 'slice()'], 0),
      q('js-b9', 'What does typeof "hello" return?', ['"text"', '"string"', '"str"', '"char"'], 1),
      q('js-b10', 'What does an if statement do?', ['Loops forever', 'Runs code only when its condition is true', 'Defines a function', 'Declares a variable'], 1),
    ],
    Hard: [
      q('js-h1', 'What is the output of console.log(typeof null); ?', ['"null"', '"object"', '"undefined"', '"none"'], 1),
      q('js-h2', 'What does a Promise represent in JavaScript?', ['A loop', 'A value that may be available now, later, or never', 'A class definition', 'A DOM node'], 1),
      q('js-h3', 'What is the difference between let and var?', ['No difference', 'let is block-scoped; var is function-scoped (and hoisted)', 'let is global only', 'var cannot be reassigned'], 1),
      q('js-h4', 'What does [1, 2, 3].map(x => x * 2) return?', ['[2, 4, 6]', '[1, 2, 3, 2, 4, 6]', '6', '[1, 4, 9]'], 0),
      q('js-h5', 'What is a closure in JavaScript?', ['A function that remembers variables from its outer scope', 'A way to close a browser tab', 'A type of loop', 'An error handler'], 0),
      q('js-h6', 'What does async/await do?', ['Makes code run faster', 'Lets asynchronous code be written in a synchronous style', 'Blocks the browser', 'Creates threads'], 1),
      q('js-h7', 'What is the result of 0.1 + 0.2 === 0.3 in JavaScript?', ['true', 'false, because of floating-point rounding', 'NaN', 'TypeError'], 1),
      q('js-h8', 'What does Array.prototype.filter() return?', ['A single value', 'A new array with only the elements that pass the test', 'The first matching element', 'Nothing — it changes the array in place'], 1),
      q('js-h9', 'What is event bubbling in the DOM?', ['Events fire from the target up through its ancestors', 'Events fire from the top down only', 'Events are cancelled automatically', 'Events only work on buttons'], 0),
      q('js-h10', 'What does "use strict" do in JavaScript?', ['Enables strict mode: catches common mistakes and forbids unsafe actions', 'Makes the code run in a worker', 'Disables all errors', 'Minifies the code'], 0),
    ],
  },
  dsa: {
    Basic: [
      q('dsa-b1', 'What is the time complexity of accessing an element by index in an array?', ['O(n)', 'O(1)', 'O(log n)', 'O(n^2)'], 1),
      q('dsa-b2', 'Which data structure follows Last-In, First-Out (LIFO)?', ['Queue', 'Stack', 'Array', 'Linked list'], 1),
      q('dsa-b3', 'Which data structure follows First-In, First-Out (FIFO)?', ['Stack', 'Queue', 'Tree', 'Graph'], 1),
      q('dsa-b4', 'What is Big-O notation used for?', ['Measuring memory in bytes', 'Describing how an algorithm scales with input size', 'Counting lines of code', 'Measuring CPU speed'], 1),
      q('dsa-b5', 'In a binary tree, how many children can a node have at most?', ['1', '2', '3', 'Unlimited'], 1),
      q('dsa-b6', 'Which search works only on sorted data?', ['Linear search', 'Binary search', 'Both work only on sorted data', 'Neither needs sorted data'], 1),
      q('dsa-b7', 'What is the time complexity of binary search?', ['O(n)', 'O(1)', 'O(log n)', 'O(n log n)'], 2),
      q('dsa-b8', 'Which of these is a linear data structure?', ['Tree', 'Graph', 'Linked list', 'Heap'], 2),
      q('dsa-b9', 'What does a hash table use to find where a key belongs?', ['A sorting algorithm', 'A hash function', 'Binary search', 'A stack'], 1),
      q('dsa-b10', 'How many comparisons does linear search need in the worst case for n items?', ['1', 'log n', 'n', 'n^2'], 2),
    ],
    Hard: [
      q('dsa-h1', 'What is the worst-case time complexity of quicksort?', ['O(n log n)', 'O(n)', 'O(n^2)', 'O(log n)'], 2),
      q('dsa-h2', 'Which sorting algorithm is stable AND has O(n log n) worst-case time?', ['Quicksort', 'Heapsort', 'Merge sort', 'Selection sort'], 2),
      q('dsa-h3', 'In a binary search tree, where is the smallest value?', ['At the root', 'At the leftmost node', 'At the rightmost node', 'At a leaf, always'], 1),
      q('dsa-h4', 'What is the space complexity of an in-place sorting algorithm?', ['O(n)', 'O(1) extra space', 'O(n log n)', 'O(n^2)'], 1),
      q('dsa-h5', 'Which traversal of a binary search tree visits keys in sorted order?', ['Pre-order', 'Post-order', 'In-order', 'Level-order'], 2),
      q('dsa-h6', 'What is the main advantage of a linked list over an array?', ['Faster random access', 'Insertions/deletions at a known position are O(1) once the node is found', 'Less memory per element', 'Cache-friendly layout'], 1),
      q('dsa-h7', 'What does dynamic programming rely on?', ['Random choices', 'Overlapping subproblems and optimal substructure', 'Greedy choices only', 'Sorting the input first'], 1),
      q('dsa-h8', 'In a graph, what is the time complexity of BFS using an adjacency list?', ['O(V)', 'O(E)', 'O(V + E)', 'O(V * E)'], 2),
      q('dsa-h9', 'What is the height of a balanced binary tree with n nodes?', ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'], 1),
      q('dsa-h10', 'Which of these problems is solved with two pointers?', ['Finding the shortest path in a graph', 'Checking if a sorted array has a pair summing to a target', 'Sorting an array', 'Building a hash table'], 1),
    ],
  },
  sql: {
    Basic: [
      q('sql-b1', 'Which SQL statement retrieves data from a table?', ['GET', 'SELECT', 'FETCH', 'READ'], 1),
      q('sql-b2', 'Which clause filters rows in a SELECT query?', ['ORDER BY', 'GROUP BY', 'WHERE', 'HAVING only'], 2),
      q('sql-b3', 'Which statement adds a new row to a table?', ['ADD ROW', 'INSERT INTO', 'APPEND', 'CREATE ROW'], 1),
      q('sql-b4', 'Which keyword sorts query results?', ['SORT', 'ORDER BY', 'GROUP BY', 'ARRANGE'], 1),
      q('sql-b5', 'What does the PRIMARY KEY of a table guarantee?', ['The column can be NULL', 'Each row is uniquely identified and never NULL', 'The column is indexed alphabetically', 'The table has only one column'], 1),
      q('sql-b6', 'Which statement changes existing rows?', ['UPDATE', 'ALTER', 'MODIFY', 'CHANGE'], 0),
      q('sql-b7', 'What does COUNT(*) return?', ['The sum of all values', 'The number of rows', 'The largest value', 'The first row'], 1),
      q('sql-b8', 'Which statement removes a row from a table?', ['DELETE FROM', 'REMOVE', 'DROP ROW', 'TRUNCATE ROW'], 0),
      q('sql-b9', 'What does LIKE "%a%" match?', ['Values starting with a', 'Values containing a anywhere', 'Values ending with a', 'Only the exact value "a"'], 1),
      q('sql-b10', 'Which of these is a valid SQL data type for whole numbers?', ['TEXT', 'INT', 'VARCHAR', 'DATE'], 1),
    ],
    Hard: [
      q('sql-h1', 'What does an INNER JOIN return?', ['All rows from both tables', 'Only rows with matching values in both tables', 'All rows from the left table', 'Rows with no match'], 1),
      q('sql-h2', 'What is the difference between WHERE and HAVING?', ['No difference', 'WHERE filters rows before grouping; HAVING filters groups after GROUP BY', 'WHERE filters groups; HAVING filters rows', 'HAVING can only be used with ORDER BY'], 1),
      q('sql-h3', 'What does a LEFT JOIN return?', ['Only matching rows', 'All rows from the left table, plus matches from the right (NULLs where there is no match)', 'All rows from the right table only', 'The intersection of both tables'], 1),
      q('sql-h4', 'Which of these prevents two rows having the same email?', ['A CHECK constraint', 'A UNIQUE constraint on the email column', 'An INDEX on email', 'A FOREIGN KEY'], 1),
      q('sql-h5', 'What is a foreign key?', ['A key that is always NULL', 'A column that references the primary key of another table', 'A password for the database', 'A column with no values'], 1),
      q('sql-h6', 'What does GROUP BY do?', ['Sorts rows alphabetically', 'Groups rows sharing a value so aggregate functions can run per group', 'Deletes duplicate rows', 'Joins two tables'], 1),
      q('sql-h7', 'Which normal form removes partial dependencies on a composite key?', ['1NF', '2NF', '3NF', 'BCNF'], 1),
      q('sql-h8', 'What does the SQL statement SELECT DISTINCT do?', ['Selects only the first row', 'Removes duplicate values from the result', 'Selects rows in random order', 'Selects distinct tables'], 1),
      q('sql-h9', 'In a transaction, what does ROLLBACK do?', ['Saves all changes permanently', 'Undoes all changes since the last COMMIT', 'Deletes the table', 'Locks the database'], 1),
      q('sql-h10', 'What is the result of NULL = NULL in SQL?', ['TRUE', 'FALSE', 'NULL (unknown) — use IS NULL instead', '0'], 2),
    ],
  },
  web: {
    Basic: [
      q('web-b1', 'What does HTML stand for?', ['HyperText Markup Language', 'HighText Machine Language', 'Hyperlink Text Mode Language', 'Home Tool Markup Language'], 0),
      q('web-b2', 'Which HTML tag creates the largest heading?', ['<h6>', '<h1>', '<head>', '<header>'], 1),
      q('web-b3', 'Which CSS property changes the text colour?', ['font-color', 'text-color', 'color', 'foreground'], 2),
      q('web-b4', 'Which HTML tag is used for a link?', ['<link>', '<a>', '<href>', '<url>'], 1),
      q('web-b5', 'What does CSS stand for?', ['Computer Styled Sections', 'Cascading Style Sheets', 'Creative Style System', 'Colourful Style Sheets'], 1),
      q('web-b6', 'Which attribute gives an image its source file in HTML?', ['href', 'src', 'alt', 'link'], 1),
      q('web-b7', 'Which of these is a valid CSS selector for the class "card"?', ['#card', '.card', 'card{} only', '*card'], 1),
      q('web-b8', 'What does the <title> tag in HTML do?', ['Shows a heading on the page', 'Sets the text shown in the browser tab', 'Creates a table', 'Adds a tooltip'], 1),
      q('web-b9', 'Which HTML element holds the visible content of a page?', ['<head>', '<body>', '<meta>', '<html> only'], 1),
      q('web-b10', 'What does the CSS property "display: flex" do?', ['Hides the element', 'Lays out children in a flexible row or column', 'Makes text bold', 'Adds a border'], 1),
    ],
    Hard: [
      q('web-h1', 'What is the difference between localStorage and sessionStorage?', ['No difference', 'localStorage persists after the tab closes; sessionStorage is cleared when the tab closes', 'sessionStorage persists forever', 'localStorage is cleared on reload'], 1),
      q('web-h2', 'What does the CSS box model include, from inside out?', ['Content, padding, border, margin', 'Margin, border, padding, content', 'Content, margin, border, padding', 'Padding, content, margin, border'], 0),
      q('web-h3', 'What is the purpose of the "viewport" meta tag?', ['It loads images faster', 'It tells mobile browsers how to scale the page', 'It adds a scrollbar', 'It enables JavaScript'], 1),
      q('web-h4', 'Which HTTP status code means "Not Found"?', ['200', '301', '404', '500'], 2),
      q('web-h5', 'What is the difference between GET and POST?', ['GET sends data in the body; POST in the URL', 'GET requests data (parameters in the URL); POST sends data in the request body', 'POST is only for images', 'GET is encrypted, POST is not'], 1),
      q('web-h6', 'What does "responsive design" mean?', ['The site replies to emails', 'The layout adapts to different screen sizes', 'The site loads in under 1 second', 'The site uses animations'], 1),
      q('web-h7', 'In CSS, what does "position: absolute" position an element relative to?', ['The browser window always', 'Its nearest positioned ancestor (or the page if none)', 'Its parent, always', 'The viewport, always'], 1),
      q('web-h8', 'What is CORS?', ['A CSS framework', 'A browser security rule controlling which origins a page may fetch data from', 'A JavaScript library', 'A type of cookie'], 1),
      q('web-h9', 'What does the "defer" attribute on a <script> do?', ['Runs the script before HTML parsing', 'Runs the script after HTML parsing, in order', 'Prevents the script from running', 'Loads the script twice'], 1),
      q('web-h10', 'Which of these makes a website a PWA (Progressive Web App)?', ['A manifest file and a service worker, served over HTTPS', 'A large logo', 'A .app domain', 'A mobile app in the Play Store'], 0),
    ],
  },
};

function getBank(path, tier) {
  const byPath = EXAM_BANK[path];
  if (!byPath) return null;
  return byPath[tier] || null;
}

module.exports = { EXAM_BANK, PASS_MARKS, PATHS, TIERS, getBank };
