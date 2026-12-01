/* ACM_DATA_MOCK — v2: 8 paths x 5 levels x 5 MCQs = 200 questions.
   Each test: 5 questions, 10 minutes. Levels unlock in order:
   pass Easy to unlock Intermediate, and so on (see js/mock.js).
   Conceptual questions — every answer was checked against the
   language rules by hand. Trainer questions (code output) live in
   data/trainer-data.js and are verified by running the code. */
var ACM_DATA_MOCK = [
  {
    id: "python",
    lang: "Python",
    level: "easy",
    title: "Python Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "Which keyword defines a function in Python?", options: ["func", "def", "function", "define"], answer: 1, explain: "Functions are defined with def, for example: def greet(): ..." },
      { q: "What does print(2 ** 3) output?", options: ["6", "8", "9", "5"], answer: 1, explain: "** is exponentiation: 2 ** 3 is 8." },
      { q: "Which of these creates a list?", options: ["(1, 2, 3)", "[1, 2, 3]", "{1, 2, 3}", "<1, 2, 3>"], answer: 1, explain: "Square brackets create a list. Parentheses make a tuple, curly braces a set or dict." },
      { q: "How do you write a comment in Python?", options: ["// comment", "# comment", "/* comment */", "-- comment"], answer: 1, explain: "Python comments start with #." },
      { q: "What does len('hello') return?", options: ["4", "5", "6", "0"], answer: 1, explain: "len counts characters: 'hello' has 5 letters." },
    ]
  },
  {
    id: "python",
    lang: "Python",
    level: "intermediate",
    title: "Python Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What is the output of print([1, 2, 3][1:])?", options: ["[1]", "[2, 3]", "[1, 2]", "[3]"], answer: 1, explain: "Slicing [1:] takes every item from index 1 onwards: [2, 3]." },
      { q: "Which method adds an item to the end of a list?", options: ["add()", "append()", "push()", "insert()"], answer: 1, explain: "append() adds to the end. add() is for sets, push() is JavaScript." },
      { q: "What does {'a': 1}.get('b', 0) return?", options: ["An error", "None", "0", "'b'"], answer: 2, explain: ".get with a default returns 0 instead of raising an error for a missing key." },
      { q: "Which of these is mutable in Python?", options: ["tuple", "string", "list", "int"], answer: 2, explain: "Lists can change after creation. Tuples, strings and ints are immutable." },
      { q: "What does range(2, 8, 2) produce?", options: ["2, 4, 6", "2, 3, 4, 5, 6, 7", "2, 4, 6, 8", "0, 2, 4, 6"], answer: 0, explain: "range starts at 2, steps by 2, and stops before 8: 2, 4, 6." },
    ]
  },
  {
    id: "python",
    lang: "Python",
    level: "hard",
    title: "Python Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "What does print([x for x in range(5) if x % 2 == 0]) output?", options: ["[0, 2, 4]", "[1, 3]", "[0, 1, 2, 3, 4]", "[2, 4]"], answer: 0, explain: "The comprehension keeps the even numbers below 5: 0, 2, 4." },
      { q: "What is the output of print(2 ** 3 ** 2)?", options: ["64", "512", "36", "12"], answer: 1, explain: "** is right-associative: 3 ** 2 is 9, then 2 ** 9 is 512." },
      { q: "Why does def f(x, items=[]) share the list between calls?", options: ["The list is created once when the function is defined", "Python copies the list each call", "The list is global", "It does not share"], answer: 0, explain: "Default argument values are evaluated once at definition time, so the same list object is reused." },
      { q: "What does print('a' * 3 + 'b') output?", options: ["'aaab'", "'a3b'", "'abab'", "An error"], answer: 0, explain: "'a' * 3 is 'aaa', then + 'b' gives 'aaab'." },
      { q: "Which of these is true about a Python dictionary?", options: ["Keys must be unique", "Keys are numbered from 0", "Keys cannot be strings", "Dictionaries are ordered by value"], answer: 0, explain: "Dictionary keys must be unique; a duplicate key overwrites the old value." },
    ]
  },
  {
    id: "python",
    lang: "Python",
    level: "pro",
    title: "Python Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "What does print(0.1 + 0.2 == 0.3) output?", options: ["True", "False", "0.3", "An error"], answer: 1, explain: "0.1 + 0.2 is 0.30000000000000004 in binary floating point, not exactly 0.3." },
      { q: "What does print([] == False) output?", options: ["True", "False", "None", "An error"], answer: 1, explain: "[] == False is False: == does not convert a list to a boolean. (bool([]) is False, but [] == False compares the objects.)" },
      { q: "What is the value of x after: a = b = []; a.append(1)?", options: ["a is [1] and b is []", "a is [1] and b is [1]", "a is [] and b is [1]", "An error"], answer: 1, explain: "a and b name the same list object, so appending through a shows up in b." },
      { q: "What does sorted(['10', '9', '2']) return?", options: ["['10', '2', '9']", "['2', '9', '10']", "['10', '9', '2']", "['9', '2', '10']"], answer: 0, explain: "Strings sort alphabetically, character by character: '10' < '2' < '9'." },
      { q: "What does print(5 // 2, -5 // 2) output?", options: ["2 -2", "2 -3", "2.5 -2.5", "3 -3"], answer: 1, explain: "Floor division rounds down: 5 // 2 is 2, and -5 // 2 is -3." },
    ]
  },
  {
    id: "python",
    lang: "Python",
    level: "extraordinary",
    title: "Python Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "What does print(-2 ** 2) output in Python?", options: ["4", "-4", "2", "An error"], answer: 1, explain: "** binds tighter than unary minus, so it is -(2 ** 2) = -4." },
      { q: "What does print(10 % -3, -10 % 3) output?", options: ["1 -1", "-2 2", "1 2", "-2 -1"], answer: 1, explain: "Python's % takes the sign of the divisor: 10 % -3 is -2 and -10 % 3 is 2." },
      { q: "What does print(bool('False')) output?", options: ["False", "True", "An error", "None"], answer: 1, explain: "Any non-empty string is truthy — even the string 'False'." },
      { q: "After x = 1, 2, 3 — what is type(x)?", options: ["list", "tuple", "int", "set"], answer: 1, explain: "Comma-separated values without brackets form a tuple: (1, 2, 3)." },
      { q: "What does print(1 == True, 2 == True) output?", options: ["True True", "True False", "False False", "False True"], answer: 1, explain: "True is 1, so 1 == True is True, but 2 == True is False." },
    ]
  },
  {
    id: "c",
    lang: "C",
    level: "easy",
    title: "C Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "Which header file is needed for printf()?", options: ["conio.h", "stdio.h", "stdlib.h", "math.h"], answer: 1, explain: "printf() is declared in stdio.h." },
      { q: "How do you declare an integer variable in C?", options: ["int x;", "integer x;", "var x;", "x int;"], answer: 0, explain: "int x; declares an integer variable." },
      { q: "Which format specifier prints an integer?", options: ["%c", "%f", "%d", "%s"], answer: 2, explain: "%d prints a decimal integer. %c is a character, %f a float, %s a string." },
      { q: "What is the value of 7 % 3 in C?", options: ["2", "1", "3", "0"], answer: 1, explain: "% gives the remainder: 7 divided by 3 leaves 1." },
      { q: "How is a single-line comment written in C?", options: ["# comment", "// comment", "-- comment", "/* comment"], answer: 1, explain: "C supports // for single-line comments (since C99)." },
    ]
  },
  {
    id: "c",
    lang: "C",
    level: "intermediate",
    title: "C Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What does int a = 5; printf(\"%d\", a++); print?", options: ["6", "5", "4", "Error"], answer: 1, explain: "a++ is post-increment: it returns the old value 5 first, then a becomes 6." },
      { q: "Which loop checks its condition before the first run?", options: ["do-while", "for", "while", "Both for and while"], answer: 3, explain: "Both for and while check before running the body. do-while runs the body at least once." },
      { q: "What does & do in scanf(\"%d\", &x)?", options: ["It gives the value of x", "It gives the address of x", "It multiplies x by 2", "It is a logical AND"], answer: 1, explain: "&x is the address-of operator. scanf needs the address to store the input there." },
      { q: "Which is the correct array declaration?", options: ["int arr[5];", "int arr(5);", "arr int[5];", "int arr = 5;"], answer: 0, explain: "Arrays are declared with square brackets: int arr[5];" },
      { q: "What is the size of int on most modern 64-bit systems?", options: ["2 bytes", "4 bytes", "8 bytes", "1 byte"], answer: 1, explain: "On most modern systems int is 4 bytes (32 bits). char is 1 byte." },
    ]
  },
  {
    id: "c",
    lang: "C",
    level: "hard",
    title: "C Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "What is the output of: int a = 5; int *p = &a; *p = 9; printf(\"%d\", a);", options: ["5", "9", "The address of a", "An error"], answer: 1, explain: "p points to a, so writing through *p changes a to 9." },
      { q: "What does int arr[3] = {10, 20, 30}; int *p = arr; printf(\"%d\", *(p + 2)); print?", options: ["10", "20", "30", "An error"], answer: 2, explain: "p + 2 points to the third element, 30." },
      { q: "What is 5 << 2 in C?", options: ["10", "20", "7", "3"], answer: 1, explain: "Left shift by 2 multiplies by 4: 5 * 4 is 20." },
      { q: "What is 5 & 3 in C?", options: ["1", "7", "8", "2"], answer: 0, explain: "5 is binary 101 and 3 is 011, so 5 & 3 is 001, which is 1." },
      { q: "What does printf(\"%d\", -7 % 3); print in C?", options: ["-1", "1", "2", "-2"], answer: 0, explain: "In C the remainder takes the sign of the dividend: -7 % 3 is -1." },
    ]
  },
  {
    id: "c",
    lang: "C",
    level: "pro",
    title: "C Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "What is the classic bug in: if (x = 5) { ... } ?", options: ["Nothing, it is correct", "It assigns 5 to x instead of comparing", "It prints 5", "It declares x twice"], answer: 1, explain: "A single = assigns; the condition then tests 5 (true). Use == to compare." },
      { q: "What does unsigned int x = 0; x--; printf(\"%u\", x); print?", options: ["4294967295", "-1", "0", "An error"], answer: 0, explain: "Unsigned 0 minus 1 wraps around to the largest 32-bit unsigned value." },
      { q: "What is the value of ~5 in C?", options: ["-6", "6", "-5", "5"], answer: 0, explain: "~ flips every bit: ~5 is -6 in two's complement." },
      { q: "What does int arr[5] = {1, 2, 3}; printf(\"%d\", arr[4]); print?", options: ["0", "3", "An error", "Garbage"], answer: 0, explain: "Elements of a partially initialised array are zero-filled, so arr[4] is 0." },
      { q: "In switch (n) with case 1: printf(\"one\"); case 2: ... and n = 1, what happens?", options: ["Only \"one\" prints", "\"one\" then falls through to case 2", "Nothing prints", "An error"], answer: 1, explain: "Without break, execution falls through from the matching case into the next one." },
    ]
  },
  {
    id: "c",
    lang: "C",
    level: "extraordinary",
    title: "C Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "Why is printf(\"%d\", a++ + ++a); dangerous in C?", options: ["It is undefined behaviour — a is modified twice without a sequence point", "It always prints 12", "It is a compile error", "It prints 11"], answer: 0, explain: "Modifying a variable twice between sequence points is undefined behaviour; any result is allowed." },
      { q: "What does sizeof(char) + sizeof(int) give on most systems?", options: ["5", "8", "2", "4"], answer: 0, explain: "char is 1 byte and int is 4 bytes: 1 + 4 is 5." },
      { q: "What is 5 ^ 9 in C?", options: ["14", "12", "4", "1"], answer: 1, explain: "5 is 0101 and 9 is 1001, so 5 ^ 9 is 1100, which is 12." },
      { q: "What does int a = 3; int b = a++ * 2; printf(\"%d %d\", a, b); print?", options: ["4 6", "3 6", "4 8", "3 8"], answer: 0, explain: "a++ uses 3 in the multiplication (b = 6) and then a becomes 4." },
      { q: "What is the value of 5 == 5 == 1 in C?", options: ["0", "1", "5", "An error"], answer: 1, explain: "== runs left to right: 5 == 5 is 1, then 1 == 1 is 1." },
    ]
  },
  {
    id: "cpp",
    lang: "C++",
    level: "easy",
    title: "C++ Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "What does cout << \"Hello\"; do in C++?", options: ["Reads input", "Prints Hello to the screen", "Creates a file", "Declares a variable"], answer: 1, explain: "cout is C++'s standard output stream; << sends text to it." },
      { q: "Which header is needed for std::string?", options: ["<stdio.h>", "<string>", "<vector>", "<iostream>"], answer: 1, explain: "std::string is declared in <string>." },
      { q: "How do you declare an integer in C++?", options: ["int x;", "integer x;", "var x;", "x int;"], answer: 0, explain: "int x; declares an integer, as in C." },
      { q: "What does std::string s = \"hi\"; s.length() return?", options: ["2", "3", "1", "0"], answer: 0, explain: "\"hi\" has 2 characters." },
      { q: "Which operator joins two C++ strings?", options: ["+", "*", "&", "."], answer: 0, explain: "The + operator concatenates std::string values." },
    ]
  },
  {
    id: "cpp",
    lang: "C++",
    level: "intermediate",
    title: "C++ Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What does vector<int> v = {1, 2, 3}; v.push_back(4); v.size() return?", options: ["3", "4", "5", "10"], answer: 1, explain: "push_back adds one element, so the size grows from 3 to 4." },
      { q: "What does string s = \"hello\"; s.substr(1, 3) return?", options: ["\"hel\"", "\"ell\"", "\"llo\"", "\"ello\""], answer: 1, explain: "substr(1, 3) takes 3 characters starting at index 1: \"ell\"." },
      { q: "What is a reference (int &r = a;) in C++?", options: ["A copy of a", "An alias — another name for the same variable", "A pointer to a pointer", "A new variable with the same value"], answer: 1, explain: "A reference is an alias: assigning through r changes a itself." },
      { q: "What does vector<int> v = {3, 1, 2}; sort(v.begin(), v.end()); give?", options: ["{1, 2, 3}", "{3, 2, 1}", "{3, 1, 2}", "{2, 1, 3}"], answer: 0, explain: "std::sort orders the elements ascending: 1, 2, 3." },
      { q: "Which loop visits every element of a vector without an index?", options: ["for (int x : v)", "for (int i = 0; i < v.size(); i++)", "while (v)", "for (int x in v)"], answer: 0, explain: "The range-based for loop for (int x : v) visits each element in order." },
    ]
  },
  {
    id: "cpp",
    lang: "C++",
    level: "hard",
    title: "C++ Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "What does auto sq = [](int n) { return n * n; }; sq(6) return?", options: ["12", "36", "6", "An error"], answer: 1, explain: "The lambda returns n * n, so sq(6) is 36." },
      { q: "What is the difference between a C++ reference and a pointer?", options: ["A reference can be null, a pointer cannot", "A reference cannot be reseated after it is bound; a pointer can point elsewhere", "A pointer is an alias, a reference is an address", "There is no difference"], answer: 1, explain: "A reference is bound once and forever; a pointer can be reassigned to another address." },
      { q: "What does int a = 5; int *p = &a; *p = 9; cout << a; print?", options: ["5", "9", "The address of a", "An error"], answer: 1, explain: "p points to a, so writing through *p changes a to 9." },
      { q: "What does vector<int> v = {1, 2, 3}; v.pop_back(); v.back() return?", options: ["3", "2", "1", "An error"], answer: 1, explain: "pop_back removes 3, so the last element is now 2." },
      { q: "What does string s = \"abc\"; s[0] = 'A'; cout << s; print?", options: ["\"Abc\"", "\"abc\"", "\"ABC\"", "An error"], answer: 0, explain: "std::string is mutable, so s[0] can be changed to 'A'." },
    ]
  },
  {
    id: "cpp",
    lang: "C++",
    level: "pro",
    title: "C++ Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "What does cout << (5 == 5 == 1); print in C++?", options: ["0", "1", "5", "An error"], answer: 1, explain: "== runs left to right: 5 == 5 is true (1), then 1 == 1 is true (1)." },
      { q: "What is the value of ~5 in C++?", options: ["-6", "6", "-5", "5"], answer: 0, explain: "~ flips every bit: ~5 is -6 in two's complement." },
      { q: "What does unsigned int x = 0; x--; cout << x; print?", options: ["4294967295", "-1", "0", "An error"], answer: 0, explain: "Unsigned 0 minus 1 wraps around to the largest 32-bit unsigned value." },
      { q: "What does string s = \"Java\"; cout << (s == \"Java\"); print?", options: ["1", "0", "An error", "\"Java\""], answer: 0, explain: "std::string == compares values, so equal strings give true (printed as 1)." },
      { q: "In a switch with case 1: cout << \"one\"; case 2: ... and n = 1, what happens?", options: ["Only \"one\" prints", "It falls through to case 2", "Nothing prints", "An error"], answer: 1, explain: "Without break, execution falls through from the matching case into the next one." },
    ]
  },
  {
    id: "cpp",
    lang: "C++",
    level: "extraordinary",
    title: "C++ Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "What does int a = 3; int b = a++ * 2; cout << a << \" \" << b; print?", options: ["4 6", "3 6", "4 8", "3 8"], answer: 0, explain: "a++ uses 3 in the multiplication (b = 6) and then a becomes 4." },
      { q: "What is 5 ^ 9 in C++?", options: ["14", "12", "4", "1"], answer: 1, explain: "5 is 0101 and 9 is 1001, so 5 ^ 9 is 1100, which is 12." },
      { q: "What does int arr[] = {5, 10, 15, 20}; cout << sizeof(arr) / sizeof(arr[0]); print?", options: ["4", "16", "5", "20"], answer: 0, explain: "The array has 4 elements: 16 bytes / 4 bytes per int." },
      { q: "What does cout << sizeof(char) + sizeof(int); print on most systems?", options: ["5", "8", "2", "4"], answer: 0, explain: "char is 1 byte and int is 4 bytes: 1 + 4 is 5." },
      { q: "Which C++ feature lets a function work with many types without rewriting it?", options: ["Inheritance", "Templates", "Namespaces", "Macros"], answer: 1, explain: "Templates (e.g. template <typename T>) generate type-specific code from one definition." },
    ]
  },
  {
    id: "java",
    lang: "Java",
    level: "easy",
    title: "Java Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "Which keyword defines a class in Java?", options: ["class", "struct", "object", "define"], answer: 0, explain: "Classes are defined with the class keyword." },
      { q: "What is the entry point of a Java program?", options: ["main()", "start()", "run()", "init()"], answer: 0, explain: "Every Java program starts from public static void main(String[] args)." },
      { q: "Which of these is NOT a primitive type in Java?", options: ["int", "boolean", "String", "char"], answer: 2, explain: "String is a class (a reference type), not a primitive." },
      { q: "What does System.out.println(5 + \"5\") print?", options: ["10", "55", "Error", "5 5"], answer: 1, explain: "When + is used with a string, Java converts the number to text: \"55\"." },
      { q: "Which keyword is used for inheritance in Java?", options: ["implements", "extends", "inherits", "super"], answer: 1, explain: "A class inherits with extends: class Dog extends Animal { }. implements is for interfaces." },
    ]
  },
  {
    id: "java",
    lang: "Java",
    level: "intermediate",
    title: "Java Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What is the default value of a boolean instance variable in Java?", options: ["true", "false", "null", "0"], answer: 1, explain: "Instance variables get defaults: boolean is false, int is 0, objects are null." },
      { q: "Which access modifier makes a member visible only inside its own class?", options: ["public", "protected", "private", "default"], answer: 2, explain: "private members are accessible only within the class that declares them." },
      { q: "What does 'static' mean for a method?", options: ["It cannot be changed", "It belongs to the class, not an object", "It runs automatically", "It is final"], answer: 1, explain: "A static method belongs to the class and can be called without creating an object." },
      { q: "Which correctly creates an array of 3 integers in Java?", options: ["int[] a = new int[3];", "int a[3];", "int a = new int(3);", "array<int> a = new array(3);"], answer: 0, explain: "The correct syntax is int[] a = new int[3]; — Java does not allow int a[3]; like C." },
      { q: "What is the purpose of 'final' on a variable?", options: ["It makes the variable global", "It makes it a constant that cannot be reassigned", "It deletes the variable", "It makes it private"], answer: 1, explain: "A final variable can only be assigned once — it behaves like a constant." },
    ]
  },
  {
    id: "java",
    lang: "Java",
    level: "hard",
    title: "Java Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "What does \"hello\".substring(1, 3) return?", options: ["\"he\"", "\"el\"", "\"ell\"", "\"lo\""], answer: 1, explain: "substring(1, 3) takes characters at index 1 and 2 (end excluded): \"el\"." },
      { q: "What does \"hello\".indexOf(\"l\") return?", options: ["0", "1", "2", "3"], answer: 2, explain: "indexOf finds the first 'l', at index 2." },
      { q: "What does int a = 5; System.out.println(a++ + ++a); print in Java?", options: ["11", "12", "13", "10"], answer: 1, explain: "Java evaluates left to right: a++ gives 5 (a becomes 6), ++a gives 7 (a becomes 7), so 5 + 7 is 12." },
      { q: "What does \"Hello World\".replace(\"o\", \"0\") return?", options: ["\"Hell0 W0rld\"", "\"Hello World\"", "\"Hell0 World\"", "\"Hello W0rld\""], answer: 0, explain: "replace changes every 'o' to '0'." },
      { q: "What does \"  hi  \".trim().length() return?", options: ["2", "4", "6", "5"], answer: 0, explain: "trim removes the surrounding spaces, leaving \"hi\" with length 2." },
    ]
  },
  {
    id: "java",
    lang: "Java",
    level: "pro",
    title: "Java Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "Why is String s = new String(\"Java\"); s == \"Java\" false?", options: ["The strings have different letters", "== compares object identity, and new creates a different object", "Java strings cannot be compared", "It is a compile error"], answer: 1, explain: "== on objects checks identity. Use .equals() to compare string values." },
      { q: "What does int[] arr = new int[5]; System.out.println(arr[3]); print?", options: ["0", "An error", "Garbage", "null"], answer: 0, explain: "A new int array is filled with 0 by default." },
      { q: "What does System.out.println(1 / 0.0); print in Java?", options: ["0", "Infinity", "An error", "NaN"], answer: 1, explain: "Dividing a double by 0.0 gives Infinity (no exception for floating point)." },
      { q: "What does System.out.println(0.1 + 0.2); print in Java?", options: ["0.3", "0.30000000000000004", "0.3000000000000004", "0.31"], answer: 1, explain: "Binary floating point cannot represent 0.1 exactly, so the sum is 0.30000000000000004." },
      { q: "What does System.out.println(\"5\" + 2 + 3); print?", options: ["\"523\"", "\"10\"", "\"55\"", "\"25\""], answer: 0, explain: "+ runs left to right: \"5\" + 2 is \"52\", then \"52\" + 3 is \"523\"." },
    ]
  },
  {
    id: "java",
    lang: "Java",
    level: "extraordinary",
    title: "Java Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "What does System.out.println(Math.max(3, 9) + Math.min(3, 9)); print?", options: ["6", "12", "9", "3"], answer: 1, explain: "Math.max gives 9 and Math.min gives 3, so 9 + 3 is 12." },
      { q: "What is the value of 5 ^ 9 in Java?", options: ["14", "12", "4", "1"], answer: 1, explain: "5 is 0101 and 9 is 1001, so 5 ^ 9 is 1100, which is 12." },
      { q: "What does int a = 3; int b = ++a * 2; System.out.println(a + \" \" + b); print?", options: ["4 8", "3 6", "4 6", "3 8"], answer: 0, explain: "++a makes a 4 first, then 4 * 2 is 8." },
      { q: "Which Java feature lets one method name work with different parameter lists?", options: ["Overriding", "Overloading", "Inheritance", "Encapsulation"], answer: 1, explain: "Overloading means several methods with the same name but different parameters; Java picks by the arguments." },
      { q: "What does \"Java\".length() + \" \" + \"Java\".charAt(0) print?", options: ["\"4 J\"", "\"78\"", "\"4J\"", "\"5 J\""], answer: 0, explain: "length() is 4 and charAt(0) is 'J'; the string \" \" in the middle makes the whole expression concatenate: \"4 J\"." },
    ]
  },
  {
    id: "javascript",
    lang: "JavaScript",
    level: "easy",
    title: "JavaScript Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "Which keyword declares a variable that cannot be reassigned?", options: ["let", "var", "const", "static"], answer: 2, explain: "const creates a binding that cannot be reassigned." },
      { q: "What is the result of typeof [] ?", options: ["'array'", "'object'", "'list'", "'undefined'"], answer: 1, explain: "Arrays are objects in JavaScript, so typeof [] is 'object'." },
      { q: "What does '2' + 2 evaluate to?", options: ["4", "'22'", "NaN", "Error"], answer: 1, explain: "+ with a string converts the number to a string: '2' + 2 is '22'." },
      { q: "Which method adds an item to the end of an array?", options: ["pop()", "shift()", "push()", "slice()"], answer: 2, explain: "push() adds to the end. pop() removes from the end, shift() from the start." },
      { q: "What does document.getElementById('title') do?", options: ["Creates an element", "Deletes the element", "Returns the element whose id is 'title'", "Returns all elements with class 'title'"], answer: 2, explain: "getElementById returns the single element whose id matches, or null." },
    ]
  },
  {
    id: "javascript",
    lang: "JavaScript",
    level: "intermediate",
    title: "JavaScript Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What is the output of console.log(0 == false)?", options: ["true", "false", "undefined", "Error"], answer: 0, explain: "Loose == converts types: 0 equals false. === would give false." },
      { q: "Which of these is a falsy value in JavaScript?", options: ["'0'", "[]", "0", "'false'"], answer: 2, explain: "0 is falsy. The falsy values are false, 0, '', null, undefined and NaN. '0' and [] are truthy." },
      { q: "How do you write a function that returns the sum of a and b?", options: ["function sum(a, b) { return a + b; }", "def sum(a, b): return a + b", "func sum(a, b) { a + b }", "sum(a, b) => a + b;"], answer: 0, explain: "The standard declaration is: function sum(a, b) { return a + b; }" },
      { q: "What does JSON.stringify({a: 1}) return?", options: ["{a: 1}", "'{\"a\":1}'", "undefined", "Error"], answer: 1, explain: "JSON.stringify converts a value to a JSON string: '{\"a\":1}'." },
      { q: "Which event fires when a user clicks an element?", options: ["onhover", "onclick", "onload", "onchange"], answer: 1, explain: "The click event fires on a click; in JavaScript you use addEventListener('click', ...)." },
    ]
  },
  {
    id: "javascript",
    lang: "JavaScript",
    level: "hard",
    title: "JavaScript Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "What does [1, 2, 3, 4].reduce((a, b) => a + b, 0) return?", options: ["10", "6", "24", "4"], answer: 0, explain: "reduce adds all the numbers: 1 + 2 + 3 + 4 is 10." },
      { q: "What does [3, 1, 4].sort() return in JavaScript?", options: ["[1, 3, 4]", "[3, 1, 4]", "[4, 3, 1]", "[1, 4, 3]"], answer: 0, explain: "sort without a compare function sorts numbers as strings: 1, 3, 4." },
      { q: "What does \"hello world\".split(\" \") return?", options: ["[\"hello\", \"world\"]", "\"hello world\"", "[\"h\", \"e\", \"l\", \"l\", \"o\"]", "An error"], answer: 0, explain: "split(\" \") breaks the string at each space." },
      { q: "What does new Set([1, 2, 2, 3]).size return?", options: ["4", "3", "2", "1"], answer: 1, explain: "A Set keeps only unique values: {1, 2, 3} has size 3." },
      { q: "What does [5, 2, 8].sort((a, b) => b - a) return?", options: ["[8, 5, 2]", "[2, 5, 8]", "[5, 2, 8]", "[8, 2, 5]"], answer: 0, explain: "Sorting with b - a puts the largest first: 8, 5, 2." },
    ]
  },
  {
    id: "javascript",
    lang: "JavaScript",
    level: "pro",
    title: "JavaScript Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "What is the value of typeof null in JavaScript?", options: ["'null'", "'object'", "'undefined'", "'number'"], answer: 1, explain: "typeof null is famously 'object' — a historic bug in the language." },
      { q: "What does null == undefined evaluate to?", options: ["true", "false", "An error", "null"], answer: 0, explain: "== treats null and undefined as equal; === does not." },
      { q: "What does [] == false evaluate to?", options: ["true", "false", "An error", "[]"], answer: 0, explain: "[] converts to \"\" then to 0, and false is 0, so loose == is true. (Boolean([]) is true — arrays are always truthy.)" },
      { q: "What does 1 < 2 < 3 evaluate to, and 3 > 2 > 1?", options: ["true, true", "true, false", "false, true", "false, false"], answer: 1, explain: "Comparisons run left to right: 1 < 2 is true, true < 3 is true (1 < 3); 3 > 2 is true, true > 1 is false (1 > 1 is false)." },
      { q: "What does \"5\" - 2 evaluate to, and \"5\" + 2?", options: ["3 and \"52\"", "\"52\" and 3", "7 and \"52\"", "3 and 7"], answer: 0, explain: "- converts to numbers (5 - 2 = 3) while + with a string concatenates (\"52\")." },
    ]
  },
  {
    id: "javascript",
    lang: "JavaScript",
    level: "extraordinary",
    title: "JavaScript Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "What does console.log(5 % -3, -5 % 3) print?", options: ["2 -2", "-2 2", "2 2", "-2 -2"], answer: 0, explain: "In JavaScript % takes the sign of the dividend: 5 % -3 is 2 and -5 % 3 is -2." },
      { q: "What does [1, 2, 3].join(\"\") return?", options: ["\"123\"", "\"1,2,3\"", "\"1 2 3\"", "\"[1,2,3]\""], answer: 0, explain: "join(\"\") concatenates the items with nothing between them: \"123\"." },
      { q: "What does [1, 2, 3, 4].find(n => n > 2) return?", options: ["2", "3", "4", "undefined"], answer: 1, explain: "find returns the first item that passes the test: 3." },
      { q: "What does \"a\" + 1 + 2 evaluate to, and 1 + 2 + \"a\"?", options: ["\"a12\" and \"3a\"", "\"a3\" and \"3a\"", "\"12a\" and \"3a\"", "\"a12\" and \"12a\""], answer: 0, explain: "+ runs left to right: \"a\" + 1 is \"a1\", then + 2 is \"a12\"; 1 + 2 is 3, then 3 + \"a\" is \"3a\"." },
      { q: "What does 3 * \"ab\" + \"c\" evaluate to?", options: ["\"NaNc\"", "\"abababc\"", "NaN", "\"3abc\""], answer: 0, explain: "\"ab\" * 3 is NaN, then NaN + \"c\" concatenates to the string \"NaNc\"." },
    ]
  },
  {
    id: "dsa",
    lang: "DSA",
    level: "easy",
    title: "DSA Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "What is the time complexity of binary search on a sorted array of n elements?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], answer: 1, explain: "Binary search halves the search space each step, so it takes O(log n) comparisons." },
      { q: "Which data structure follows First In, First Out (FIFO)?", options: ["Stack", "Queue", "Tree", "Graph"], answer: 1, explain: "A queue is FIFO: the first item added is the first removed. A stack is LIFO." },
      { q: "What is the worst-case time complexity of bubble sort?", options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"], answer: 2, explain: "Bubble sort may need n passes over n elements, giving O(n^2)." },
      { q: "What is the time complexity of accessing an element by index in an array?", options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"], answer: 0, explain: "Array elements sit at fixed offsets, so index access is constant time." },
      { q: "Which data structure is used to implement recursion?", options: ["Queue", "Stack", "Linked list", "Hash table"], answer: 1, explain: "Function calls are stored on the call stack — the most recent call finishes first." },
    ]
  },
  {
    id: "dsa",
    lang: "DSA",
    level: "intermediate",
    title: "DSA Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "In a binary search tree, where is the smallest value stored?", options: ["At the root", "At the leftmost node", "At the rightmost node", "At the deepest leaf"], answer: 1, explain: "Left children are smaller than their parent, so following left links reaches the smallest value." },
      { q: "What is a hash collision?", options: ["Two keys producing the same hash value", "Two arrays with the same length", "A loop that never ends", "A stack overflow"], answer: 0, explain: "A collision happens when two different keys hash to the same bucket." },
      { q: "How many nodes does a complete binary tree of height 3 have at most? (root is height 0)", options: ["7", "8", "15", "4"], answer: 2, explain: "A full binary tree of height h has at most 2^(h+1) - 1 nodes. For h = 3 that is 15." },
      { q: "Which is the correct order for Inorder traversal of a binary search tree?", options: ["Root, left, right", "Left, root, right", "Left, right, root", "Right, root, left"], answer: 1, explain: "Inorder visits left subtree, then root, then right subtree — which prints BST values in sorted order." },
      { q: "Which sorting algorithm averages O(n log n) and is used by most standard libraries?", options: ["Bubble sort", "Insertion sort", "Quick sort / merge sort", "Selection sort"], answer: 2, explain: "Quick sort and merge sort average O(n log n). Python's sorted() uses TimSort, a merge-sort variant." },
    ]
  },
  {
    id: "dsa",
    lang: "DSA",
    level: "hard",
    title: "DSA Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "What is the time complexity of inserting at the start of an array of n items?", options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"], answer: 1, explain: "Every existing element must shift one place, which costs O(n)." },
      { q: "In a linked list, what is the cost of inserting at a known node?", options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"], answer: 0, explain: "Once you hold the node, insertion only rewires a couple of links — O(1)." },
      { q: "How does a hash table find a value by its key on average?", options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], answer: 0, explain: "The hash function computes the bucket directly, so lookup is average O(1)." },
      { q: "What is the space complexity of merge sort?", options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"], answer: 2, explain: "Merge sort needs extra arrays to hold the merged halves: O(n) extra space." },
      { q: "Which traversal of a graph uses a queue?", options: ["Depth-first search", "Breadth-first search", "Inorder traversal", "Postorder traversal"], answer: 1, explain: "Breadth-first search explores level by level using a queue." },
    ]
  },
  {
    id: "dsa",
    lang: "DSA",
    level: "pro",
    title: "DSA Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "What is the worst-case time complexity of quick sort?", options: ["O(n log n)", "O(n^2)", "O(n)", "O(log n)"], answer: 1, explain: "With a bad pivot (e.g. an already sorted array), quick sort degrades to O(n^2)." },
      { q: "Why is binary search O(log n) and not O(n)?", options: ["It checks every element", "It discards half the search space at each step", "It uses a hash table", "It sorts the array first"], answer: 1, explain: "Each comparison removes half of the remaining candidates, so n items need about log2(n) steps." },
      { q: "What is the two-pointer technique good for?", options: ["Sorting a list", "Solving array problems in one pass, e.g. checking a palindrome", "Building a hash table", "Traversing a tree"], answer: 1, explain: "Two pointers moving towards each other turn many O(n^2) checks into O(n)." },
      { q: "What does a stack do when it checks balanced brackets?", options: ["Pushes closing brackets", "Pushes opening brackets and pops on a matching close", "Sorts the brackets", "Counts the brackets"], answer: 1, explain: "Push each opening bracket; when a closing bracket appears, pop and check it matches." },
      { q: "What is the best data structure for an undo feature?", options: ["Queue", "Stack", "Array", "Hash table"], answer: 1, explain: "Undo is last-in, first-out: the most recent action is undone first — a stack." },
    ]
  },
  {
    id: "dsa",
    lang: "DSA",
    level: "extraordinary",
    title: "DSA Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "What is the time complexity of finding the maximum in an unsorted array of n items?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: 2, explain: "You must look at every element at least once to be sure you found the largest: O(n)." },
      { q: "A sorted array of 1,000,000 numbers is binary-searched. At most how many steps?", options: ["About 20", "About 1,000", "About 500,000", "About 1,000,000"], answer: 0, explain: "log2(1,000,000) is about 20, so at most about 20 comparisons." },
      { q: "Why is a balanced binary search tree O(log n) for search, but a degenerate one O(n)?", options: ["A degenerate tree is a linked list in shape", "A balanced tree stores more data", "A degenerate tree uses more memory", "There is no difference"], answer: 0, explain: "If every node has only one child, the tree is a chain and search walks it node by node: O(n)." },
      { q: "What is the amortised cost of appending to a dynamic array (like a Python list)?", options: ["O(n)", "O(1)", "O(log n)", "O(n^2)"], answer: 1, explain: "Most appends are O(1); occasional resizing copies the array, but averaged over many appends the cost is O(1)." },
      { q: "Which of these problems is best solved with a hash map?", options: ["Finding the smallest element", "Counting how often each word appears", "Sorting numbers", "Reversing a list"], answer: 1, explain: "A hash map counts frequencies in one pass: word -> count, with O(1) lookups." },
    ]
  },
  {
    id: "sql",
    lang: "SQL",
    level: "easy",
    title: "SQL Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "Which SQL clause filters rows?", options: ["SELECT", "WHERE", "ORDER BY", "GROUP BY"], answer: 1, explain: "WHERE filters rows before they are returned. ORDER BY sorts them, GROUP BY groups them." },
      { q: "Which statement reads data from a table?", options: ["SELECT", "INSERT", "UPDATE", "DELETE"], answer: 0, explain: "SELECT reads data. INSERT adds rows, UPDATE changes them, DELETE removes them." },
      { q: "What does SELECT COUNT(*) FROM students; return?", options: ["The first row", "The number of rows", "All rows", "The largest value"], answer: 1, explain: "COUNT(*) counts all rows in the table." },
      { q: "Which clause sorts the results?", options: ["WHERE", "ORDER BY", "HAVING", "LIMIT"], answer: 1, explain: "ORDER BY sorts the result rows, e.g. ORDER BY marks DESC." },
      { q: "What does SELECT MAX(marks) FROM students; return?", options: ["The smallest marks", "The largest marks", "The average marks", "The total marks"], answer: 1, explain: "MAX returns the largest value in the column." },
    ]
  },
  {
    id: "sql",
    lang: "SQL",
    level: "intermediate",
    title: "SQL Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What does SELECT name FROM students WHERE marks >= 80; return?", options: ["Students with marks below 80", "Students with marks of 80 or more", "All students", "Only the top student"], answer: 1, explain: "WHERE marks >= 80 keeps only rows where marks is 80 or higher." },
      { q: "What does LIKE 'A%' match?", options: ["Names ending in A", "Names starting with A", "Names containing A anywhere", "Names exactly 'A'"], answer: 1, explain: "% matches any characters after A, so 'A%' matches names starting with A." },
      { q: "What does SELECT AVG(marks) FROM students; compute?", options: ["The total of all marks", "The average (mean) of marks", "The largest marks", "The number of students"], answer: 1, explain: "AVG returns the arithmetic mean of the column." },
      { q: "What does GROUP BY course do?", options: ["Sorts by course", "Groups rows with the same course so aggregates run per group", "Deletes duplicate courses", "Joins two tables"], answer: 1, explain: "GROUP BY collects rows with equal values so COUNT, SUM and AVG can run per group." },
      { q: "What is the difference between WHERE and HAVING?", options: ["WHERE filters groups, HAVING filters rows", "WHERE filters rows, HAVING filters groups after GROUP BY", "They are identical", "HAVING sorts the results"], answer: 1, explain: "WHERE filters rows before grouping; HAVING filters the groups produced by GROUP BY." },
    ]
  },
  {
    id: "sql",
    lang: "SQL",
    level: "hard",
    title: "SQL Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "What does a LEFT JOIN return?", options: ["Only matching rows", "All rows from the left table, with NULLs where there is no match", "All rows from the right table", "Only non-matching rows"], answer: 1, explain: "LEFT JOIN keeps every left-table row; unmatched rows get NULL for right-table columns." },
      { q: "What does SELECT name FROM students WHERE id IN (SELECT student_id FROM orders); return?", options: ["Students who placed at least one order", "Students who placed no order", "All students", "Only the first student"], answer: 0, explain: "The subquery lists the student ids that appear in orders; IN keeps students whose id is in that list." },
      { q: "What does HAVING COUNT(*) > 1 do after GROUP BY?", options: ["Keeps only groups with more than one row", "Keeps only the first row", "Deletes duplicate rows", "Sorts the groups"], answer: 0, explain: "HAVING filters groups: only groups with a count above 1 survive." },
      { q: "What does SELECT DISTINCT course FROM students; return?", options: ["Every course value, with duplicates", "Each different course value once", "Only the first course", "The number of courses"], answer: 1, explain: "DISTINCT removes duplicate values, so each course appears once." },
      { q: "What does ORDER BY marks DESC LIMIT 2 return?", options: ["The two lowest marks", "The two highest marks", "The first two rows", "Two random rows"], answer: 1, explain: "DESC sorts highest first, and LIMIT 2 keeps the first two rows." },
    ]
  },
  {
    id: "sql",
    lang: "SQL",
    level: "pro",
    title: "SQL Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "What does COALESCE(NULL, 'fallback') return?", options: ["NULL", "'fallback'", "An error", "''"], answer: 1, explain: "COALESCE returns the first non-NULL value in its list." },
      { q: "What does a CASE expression do in SQL?", options: ["Creates a table", "Returns different values depending on conditions, like if-else", "Joins two tables", "Deletes rows"], answer: 1, explain: "CASE WHEN ... THEN ... ELSE ... END is SQL's if-else, evaluated per row." },
      { q: "What does SELECT name FROM students WHERE EXISTS (SELECT 1 FROM orders o WHERE o.student_id = students.id); return?", options: ["Students with at least one order", "Students with no orders", "All students", "Only students with id 1"], answer: 0, explain: "EXISTS is true when the subquery returns any row — here, when the student has an order." },
      { q: "Why use a subquery in the WHERE clause?", options: ["To sort results", "To compute a value from another query and filter by it", "To create a table", "To delete rows"], answer: 1, explain: "A subquery computes a value (e.g. the average marks) that the outer query filters against." },
      { q: "What does UNION do between two SELECTs?", options: ["Joins rows side by side", "Combines the result rows and removes duplicates", "Deletes matching rows", "Sorts both results"], answer: 1, explain: "UNION stacks the rows of two queries and drops duplicates (UNION ALL keeps them)." },
    ]
  },
  {
    id: "sql",
    lang: "SQL",
    level: "extraordinary",
    title: "SQL Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "What does RANK() OVER (ORDER BY marks DESC) compute?", options: ["A row number in stored order", "Each row's rank by marks, with ties sharing a rank", "The average marks", "The total marks"], answer: 1, explain: "RANK is a window function: it numbers rows by the ORDER BY, giving tied rows the same rank." },
      { q: "What does GROUP_CONCAT(name, ', ') do in SQLite?", options: ["Counts the names", "Joins the names into one string separated by ', '", "Sorts the names", "Returns the first name"], answer: 1, explain: "GROUP_CONCAT aggregates text values into a single comma-separated string." },
      { q: "What does SELECT name FROM students WHERE name LIKE '_r%'; match?", options: ["Names starting with 'r'", "Names whose second letter is 'r'", "Names ending in 'r'", "Names with 'r' anywhere"], answer: 1, explain: "The _ wildcard matches exactly one character, so '_r%' means any first letter, then 'r'." },
      { q: "What is a window function in SQL?", options: ["A function that opens a new database", "A function that computes across a set of rows related to the current row, without collapsing them", "A function that deletes rows", "A function that creates indexes"], answer: 1, explain: "Window functions (OVER ...) compute values like RANK or running totals while keeping every row in the result." },
      { q: "What does SELECT COUNT(*) FROM (SELECT 1 FROM students UNION SELECT 1 FROM orders); return?", options: ["1", "2", "12", "6"], answer: 0, explain: "UNION removes duplicates, so the two identical rows collapse to one, and COUNT is 1." },
    ]
  },
  {
    id: "web",
    lang: "Web Development",
    level: "easy",
    title: "Web Development Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Mode Language", "Home Tool Markup Language"], answer: 0, explain: "HTML is HyperText Markup Language — the language that structures web pages." },
      { q: "Which tag makes the largest heading in HTML?", options: ["<h6>", "<h1>", "<head>", "<header>"], answer: 1, explain: "<h1> is the largest heading. <h6> is the smallest." },
      { q: "What does CSS control on a web page?", options: ["The page structure", "How the page looks — colours, spacing, layout", "The database", "The server"], answer: 1, explain: "CSS (Cascading Style Sheets) controls presentation: colours, fonts, spacing and layout." },
      { q: "Which tag creates a link in HTML?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1, explain: "The <a> (anchor) tag with an href attribute creates a link." },
      { q: "What does JavaScript add to a web page?", options: ["Structure", "Styling", "Interactivity — responding to clicks, updating content", "Images"], answer: 2, explain: "JavaScript makes pages respond: handling clicks, fetching data, updating the page." },
    ]
  },
  {
    id: "web",
    lang: "Web Development",
    level: "intermediate",
    title: "Web Development Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What does box-sizing: border-box do?", options: ["Hides the element", "Makes width include padding and border", "Centres the element", "Removes the margin"], answer: 1, explain: "With border-box, the declared width covers content plus padding plus border." },
      { q: "Which CSS layout is best for a row of items that should wrap?", options: ["Flexbox", "Float", "Tables", "Absolute positioning"], answer: 0, explain: "Flexbox lays items out in a row or column and can wrap them onto new lines." },
      { q: "What does document.querySelector('#title') do?", options: ["Creates an element", "Returns the element whose id is 'title'", "Returns all elements", "Deletes the element"], answer: 1, explain: "querySelector returns the first element matching the CSS selector, or null." },
      { q: "Which method safely sets an element's text?", options: ["innerHTML", "textContent", "outerHTML", "innerText = HTML"], answer: 1, explain: "textContent treats the value as plain text, so user input cannot inject HTML." },
      { q: "What does localStorage store?", options: ["Only numbers", "Only strings", "Only objects", "Passwords safely"], answer: 1, explain: "localStorage stores strings only, so objects must be converted with JSON.stringify first." },
    ]
  },
  {
    id: "web",
    lang: "Web Development",
    level: "hard",
    title: "Web Development Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "Why validate a form again on the server if the browser already validates it?", options: ["It is faster", "Browser checks can be bypassed", "The server needs the CSS", "It is not needed"], answer: 1, explain: "Anyone can send a request without the browser, so server-side validation is the real check." },
      { q: "What is the DOM?", options: ["A database", "The browser's live model of the web page", "A CSS framework", "A JavaScript library"], answer: 1, explain: "The Document Object Model is the browser's live tree of the page, which JavaScript reads and changes." },
      { q: "What does event.preventDefault() do in a form submit handler?", options: ["Submits the form twice", "Stops the browser's default form submission so JavaScript can handle it", "Deletes the form", "Reloads the page"], answer: 1, explain: "preventDefault stops the default action — here, the page reload — so your code can handle the data." },
      { q: "What is the difference between == and === in JavaScript?", options: ["== checks type too", "=== checks value and type with no conversion; == converts types first", "They are identical", "=== is for strings only"], answer: 1, explain: "=== is strict (no conversion); == converts, so '5' == 5 is true but '5' === 5 is false." },
      { q: "Why put <script> at the end of <body> (or use defer)?", options: ["It loads faster", "So the HTML elements exist before the script runs", "It is required by law", "It hides the code"], answer: 1, explain: "A script in <head> runs before the body is parsed, so querySelector would return null." },
    ]
  },
  {
    id: "web",
    lang: "Web Development",
    level: "pro",
    title: "Web Development Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "What is the same-origin policy in browsers?", options: ["A CSS rule", "A security rule: a page can only read data from its own origin unless the server allows it (CORS)", "A way to sort pages", "A HTML tag"], answer: 1, explain: "The same-origin policy stops one site reading another site's data; CORS headers relax it deliberately." },
      { q: "What does a service worker let a web app do?", options: ["Run code on the server", "Cache files and work offline, and handle push notifications", "Access the database directly", "Speed up the CPU"], answer: 1, explain: "A service worker is a background script that intercepts requests, serves cached files offline, and handles push." },
      { q: "What is the point of a manifest.webmanifest in a PWA?", options: ["It lists the app's name, icons and display mode so it can be installed like an app", "It is the database schema", "It stores user passwords", "It is the sitemap"], answer: 0, explain: "The manifest tells the browser the app's name, icons, colours and display mode for installation." },
      { q: "What is XSS (cross-site scripting)?", options: ["A CSS bug", "An attack where injected scripts run in another user's browser", "A server crash", "A slow network"], answer: 1, explain: "XSS happens when attacker-supplied text is treated as HTML/JS — prevented by textContent and escaping." },
      { q: "Why should API keys never be put in frontend code?", options: ["They slow the page down", "Anyone can read them from the shipped code and use them", "They expire immediately", "Browsers block them"], answer: 1, explain: "Frontend code is delivered to every visitor, so any key in it is public. Keys belong on the server." },
    ]
  },
  {
    id: "web",
    lang: "Web Development",
    level: "extraordinary",
    title: "Web Development Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "What is the difference between localStorage and sessionStorage?", options: ["localStorage lasts across sessions; sessionStorage is cleared when the tab closes", "They are identical", "sessionStorage holds more data", "localStorage is server-side"], answer: 0, explain: "localStorage persists until cleared; sessionStorage lives only for the tab session." },
      { q: "What does the 'defer' attribute on a <script> do?", options: ["Runs the script immediately", "Downloads in parallel and runs after the HTML is parsed, in order", "Hides the script", "Runs the script twice"], answer: 1, explain: "defer scripts download in parallel, execute after parsing, and keep their document order." },
      { q: "What is a Content Security Policy (CSP)?", options: ["A CSS file", "A header that tells the browser which sources may load scripts, styles and images", "A database policy", "A cookie setting"], answer: 1, explain: "CSP is a response header listing trusted sources; the browser blocks anything else, which limits XSS damage." },
      { q: "Why is HTTPS important for a login page?", options: ["It makes the page prettier", "It encrypts the traffic so passwords cannot be read on the network", "It is faster", "It is required for CSS"], answer: 1, explain: "HTTPS (TLS) encrypts the connection between browser and server, protecting passwords and tokens in transit." },
      { q: "What is the critical rendering path?", options: ["The database query path", "The sequence of steps the browser takes to turn HTML/CSS/JS into pixels on screen", "The server startup path", "The CSS file order"], answer: 1, explain: "The critical rendering path is: parse HTML, build the DOM/CSSOM, run scripts, layout, paint. Fewer blocking resources means faster first paint." },
    ]
  },
];

/* ACM_DATA_INTERVIEWS — 20 interview Q&A (unchanged from v1). */
var ACM_DATA_INTERVIEWS = [
  { q: "Tell me about yourself.", tag: "HR", answer: "I am a first-year BCA student at MAKAUT, and I am building my foundation as a software developer. I code in Python, C, Java and JavaScript, and I have built real projects such as a to-do app, a quiz app and a portfolio website. I practise every day — solving problems, building small projects and learning how things work under the hood. I am looking for an opportunity where I can keep learning, contribute to real work and grow into a strong developer." },
  { q: "What are your greatest strengths?", tag: "HR", answer: "My biggest strength is consistency — I write code every day, even if it is only for 20 minutes, and that habit has built my fundamentals faster than short bursts of study. I am also good at breaking a big problem into small steps, which helps me debug without panicking. Finally, I learn by building: instead of only watching tutorials, I make working projects, so my knowledge is practical, not just theoretical." },
  { q: "What is your biggest weakness?", tag: "HR", answer: "I used to try to learn too many things at once, which slowed me down — for example, jumping between three languages in one week. I fixed this by focusing on one language and one project at a time until I finish it. I also ask for feedback earlier now instead of struggling alone for days. It is still something I watch out for, but the focused routine has made my learning much steadier." },
  { q: "Why do you want to become a software developer?", tag: "HR", answer: "I enjoy the feeling of turning an idea into something that works — when a program I wrote finally runs correctly, that is the most satisfying part of my day. Coding also rewards curiosity: every error message teaches me something new about how computers think. I want a career where I keep solving real problems, keep learning new tools, and build things that people actually use." },
  { q: "Where do you see yourself in 5 years?", tag: "HR", answer: "In five years I see myself as a strong full-stack developer who has shipped real products and can design systems, not just write code. I plan to deepen my knowledge of data structures, databases and system design, and to contribute to open-source projects. I also want to mentor beginners, because teaching is the best way to keep my own fundamentals sharp. My goal is steady, visible growth — better projects and bigger responsibilities each year." },
  { q: "Why should we hire you?", tag: "HR", answer: "You should hire me because I bring a rare combination for a beginner: real projects I have built and can explain, daily coding discipline, and a fast learning habit. I do not just memorise syntax — I have debugged my own code, fixed my own mistakes and finished projects end to end. I am honest about what I do not know yet, and I learn it quickly. If you give me a problem, I will work on it until it is solved and I will ask the right questions along the way." },
  { q: "Tell me about a challenge you faced and how you solved it.", tag: "HR", answer: "While building my to-do app, tasks disappeared every time I refreshed the page, and I could not figure out why. I read the error messages carefully, tested each function separately, and realised I was loading tasks from localStorage before saving them — the order was wrong. I fixed the order, retested with a refresh, and the tasks stayed. That bug taught me to test one small piece at a time instead of guessing at the whole program." },
  { q: "How do you handle pressure or tight deadlines?", tag: "HR", answer: "I handle pressure by breaking the work into the smallest possible steps and doing the most important one first. When a deadline is tight, I write down exactly what must be done, what can be cut, and what I need help with — then I start immediately instead of worrying. Short focused work sessions with breaks keep me calm and productive. I also communicate early if I think a deadline is at risk, so nobody is surprised at the last minute." },
  { q: "Do you prefer working alone or in a team?", tag: "HR", answer: "I like both, for different reasons. Working alone helps me focus deeply and take full ownership of a problem. Working in a team helps me learn faster — code reviews, different ideas and shared debugging all make me better. In my projects I usually build alone, but I share my code for feedback and I enjoy explaining my solutions to others. I am comfortable in either setting and I adapt to what the work needs." },
  { q: "What do you do when you don't know the answer to a problem?", tag: "HR", answer: "First I read the error message fully and try to understand what it is actually saying. Then I break the problem down and test the smallest piece I can, so I can find exactly where it breaks. If I am still stuck, I search official documentation and trusted sources, and I try the suggested fix in a small test before applying it to my real code. If that fails, I ask someone with more experience — but I always arrive with what I already tried, so the question is specific." },
  { q: "What is the difference between a stack and a queue?", tag: "Technical", answer: "A stack follows Last In, First Out — the last item added is the first removed, like a pile of plates. A queue follows First In, First Out — the first item added is the first removed, like a line at a ticket counter. Stacks are used for function calls, undo operations and expression evaluation, while queues are used for task scheduling, print jobs and breadth-first search. Both can be built with arrays or linked lists, and both support add and remove in constant time." },
  { q: "Explain OOP: encapsulation, inheritance and polymorphism.", tag: "Technical", answer: "Object-oriented programming organises code around objects that combine data and behaviour. Encapsulation means hiding internal details inside a class and exposing only what is needed, usually through public methods and private fields. Inheritance lets a new class reuse and extend an existing class — for example, a Dog class inheriting from an Animal class. Polymorphism means the same method name can behave differently in different classes, such as each animal having its own version of makeSound(). Together, these ideas make code reusable, easier to maintain and easier to extend." },
  { q: "What is the difference between an array and a linked list?", tag: "Technical", answer: "An array stores elements in one continuous block of memory, so you can access any element by index in constant time, O(1). A linked list stores elements as separate nodes, each pointing to the next, so accessing an element by position takes O(n) time. Inserting or deleting in the middle of an array is slow because elements must shift, while a linked list only needs to change a few pointers. Arrays are better when you need fast random access; linked lists are better when you insert and delete often." },
  { q: "How would you debug a program that crashes with no clear error?", tag: "Technical", answer: "I start by reproducing the crash reliably and noting the exact steps that cause it. Then I check the most recent change I made, since new bugs usually come from new code. I add print statements or use a debugger to trace the values of key variables step by step until I find where the program goes wrong. If the code looks correct, I test each function on its own with simple inputs. Finally, I search the exact error message and read the documentation for the functions I used, because the cause is often a wrong assumption about what a function returns." },
  { q: "What is Big O notation and why does it matter?", tag: "Technical", answer: "Big O notation describes how an algorithm's running time or memory use grows as the input grows. For example, linear search is O(n) because it may check every element, while binary search is O(log n) because it halves the search space each step. It matters because an algorithm that is fine for 100 items can be unusably slow for a million. Big O lets you compare two approaches before writing code, so you can pick the one that scales. It ignores small constant factors and focuses on the growth pattern, which is what decides performance at scale." },
  { q: "Explain the difference between == and === in JavaScript.", tag: "Technical", answer: "The == operator compares two values after converting them to the same type, so 0 == false is true and '5' == 5 is true. The === operator compares both value and type with no conversion, so 0 === false is false and '5' === 5 is false. Because == can hide type mistakes, most developers use === by default and only use == when they deliberately want type conversion. The same idea applies in other languages: always know whether your comparison converts types or not." },
  { q: "What is a hash table and how does it work?", tag: "Technical", answer: "A hash table is a data structure that stores key-value pairs and finds a value by its key in average constant time, O(1). It works by passing the key through a hash function, which produces a number that decides which bucket the value is stored in. When two keys hash to the same bucket — a collision — the table handles it with chaining (a list in each bucket) or open addressing (probing for the next free slot). Hash tables power dictionaries in Python, HashMaps in Java and objects in JavaScript, and they are the right choice whenever you need fast lookups by key." },
  { q: "Walk me through a project you built.", tag: "Technical", answer: "One project I built is a to-do app in HTML, CSS and JavaScript. The problem was simple: I needed a list that kept my tasks even after I closed the browser. I built a page with an input, an add button and a list, and I stored the tasks as an array of objects in localStorage so they survived a refresh. I added buttons to mark tasks done and to delete them, and I made sure the list re-rendered from the saved data on every load. The hardest part was a bug where tasks vanished on refresh, which I fixed by correcting the order of saving and loading. If I built it again, I would add due dates and a filter for completed tasks." },
  { q: "What is recursion? Give an example.", tag: "Technical", answer: "Recursion is when a function calls itself to solve a smaller version of the same problem, until it reaches a base case that stops the calls. A classic example is factorial: factorial(n) returns n * factorial(n - 1), and the base case is factorial(0) = 1. Each call waits on the call stack until the base case is reached, then the results combine on the way back up. Recursion is natural for problems like tree traversal, sorting by divide and conquer, and the Fibonacci sequence — but every recursive function must have a base case, or it will call itself forever and overflow the stack." },
  { q: "How do you decide which data structure to use?", tag: "Technical", answer: "I start by asking what operations the program does most: searching, inserting, deleting, or accessing by position. If I need fast lookup by key, I use a hash map; if I need fast access by index, I use an array; if I need frequent insertion and deletion in the middle, I consider a linked list. If the order matters — first in, first out — I use a queue, and for last in, first out, a stack. I also think about memory and simplicity: the simplest structure that handles the workload is usually the right choice, and I only switch to a more complex one when the measurements show I need it." }
];
