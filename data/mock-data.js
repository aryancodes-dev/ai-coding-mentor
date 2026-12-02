/* ACM_DATA_MOCK — v2.5.0: 16 paths x 5 levels x 5 MCQs = 400 questions.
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

  {
    id: "typescript",
    lang: "TypeScript",
    level: "easy",
    title: "TypeScript Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "Which keyword defines an interface in TypeScript?", options: ["interface", "type", "class", "struct"], answer: 0, explain: "The interface keyword defines an interface, for example interface Student { name: string; }." },
      { q: "What happens to type annotations when TypeScript compiles to JavaScript?", options: ["They are removed — types exist only at compile time", "They are kept as runtime checks", "They become comments in the output", "Compilation fails"], answer: 0, explain: "TypeScript erases types when it compiles, so annotations cost nothing at runtime." },
      { q: "What happens? const n: number = 10; n = 20;", options: ["n becomes 20", "Compile error: cannot assign to a const variable", "n stays 10", "Runtime TypeError"], answer: 1, explain: "const bindings cannot be reassigned, so assigning 20 to n is a compile error." },
      { q: "What type does TypeScript infer for let x = [1, 2, 3];?", options: ["number[]", "number", "any[]", "string[]"], answer: 0, explain: "TypeScript infers the type from the value: an array of numbers is number[]." },
      { q: "What does : void mean in function log(msg: string): void { ... }?", options: ["The function returns no value", "The function returns a string", "The function returns null", "The function never returns"], answer: 0, explain: "void means the function returns no value." },
    ]
  },
  {
    id: "typescript",
    lang: "TypeScript",
    level: "intermediate",
    title: "TypeScript Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What happens? let x: string | number = \"hi\"; x = 5;", options: ["It compiles: both string and number are allowed", "Compile error on the second line", "x becomes \"5\"", "Runtime TypeError"], answer: 0, explain: "A union type allows any of its members, so assigning 5 after \"hi\" is fine." },
      { q: "What is the value of Direction.Up? enum Direction { Up = \"UP\", Down = \"DOWN\" }", options: ["\"UP\"", "\"Up\"", "0", "1"], answer: 0, explain: "String enums store the exact string given, so Direction.Up is \"UP\"." },
      { q: "What must a Dog have? interface Animal { name: string; } interface Dog extends Animal { breed: string; }", options: ["Both name and breed", "Only breed", "Only name", "Neither — extends copies nothing"], answer: 0, explain: "extends inherits the parent's properties, so a Dog needs name from Animal plus its own breed." },
      { q: "What happens when you call log(\"hi\")? function log(msg: string, code?: number) { ... }", options: ["It compiles: code is optional", "Compile error: an argument is missing", "code becomes 0", "Runtime TypeError"], answer: 0, explain: "The ? makes code optional, so calling with only msg is allowed and code is undefined." },
      { q: "What happens? type User = { name: string }; const u: User = { name: \"A\" }; u.name = \"B\";", options: ["It compiles, and u.name is now \"B\"", "Compile error: object properties cannot change", "u.name stays \"A\"", "Runtime TypeError"], answer: 0, explain: "Object properties are mutable by default; only readonly stops reassignment." },
    ]
  },
  {
    id: "typescript",
    lang: "TypeScript",
    level: "hard",
    title: "TypeScript Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "What does Partial<User> do to the User type?", options: ["Makes every property optional", "Makes every property required", "Makes every property readonly", "Removes every property"], answer: 0, explain: "Partial<T> wraps each property in ?, so all of them become optional." },
      { q: "What is the type of Name? type User = { name: string; age: number }; type Name = User[\"name\"];", options: ["string", "User", "\"name\"", "any"], answer: 0, explain: "An indexed access type User[\"name\"] looks up the type of that property, which is string." },
      { q: "What does f([\"a\", \"b\"]) return? function f(x: string | string[]): string { return Array.isArray(x) ? x.join(\",\") : x; }", options: ["\"a,b\"", "\"ab\"", "[\"a\", \"b\"]", "Compile error"], answer: 0, explain: "Array.isArray narrows x to string[] in the true branch, so join(\",\") gives \"a,b\"." },
      { q: "What does : never mean? function fail(msg: string): never { throw new Error(msg); }", options: ["It never returns — it always throws", "It returns null", "It returns nothing, like void", "It returns undefined"], answer: 0, explain: "never means the function never returns normally; here it always throws an error." },
      { q: "Which can describe a union type like string | number?", options: ["A type alias", "An interface", "Both an interface and a type alias", "Neither"], answer: 0, explain: "Only a type alias can describe a union; an interface can only describe an object shape." },
    ]
  },
  {
    id: "typescript",
    lang: "TypeScript",
    level: "pro",
    title: "TypeScript Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "What is Omit<User, \"age\">? type User = { name: string; age: number };", options: ["The User type without the age property", "Only the age property", "User with age made required", "An empty type"], answer: 0, explain: "Omit<T, K> builds a type from T with the listed keys removed, so age is gone." },
      { q: "What must an object of type Record<\"a\" | \"b\", number> have?", options: ["Both a and b, each a number", "Only a, as a number", "Either a or b, but not both", "Any string keys"], answer: 0, explain: "Record<K, V> requires every key in K to be present, each with type V." },
      { q: "With strict mode on, what does the ! do in x!.length when x is string | undefined?", options: ["It asserts x is not null or undefined, so the access compiles", "It makes x a number", "It checks at runtime and throws if x is undefined", "It is a compile error"], answer: 0, explain: "The non-null assertion tells the compiler x is defined here; it adds no runtime check." },
      { q: "What does public do in the constructor? class Animal { constructor(public name: string) {} }", options: ["It creates a public name property and assigns the argument to it", "It only types the parameter and creates nothing", "It makes name private", "It is a compile error"], answer: 0, explain: "A constructor parameter with an access modifier becomes a class property, set from the argument." },
      { q: "What is the type T? type T = string & number;", options: ["never", "string", "number", "any"], answer: 0, explain: "No value can be both a string and a number, so the intersection collapses to never." },
    ]
  },
  {
    id: "typescript",
    lang: "TypeScript",
    level: "extraordinary",
    title: "TypeScript Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "What is type U? type T = \"a\" | \"b\"; type U = T extends \"a\" ? 1 : 2;", options: ["1", "2", "1 | 2", "never"], answer: 1, explain: "T is not a naked type parameter, so the conditional does not distribute; the whole union \"a\" | \"b\" does not extend \"a\", so U is 2." },
      { q: "What does keyof string[] include?", options: ["Only number", "number, \"length\" and array methods such as \"push\"", "Only string", "never"], answer: 1, explain: "keyof an array type gives its index type number plus its properties and methods, including \"length\" and \"push\"." },
      { q: "What is type B? type A = [1, 2, 3]; type B = A[number];", options: ["1 | 2 | 3", "number", "[1, 2, 3]", "never"], answer: 0, explain: "Indexing a tuple type with number gives the union of all its element types: 1 | 2 | 3." },
      { q: "What is type U? const user = { name: \"Aryan\", age: 18 }; type U = typeof user;", options: ["{ name: string; age: number }", "{ name: \"Aryan\"; age: 18 }", "typeof user is a value, not a type", "any"], answer: 0, explain: "typeof in a type position queries the variable's type, and mutable object properties widen to string and number." },
      { q: "With strict mode on, what happens? type F = (x: string) => void; const g: F = (x: \"hi\") => {};", options: ["Compile error: (x: \"hi\") => void is not assignable to (x: string) => void", "It compiles: function parameters are checked loosely", "It compiles: \"hi\" is a string", "Runtime TypeError"], answer: 0, explain: "Function parameters are contravariant under strictFunctionTypes: a handler accepting only \"hi\" cannot stand in for one accepting any string." },
    ]
  },
  {
    id: "nodejs",
    lang: "Node.js",
    level: "easy",
    title: "Node.js Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "Which built-in Node.js module works with files?", options: ["http", "fs", "os", "events"], answer: 1, explain: "The fs module provides file functions such as readFileSync and writeFileSync." },
      { q: "What is the first character of process.version?", options: ["\"v\"", "\"n\"", "\"2\"", "\"N\""], answer: 0, explain: "process.version is a string like \"v24.22.1\", so its first character is \"v\"." },
      { q: "What is __filename inside a CommonJS file?", options: ["The full path of the current file", "Only the file name, without folders", "The current working directory", "undefined"], answer: 0, explain: "__filename holds the absolute path of the file being executed." },
      { q: "What does setTimeout(() => console.log(\"hi\"), 100) do?", options: ["Prints \"hi\" after about 100 milliseconds", "Prints \"hi\" at once", "Never prints \"hi\"", "Throws an error"], answer: 0, explain: "setTimeout schedules the callback on the event loop after roughly the given delay." },
      { q: "What is the type of process.cwd()?", options: ["string", "object", "function", "undefined"], answer: 0, explain: "process.cwd() returns the current working directory as a string." },
    ]
  },
  {
    id: "nodejs",
    lang: "Node.js",
    level: "intermediate",
    title: "Node.js Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What does fs.readdirSync(\"/tmp/mydir\") return?", options: ["An array of file names in the folder", "A single string of all file contents", "A Buffer", "An object of file sizes"], answer: 0, explain: "readdirSync lists the directory and returns the entry names as an array of strings." },
      { q: "What does path.basename(\"/a/b/photo.png\") return?", options: ["\"photo.png\"", "\".png\"", "\"/a/b/photo.png\"", "\"photo\""], answer: 0, explain: "path.basename returns the last part of a path, which is \"photo.png\"." },
      { q: "What does Buffer.from(\"hello\").toString(\"base64\") return?", options: ["\"aGVsbG8=\"", "\"68656c6c6f\"", "\"hello\"", "\"5\""], answer: 0, explain: "The base64 encoding of \"hello\" is \"aGVsbG8=\"." },
      { q: "What does new URL(\"https://example.com/a?x=1\").searchParams.get(\"x\") return?", options: ["\"1\"", "1", "null", "\"?x=1\""], answer: 0, explain: "searchParams.get reads a query value, and query values are always strings, so it is \"1\"." },
      { q: "Running node app.js with no extra arguments, what is process.argv.length?", options: ["0", "1", "2", "3"], answer: 2, explain: "argv always holds the node path and the script path, so with no extra arguments its length is 2." },
    ]
  },
  {
    id: "nodejs",
    lang: "Node.js",
    level: "hard",
    title: "Node.js Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "What does path.parse(\"/a/b/c.txt\").name return?", options: ["\"c\"", "\"c.txt\"", "\".txt\"", "\"/a/b/c\""], answer: 0, explain: "path.parse splits a path; name is the file name without its extension, so it is \"c\"." },
      { q: "What does Buffer.concat([Buffer.from(\"a\"), Buffer.from(\"b\")]).toString() return?", options: ["\"ab\"", "\"a, b\"", "\"a b\"", "\"ba\""], answer: 0, explain: "Buffer.concat joins the buffers in order, giving the bytes of \"a\" then \"b\"." },
      { q: "In what order does this print? console.log(\"a\"); queueMicrotask(() => console.log(\"b\")); console.log(\"c\");", options: ["a, c, b", "a, b, c", "b, a, c", "c, a, b"], answer: 0, explain: "queueMicrotask runs after the current synchronous code, so a and c print first, then b." },
      { q: "What are the first 8 hex characters of the SHA-256 hash of \"abc\"? require(\"crypto\").createHash(\"sha256\").update(\"abc\").digest(\"hex\")", options: ["\"ba7816bf\"", "\"e3b0c442\"", "\"a665a459\"", "\"098f6bcd\""], answer: 0, explain: "The SHA-256 of \"abc\" begins ba7816bf8f01cfea414140de5dae2223, so the first 8 characters are \"ba7816bf\"." },
      { q: "What is process.env.NODE_ENV when it has not been set?", options: ["undefined", "\"development\"", "\"production\"", "It throws an error"], answer: 0, explain: "Environment variables that are not set read as undefined on process.env." },
    ]
  },
  {
    id: "nodejs",
    lang: "Node.js",
    level: "pro",
    title: "Node.js Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "What is typeof require(\"fs\").promises.readFile?", options: ["\"function\"", "\"object\"", "\"string\"", "\"undefined\""], answer: 0, explain: "fs.promises.readFile is the promise version of readFile, and it is a function." },
      { q: "What does Buffer.from([0x41, 0x42]).toString() return?", options: ["\"AB\"", "\"4142\"", "\"0x41, 0x42\"", "\"65, 66\""], answer: 0, explain: "0x41 is the byte for \"A\" and 0x42 is the byte for \"B\", so the buffer decodes to \"AB\"." },
      { q: "What does emitter.emit(\"nope\") return when nothing listens for \"nope\"?", options: ["false", "true", "undefined", "null"], answer: 0, explain: "emit returns true only when at least one listener ran; with no listeners it returns false." },
      { q: "What does path.normalize(\"a//b/./c/../d\") return on Linux?", options: ["\"a/b/d\"", "\"a//b/./c/../d\"", "\"a/b/c/d\"", "\"a/d\""], answer: 0, explain: "normalize collapses double slashes and resolves . and .., giving \"a/b/d\"." },
      { q: "What does require(\"util\").format(\"%d + %d = %d\", 1, 2, 3) return?", options: ["\"1 + 2 = 3\"", "\"%d + %d = %d\"", "\"1 2 3\"", "\"6\""], answer: 0, explain: "util.format replaces each %d with the matching number, giving \"1 + 2 = 3\"." },
    ]
  },
  {
    id: "nodejs",
    lang: "Node.js",
    level: "extraordinary",
    title: "Node.js Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "In what order does this print? console.log(\"a\"); setImmediate(() => console.log(\"b\")); process.nextTick(() => console.log(\"c\")); Promise.resolve().then(() => console.log(\"d\")); console.log(\"e\");", options: ["a, e, c, d, b", "a, e, b, c, d", "a, e, d, c, b", "a, c, d, e, b"], answer: 0, explain: "Synchronous code prints a then e; nextTick callbacks run before promise callbacks, and setImmediate runs after both." },
      { q: "What is e.code here? try { fs.readFileSync(\"/tmp/does-not-exist-xyz\"); } catch (e) { console.log(e.code); }", options: ["\"ENOENT\"", "\"EACCES\"", "\"EEXIST\"", "undefined"], answer: 0, explain: "Reading a missing file throws an error whose code is ENOENT (no such file or directory)." },
      { q: "What is typeof setTimeout(() => {}, 0) in Node.js?", options: ["\"object\"", "\"number\"", "\"function\"", "\"undefined\""], answer: 0, explain: "In Node.js setTimeout returns a Timeout object, unlike in browsers where it returns a number." },
      { q: "What does 1n + 2n evaluate to in Node.js?", options: ["3n", "3", "\"3\"", "TypeError"], answer: 0, explain: "Adding two BigInt values gives a BigInt, so 1n + 2n is 3n." },
      { q: "What does JSON.stringify({ a: undefined, b: 1 }) return?", options: ["\"{\\\"b\\\":1}\"", "\"{\\\"a\\\":null,\\\"b\\\":1}\"", "\"{\\\"a\\\":undefined,\\\"b\\\":1}\"", "undefined"], answer: 0, explain: "JSON.stringify drops object properties whose value is undefined, leaving only b." },
    ]
  },
  {
    id: "git",
    lang: "Git",
    level: "easy",
    title: "Git Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "What is a Git commit?", options: ["A snapshot of your staged files, with a message and a unique hash", "A backup of your files on GitHub", "A copy of your repository", "A list of your branches"], answer: 0, explain: "A commit saves a snapshot of the staged files, with a message, an author and a unique hash." },
      { q: "What does git add . do?", options: ["Stages every changed and new file in the current folder", "Commits all your files", "Pushes your files to GitHub", "Deletes all untracked files"], answer: 0, explain: "The dot means the current folder: git add . stages all new and changed files under it." },
      { q: "Which file lists the files Git should ignore?", options: [".gitignore", ".gitconfig", "README.md", ".git"], answer: 0, explain: ".gitignore lists patterns Git should never track, such as node_modules/ and *.log." },
      { q: "What is origin in Git?", options: ["The default name Git gives the remote when you clone a repository", "The first commit in a repository", "The main branch", "The folder where Git stores history"], answer: 0, explain: "When you clone, Git names the remote you cloned from origin." },
      { q: "What does git config --global user.name \"Aryan\" do?", options: ["Sets the name shown on every commit you make", "Creates a GitHub account called Aryan", "Renames your current branch to Aryan", "Changes your computer username"], answer: 0, explain: "user.name is the name Git stamps on each commit you make." },
    ]
  },
  {
    id: "git",
    lang: "Git",
    level: "intermediate",
    title: "Git Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What is a branch in Git?", options: ["A copy of your files", "A lightweight pointer to a commit", "A backup on GitHub", "A folder inside .git"], answer: 1, explain: "A branch is just a movable pointer to a commit, so creating one does not copy your files." },
      { q: "What does HEAD point to?", options: ["The tip of the branch you are currently on", "The first commit ever made", "The remote repository", "The stash"], answer: 0, explain: "HEAD points to the tip of the current branch, so git show HEAD shows your latest commit." },
      { q: "What does git commit -a do?", options: ["Stages and commits all tracked files you changed", "Adds new untracked files and commits them", "Commits only the staged files", "Deletes untracked files then commits"], answer: 0, explain: "-a stages changes to files Git already tracks, but it never adds brand-new untracked files." },
      { q: "What does git stash -u do?", options: ["Stashes your changes and your untracked files too", "Deletes your untracked files", "Stashes only ignored files", "Shows the stash list"], answer: 0, explain: "-u (or --include-untracked) stashes new untracked files along with your tracked changes." },
      { q: "What is a Git tag used for?", options: ["To mark a point in history, usually a release like v1.0", "To label a file you want to ignore", "To name a remote", "To delete a branch"], answer: 0, explain: "A tag is a fixed marker on a commit, commonly used to mark releases such as v1.0." },
    ]
  },
  {
    id: "git",
    lang: "Git",
    level: "hard",
    title: "Git Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "When does a merge conflict happen?", options: ["When both branches changed the same lines", "When a branch has no commits", "When you push without pulling", "When a file is too large"], answer: 0, explain: "Git cannot choose between two different changes to the same lines, so it stops and asks you to decide." },
      { q: "What is the difference between git checkout and git switch?", options: ["checkout can also restore files, while switch only switches branches", "switch can restore files, checkout cannot", "They are identical", "checkout works only on remote branches"], answer: 0, explain: "git switch only moves between branches; git checkout can also restore files, so switch is the safer command for moving." },
      { q: "What does git branch -r show?", options: ["Your local branches", "Your remote-tracking branches, like origin/main", "Branches on GitHub only", "Deleted branches"], answer: 1, explain: "-r lists remote-tracking branches, which record where the remote's branches were when you last fetched." },
      { q: "What does git rm notes.txt do?", options: ["Deletes notes.txt from your disk and stages the deletion", "Deletes notes.txt from the disk only", "Untracks notes.txt but keeps it on disk", "Adds notes.txt to .gitignore"], answer: 0, explain: "git rm deletes the file from the working tree and stages that deletion for the next commit." },
      { q: "What does git mv old.txt new.txt do?", options: ["Renames old.txt to new.txt and stages the rename", "Copies old.txt to new.txt", "Moves old.txt to another repository", "Deletes old.txt"], answer: 0, explain: "git mv renames the file and stages the change, so the rename is recorded in the next commit." },
    ]
  },
  {
    id: "git",
    lang: "Git",
    level: "pro",
    title: "Git Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "What is the main difference between git merge and git rebase?", options: ["merge keeps the branch history with a merge commit, while rebase replays your commits in a straight line", "rebase keeps the history, merge rewrites it", "merge only works on remote branches", "rebase deletes the branch"], answer: 0, explain: "merge joins histories with a merge commit; rebase moves your commits on top of the other branch for a linear history." },
      { q: "What is git reflog used for?", options: ["To find commits that are no longer on any branch, like ones lost after a reset", "To list all remote branches", "To show the commit history in a graph", "To delete old commits"], answer: 0, explain: "The reflog records where HEAD pointed, so you can recover commits that no branch points to any more." },
      { q: "What does git bisect do?", options: ["It finds the commit that introduced a bug by testing commits one by one", "It splits a repository in two", "It deletes half of your commits", "It compares two branches"], answer: 0, explain: "bisect does a binary search through history: you mark commits good or bad until it finds the first bad one." },
      { q: "What does git fetch --prune do?", options: ["It removes remote-tracking branches that were deleted on the remote", "It deletes your local branches", "It deletes the remote repository", "It removes untracked files"], answer: 0, explain: "--prune cleans up remote-tracking branches whose real branch no longer exists on the remote." },
      { q: "What does git push --force-with-lease do?", options: ["It force-pushes, but refuses if someone else pushed new commits you do not have", "It pushes without checking anything", "It deletes the remote branch", "It pushes only one commit"], answer: 0, explain: "--force-with-lease is the safer force-push: it fails if the remote moved since you last fetched, so you cannot overwrite someone else's work by accident." },
    ]
  },
  {
    id: "git",
    lang: "Git",
    level: "extraordinary",
    title: "Git Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "Why should you never rebase commits you have already pushed?", options: ["Rebasing rewrites their hashes, so your teammates' copies of the history no longer match", "Rebasing deletes the commits", "Rebasing is not allowed on shared branches by Git", "Rebasing creates a merge conflict every time"], answer: 0, explain: "Rebase creates new commits with new hashes, so anyone who already pulled the old ones ends up with two copies of the same work." },
      { q: "You run git reset --hard HEAD~1 with an untracked file in the folder. What happens to it?", options: ["It is deleted", "Nothing — reset --hard only touches tracked files", "It is staged", "It is stashed"], answer: 1, explain: "reset --hard restores tracked files to the target commit, but untracked files are left completely alone." },
      { q: "What does git push origin :feature do?", options: ["It deletes the feature branch on the remote", "It pushes your feature branch", "It creates a branch called feature", "It downloads the feature branch"], answer: 0, explain: "Pushing an empty source before the colon deletes that branch on the remote." },
      { q: "What does git log -S \"password\" do?", options: ["It finds commits that changed how many times the word password appears", "It searches commit messages for the word password", "It shows only commits by the author password", "It lists files containing password"], answer: 0, explain: "-S is the pickaxe search: it finds commits where the count of that string in the code changed." },
      { q: "You run git fetch ../remote.git main, fetching from a folder path instead of a remote name. What is updated?", options: ["Only FETCH_HEAD — origin/main is not updated", "origin/main, but not FETCH_HEAD", "Your local main branch", "Both origin/main and your local main"], answer: 0, explain: "Fetching from a URL instead of a remote name records the result only in FETCH_HEAD; remote-tracking branches are updated only when you fetch from a named remote." },
    ]
  },
  {
    id: "html",
    lang: "HTML",
    level: "easy",
    title: "HTML Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "Which element is the root of every HTML document?", options: ["<html>", "<head>", "<body>", "<main>"], answer: 0, explain: "Every HTML document has one <html> element wrapping the head and the body." },
      { q: "What goes inside the <head> of a page?", options: ["The text and images visitors see", "Information about the page, like its title and links to stylesheets", "The navigation menu", "The page footer"], answer: 1, explain: "head holds metadata — the title, stylesheet links and meta tags — that is not shown on the page itself." },
      { q: "What does <br> do?", options: ["Starts a new paragraph", "Inserts a line break", "Makes text bold", "Draws a horizontal line"], answer: 1, explain: "br is a void element that breaks the current line." },
      { q: "What does target=\"_blank\" do on a link?", options: ["Opens the link in a new tab", "Downloads the linked file", "Hides the link", "Opens the link in the same tab"], answer: 0, explain: "target=_blank tells the browser to open the link in a new tab." },
      { q: "What does <a href=\"mailto:aryan@example.com\"> do when clicked?", options: ["Opens the user's email app to write to that address", "Opens a web page", "Downloads a file", "Shows the address on the page"], answer: 0, explain: "A mailto: link opens the email app with the address already filled in." },
    ]
  },
  {
    id: "html",
    lang: "HTML",
    level: "intermediate",
    title: "HTML Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What does <a href=\"#about\"> do?", options: ["Opens a page called about", "Jumps to the element with id=\"about\" on the same page", "Downloads the about section", "Creates a new page"], answer: 1, explain: "A link starting with # jumps to the element whose id matches the text after the #." },
      { q: "What does <input type=\"checkbox\"> let the user do?", options: ["Type a password", "Tick or untick a single option", "Pick one option from a group", "Choose a file to upload"], answer: 1, explain: "A checkbox is an on/off box the user can tick or untick." },
      { q: "Three <input type=\"radio\"> elements share the same name. How many can the user pick?", options: ["All three", "Only one", "None", "The first one only"], answer: 1, explain: "Radio buttons with the same name form one group, so only one can be selected at a time." },
      { q: "What does <tr> create inside a table?", options: ["A table cell", "A table row", "A table caption", "A table column"], answer: 1, explain: "tr is a table row, and it holds th or td cells." },
      { q: "What is the <main> element for?", options: ["The navigation links", "The main content of the page", "The sidebar", "The page footer"], answer: 1, explain: "main marks the central content of the page, and there should be only one per page." },
    ]
  },
  {
    id: "html",
    lang: "HTML",
    level: "hard",
    title: "HTML Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "When should you use <article>?", options: ["For any paragraph", "For a self-contained piece of content, like a blog post", "For the navigation menu", "For a sidebar"], answer: 1, explain: "article marks content that makes sense on its own, such as a blog post or a news story." },
      { q: "What does <aside> usually hold?", options: ["The main article", "Content related to the page, like a sidebar", "The page title", "A form"], answer: 1, explain: "aside marks content that is related but separate, such as a sidebar or a pull quote." },
      { q: "What does <td colspan=\"2\"> do?", options: ["Makes the cell twice as tall", "Makes the cell span two columns", "Makes the cell span two rows", "Hides the cell"], answer: 1, explain: "colspan stretches a cell across two columns; rowspan stretches it across rows." },
      { q: "What does <pre> do to the text inside it?", options: ["Makes it bold", "Keeps the spaces and line breaks exactly as written", "Hides it", "Centres it"], answer: 1, explain: "pre preserves whitespace and line breaks, which normal HTML collapses into single spaces." },
      { q: "What does <dl> create?", options: ["A bulleted list", "A description list of terms and their definitions", "A numbered list", "A dropdown list"], answer: 1, explain: "dl is a description list: dt holds a term and dd holds its definition." },
    ]
  },
  {
    id: "html",
    lang: "HTML",
    level: "pro",
    title: "HTML Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "A form uploads a file. Which enctype must it use?", options: ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain", "No enctype is needed"], answer: 1, explain: "File uploads need enctype=multipart/form-data so the file bytes travel in the request body." },
      { q: "What is submitted when the user picks <option value=\"in\">India</option>?", options: ["India", "in", "Both India and in", "Nothing"], answer: 1, explain: "The form submits the option's value attribute, not the text shown to the user." },
      { q: "What is the <picture> element for?", options: ["Showing a picture on the page", "Letting the browser pick a different image for different screen sizes", "Adding a caption to an image", "Playing a video"], answer: 1, explain: "picture holds several <source> images, and the browser picks the one that fits the screen." },
      { q: "What does srcset do on an <img>?", options: ["Sets the image title", "Gives the browser several sizes of the same image to choose from", "Makes the image a link", "Loads the image lazily"], answer: 1, explain: "srcset lists the same image at different widths so the browser can pick the best size for the screen." },
      { q: "What does a <template> element do?", options: ["Shows its content on the page", "Holds HTML that stays hidden until JavaScript clones it into the page", "Styles the page", "Creates a form"], answer: 1, explain: "The content of template is not rendered; JavaScript can clone it and insert it when needed." },
    ]
  },
  {
    id: "html",
    lang: "HTML",
    level: "extraordinary",
    title: "HTML Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "A form has <input type=\"checkbox\" name=\"news\"> and the user leaves it unchecked. What is submitted for news?", options: ["off", "false", "Nothing at all — unchecked boxes are not submitted", "An empty string"], answer: 2, explain: "An unchecked checkbox is not a successful control, so the browser sends nothing for that name." },
      { q: "Why add rel=\"noopener\" to a link with target=\"_blank\"?", options: ["It makes the link open faster", "It stops the new page from controlling your page through window.opener", "It hides the link from search engines", "It downloads the page instead"], answer: 1, explain: "Without noopener, the new page can reach your page with window.opener and change it; noopener blocks that." },
      { q: "What is the difference between <progress> and <meter>?", options: ["They are identical", "progress shows how much of a task is done; meter shows a measurement within a range", "meter shows task progress; progress shows a measurement", "progress is only for downloads"], answer: 1, explain: "progress is for a task that finishes, like an upload; meter is a gauge, like a battery level or a score out of 100." },
      { q: "What is the difference between <del> and <s>?", options: ["They are identical", "del marks text that was removed from the document; s marks text that is no longer correct", "s marks removed text; del marks incorrect text", "del makes text bold"], answer: 1, explain: "del means the text was deleted in an edit; s means the text is no longer accurate, like an old price." },
      { q: "Is <input type=text> valid HTML, with no quotes around text?", options: ["No — attribute values must always be quoted", "Yes — quotes are optional when the value has no spaces or special characters", "Only in HTML4", "Only for the type attribute"], answer: 1, explain: "Unquoted values are valid when they contain no spaces or characters like = or \"; quotes are still the safer habit." },
    ]
  },
  {
    id: "css",
    lang: "CSS",
    level: "easy",
    title: "CSS Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "Which selector targets the element with id=\"header\"?", options: [".header", "#header", "header", "*header"], answer: 1, explain: "A # before the name targets an id, so #header selects the element with id=\"header\"." },
      { q: "What does the * selector match?", options: ["Only the first element on the page", "Every element on the page", "Only elements with a class", "Only the body element"], answer: 1, explain: "The universal selector * matches every element on the page." },
      { q: "What does cursor: pointer do?", options: ["Makes the mouse pointer a hand over the element", "Makes the element clickable by itself", "Moves the element to the pointer", "Hides the mouse pointer"], answer: 0, explain: "cursor: pointer changes the mouse pointer to a hand, usually over links and buttons." },
      { q: "What does border-radius: 10px do?", options: ["Adds a 10px border", "Rounds the corners of the element", "Makes the element 10px wide", "Adds 10px of margin"], answer: 1, explain: "border-radius rounds the element's corners; a larger value makes them rounder." },
      { q: "Which property controls the space between lines of text?", options: ["letter-spacing", "line-height", "word-spacing", "text-indent"], answer: 1, explain: "line-height sets the height of each line of text, which controls the space between lines." },
    ]
  },
  {
    id: "css",
    lang: "CSS",
    level: "intermediate",
    title: "CSS Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "In a flex container with flex-direction: column, what does align-items: center do?", options: ["Centres the items vertically", "Centres the items horizontally", "Makes the items wrap onto a new line", "Stretches the items to full width"], answer: 1, explain: "In a column the cross axis is horizontal, so align-items centres items horizontally." },
      { q: "Which selector targets only paragraphs that are direct children of a div?", options: ["div p", "div > p", "div + p", "div ~ p"], answer: 1, explain: "The > combinator selects direct children only; div p would match paragraphs nested at any depth." },
      { q: "What does position: fixed do?", options: ["Positions the element against its nearest parent", "Keeps the element in the same place on screen while the page scrolls", "Removes the element from the page", "Makes the element stick only inside its parent"], answer: 1, explain: "A fixed element is positioned against the viewport, so it stays put while the page scrolls." },
      { q: "What is the difference between visibility: hidden and display: none?", options: ["visibility: hidden keeps the element's space on the page, display: none removes it entirely", "display: none keeps the space, visibility: hidden removes it", "They do exactly the same thing", "visibility: hidden deletes the element from the HTML"], answer: 0, explain: "visibility: hidden hides the element but its box still takes up space; display: none removes it from layout completely." },
      { q: "What does flex-wrap: wrap do?", options: ["Makes flex items shrink to fit on one line", "Lets flex items move onto a new line when they run out of space", "Centres the flex items", "Makes the container taller"], answer: 1, explain: "With flex-wrap: wrap, items that do not fit move onto a new line instead of squashing together." },
    ]
  },
  {
    id: "css",
    lang: "CSS",
    level: "hard",
    title: "CSS Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "Two stacked divs have margin-bottom: 30px and margin-top: 20px. How much space is between them?", options: ["50px", "30px — vertical margins collapse to the larger one", "20px", "10px"], answer: 1, explain: "Adjacent vertical margins collapse: the bigger margin wins, so the gap is 30px, not 50px." },
      { q: "Which selector matches every second list item?", options: ["li:nth-child(2n)", "li:nth-child(2)", "li:second", "li:even"], answer: 0, explain: ":nth-child(2n) matches the 2nd, 4th, 6th children and so on — every even one." },
      { q: "What does flex: 1 on a flex item do?", options: ["Makes the item 1px wide", "Lets the item grow to take an equal share of the free space", "Fixes the item width to 100%", "Hides the item"], answer: 1, explain: "flex: 1 is shorthand for flex-grow: 1, so the item grows to share the free space with its siblings." },
      { q: "Which declaration beats an inline style on the same element?", options: ["A rule with !important", "An ID selector", "A later rule in the stylesheet", "A class selector"], answer: 0, explain: "An author rule with !important beats even an inline style; without !important, the inline style wins." },
      { q: "What is needed for text-overflow: ellipsis to show \"...\" on clipped text?", options: ["white-space: nowrap, overflow: hidden and a width limit", "display: none and overflow: visible", "text-align: center and a font size", "position: absolute and z-index: 1"], answer: 0, explain: "Ellipsis only appears when the text is forced onto one line, clipped by overflow, and the box has a width to clip against." },
    ]
  },
  {
    id: "css",
    lang: "CSS",
    level: "pro",
    title: "CSS Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "In a flex row, what does margin-left: auto on the last item do?", options: ["Centres the item", "Pushes the item to the far right edge of the row", "Adds a fixed 10px margin", "Removes the item from the row"], answer: 1, explain: "In flexbox, auto margins absorb the free space, so margin-left: auto pushes the item to the far side." },
      { q: "What is the specificity of :is(.card, #main)?", options: ["A class — :is counts as one class", "An ID — :is takes the highest specificity of its arguments", "Zero — :is has no specificity", "Two classes"], answer: 1, explain: ":is() takes the specificity of its most specific argument, so #main inside makes it count as an ID selector." },
      { q: "One element has opacity: 0 and another has visibility: hidden. Which one still receives mouse clicks?", options: ["The opacity: 0 one — it is still rendered and clickable; visibility: hidden ignores pointer events", "The visibility: hidden one", "Neither of them", "Both of them"], answer: 0, explain: "opacity: 0 only makes the element transparent, so it still receives clicks; visibility: hidden removes it from hit-testing." },
      { q: "A parent has line-height: 150% and font-size: 20px. Its child has font-size: 10px. What is the child's line-height?", options: ["15px", "30px — the percentage is computed once on the parent (30px) and that value is inherited", "20px", "10px"], answer: 1, explain: "A percentage line-height is computed to a fixed length on the parent (150% of 20px is 30px) and the child inherits that 30px." },
      { q: "An absolutely positioned element has left: 10px, right: 10px and width: 100px on a left-to-right page. Which value is ignored?", options: ["left", "right — the box is over-constrained, so in left-to-right layout the right value is ignored", "width", "None — all three apply"], answer: 1, explain: "With left, width and right all set, the box is over-constrained, and in left-to-right layout the browser ignores right." },
    ]
  },
  {
    id: "css",
    lang: "CSS",
    level: "extraordinary",
    title: "CSS Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "Why must link styles be written in the order :link, :visited, :hover, :active (LVHA)?", options: ["Browsers refuse any other order", "All four have equal specificity, so a later rule wins — if :hover came first, :link would override it", ":hover must come last or links stop working", "It is only a convention with no effect"], answer: 1, explain: "The four pseudo-classes have the same specificity, so source order decides; LVHA keeps :hover and :active able to override :link and :visited." },
      { q: "A div contains an h2, then two paragraphs. Which paragraph does p:nth-child(2) match?", options: ["The second paragraph", "The first paragraph — it is the 2nd child of the div", "Both paragraphs", "Neither paragraph"], answer: 1, explain: ":nth-child counts all siblings, so the first paragraph is child number 2 (after the h2) and matches." },
      { q: "Which selector styles a card that contains an image?", options: [".card img", ".card:has(img)", ".card > img", ".card img:first-child"], answer: 1, explain: ":has() is the parent selector: .card:has(img) matches a card that contains an img anywhere inside it." },
      { q: "Two inline-block buttons have a small gap between them even with no margin set. What causes it?", options: ["The line break and spaces in the HTML between them render as a space", "The default button border", "The parent padding", "The gap property"], answer: 0, explain: "Whitespace between inline-block elements in the HTML renders as a space; removing it (or setting font-size: 0 on the parent) removes the gap." },
      { q: "Which of these does NOT create a new stacking context?", options: ["position: relative with z-index: 1", "opacity: 0.5", "transform: translateX(10px)", "position: relative with no z-index set"], answer: 3, explain: "A positioned element with z-index: auto does not create a stacking context, but opacity below 1, a transform and a z-index all do." },
    ]
  },
  {
    id: "react",
    lang: "React",
    level: "easy",
    title: "React Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "What is JSX?", options: ["JavaScript syntax that looks like HTML", "A CSS framework", "A database language", "A new programming language"], answer: 0, explain: "JSX lets you write HTML-like markup inside JavaScript; a build tool turns it into ordinary JavaScript calls." },
      { q: "What does createRoot(document.getElementById(\"root\")).render(<App />) do?", options: ["Creates a new component", "Mounts the App component into the page at the root element", "Downloads React from the internet", "Deletes the root element"], answer: 1, explain: "createRoot picks the DOM node and render mounts the App component tree inside it." },
      { q: "Why must a component name start with a capital letter?", options: ["So React treats it as a component instead of a plain HTML tag", "So the file loads faster", "So JSX compiles at all", "It does not matter at all"], answer: 0, explain: "React treats lowercase names like <div> as built-in HTML elements and capitalised names like <Button> as components." },
      { q: "Which hook gives a component its own state?", options: ["useState", "useEffect", "useRef", "useMemo"], answer: 0, explain: "useState returns the current value and a setter; useEffect is for side effects and useRef for mutable values or DOM nodes." },
      { q: "What is the virtual DOM?", options: ["A copy of the real DOM that React keeps in memory to work out the smallest set of changes", "A second browser window", "A database of components", "The HTML file on disk"], answer: 0, explain: "React compares its in-memory copy with the previous one and updates only the real DOM nodes that actually changed." },
    ]
  },
  {
    id: "react",
    lang: "React",
    level: "intermediate",
    title: "React Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "When does useEffect(() => {...}, [count]) run?", options: ["After the first render and after every render where count changed", "Only once, after the first render", "After every render", "Before the first render"], answer: 0, explain: "The dependency array [count] tells React to re-run the effect only when count changes (and once after the first render)." },
      { q: "What is the difference between props and state?", options: ["Props are passed in from a parent and read-only; state is owned by the component and can change", "They are the same thing", "State is passed in from a parent and props are owned by the component", "Props can change but state cannot"], answer: 0, explain: "Props flow down from a parent and must not be mutated; state lives inside the component and changes with its setter." },
      { q: "A list is rendered with no key prop at all. What does React do?", options: ["It crashes", "It warns in the console and falls back to using the item indexes", "It renders nothing", "It uses the item text as the key automatically"], answer: 1, explain: "React warns about the missing key and uses indexes as a fallback, which can mix up row state when the list changes." },
      { q: "What is an uncontrolled input?", options: ["An input whose value React does not manage — you read it with a ref when you need it", "An input with no value prop that React warns about", "An input that cannot be typed in", "An input inside a form"], answer: 0, explain: "An uncontrolled input keeps its own value in the DOM; you read it through a ref instead of syncing it to state." },
      { q: "What happens if a component calls setCount(count + 1) directly in its body during rendering?", options: ["It works fine", "It triggers another render, which calls setCount again — an infinite loop (React eventually throws \"Too many re-renders\")", "React ignores the call", "It throws a compile error"], answer: 1, explain: "Calling a setter during rendering schedules another render, which calls the setter again, so React loops until it throws its \"Too many re-renders\" error." },
    ]
  },
  {
    id: "react",
    lang: "React",
    level: "hard",
    title: "React Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "How do you focus a text input when a button is clicked, using a ref?", options: ["inputRef.current.focus() after attaching ref={inputRef} to the input", "setFocus(true) on the input", "document.getElementById inside the render", "input.focus = true"], answer: 0, explain: "Attach the ref to the input with ref={inputRef}, then call inputRef.current.focus() — .current holds the real DOM node." },
      { q: "What does wrapping a component in React.memo do?", options: ["It skips re-rendering the component when its props have not changed", "It stores the component in memory forever", "It prevents the component from ever updating", "It turns the component into a class"], answer: 0, explain: "memo compares the new props with the old ones and reuses the last render when they are unchanged." },
      { q: "When does a useEffect callback run relative to the browser painting the screen?", options: ["Before the paint", "After the paint — effects run after React has updated the screen", "During the paint", "Before the first render"], answer: 1, explain: "useEffect is deferred until after the browser paints, so it never blocks the user from seeing the update." },
      { q: "How can a deeply nested component read a value without it being passed down as props through every level?", options: ["Context — a Provider above it supplies the value and the component reads it with useContext", "Global variables only", "It cannot — props must pass through every level", "localStorage"], answer: 0, explain: "Context lets a Provider pass a value down the tree so any descendant can read it with useContext, skipping the middle components." },
      { q: "What does useMemo(() => expensiveCalc(a, b), [a, b]) do?", options: ["It runs the calculation once and reuses the result until a or b changes", "It runs the calculation on every render", "It stores the result in localStorage", "It delays the calculation by 1 second"], answer: 0, explain: "useMemo caches the returned value and only recomputes it when a dependency in the array changes." },
    ]
  },
  {
    id: "react",
    lang: "React",
    level: "pro",
    title: "React Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "When should you use useReducer instead of useState?", options: ["When state updates involve several related values or complex transitions, so one dispatch describes the change", "When you need state in a class component", "When state never changes", "When you want to avoid re-renders entirely"], answer: 0, explain: "useReducer centralises related updates in one reducer function, which is clearer than many separate useState calls for complex state." },
      { q: "What happens when a component throws an error during rendering and there is no error boundary?", options: ["The whole React tree unmounts", "React retries the render automatically", "Only that component disappears", "The error is ignored"], answer: 0, explain: "Without an error boundary to catch it, the error propagates and React unmounts the entire tree; a boundary is needed to show a fallback UI." },
      { q: "What does startTransition do?", options: ["It marks a state update as non-urgent so React can keep the UI responsive and interrupt it if needed", "It speeds up the update", "It delays the update by 1 second", "It prevents the update"], answer: 0, explain: "startTransition tells React the update can wait, so urgent updates like typing stay responsive while the transition renders in the background." },
      { q: "What does <Suspense fallback={<p>Loading...</p>}> do?", options: ["It shows the fallback while a lazy component or data is still loading, then swaps in the real content", "It delays rendering by 1 second", "It catches JavaScript errors", "It hides the component forever"], answer: 0, explain: "Suspense shows the fallback UI until the lazy component or suspended data is ready, then renders the real content." },
      { q: "What does useDeferredValue(value) do?", options: ["It returns a version of the value that React updates later, so urgent updates like typing stay responsive", "It delays state by exactly 1 second", "It memoizes a component", "It cancels re-renders"], answer: 0, explain: "useDeferredValue gives you a lagging copy of a value, so the urgent render happens first and the expensive one follows when React is free." },
    ]
  },
  {
    id: "react",
    lang: "React",
    level: "extraordinary",
    title: "React Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "A parent renders two identical <Counter /> components, then swaps their order in the JSX. What happens to each counter's state?", options: ["The state moves with each Counter", "The state stays with the position, so each position keeps its old count — the counters look swapped", "Both counters reset to zero", "React throws an error"], answer: 1, explain: "React preserves state by position in the tree, not by component identity, so swapping the order leaves each position's state where it was." },
      { q: "What is a callback ref?", options: ["A function passed as ref that React calls with the DOM node on mount and with null on unmount", "A ref that calls setState", "A hook for event callbacks", "A ref that only works in class components"], answer: 0, explain: "A callback ref is a function, not an object: React calls it with the DOM node when the element mounts and with null when it unmounts." },
      { q: "Why does React provide useSyncExternalStore for reading an external store?", options: ["So concurrent renders always read a consistent snapshot and never show torn (mixed old and new) values", "To make the store faster", "To replace useState", "To sync state with localStorage automatically"], answer: 0, explain: "An external store can change between renders, so useSyncExternalStore subscribes and forces a re-render from a consistent snapshot." },
      { q: "What does useId() return?", options: ["A stable unique id that is the same on the server and the client, for linking labels to inputs", "A random number on every render", "The component's key", "A UUID stored in state"], answer: 0, explain: "useId generates a unique id that stays the same across renders and matches between server and client rendering, so it is safe for accessibility attributes." },
      { q: "What does useCallback(() => save(id), [id]) return when the component re-renders with the same id?", options: ["A new function every time", "The same function reference as before, because the dependencies did not change", "undefined", "The result of calling save"], answer: 1, explain: "useCallback returns the cached function while its dependencies are unchanged, so memoized children receiving it do not re-render." },
    ]
  },
  {
    id: "dbms",
    lang: "DBMS",
    level: "easy",
    title: "DBMS Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "What does DBMS stand for?", options: ["Data Base Management System", "Data Binary Management Software", "Direct Backup Management System", "Distributed Basic Memory System"], answer: 0, explain: "DBMS stands for Database Management System — software that stores, organises and retrieves data." },
      { q: "Which SQL statement creates a new table?", options: ["MAKE TABLE", "CREATE TABLE", "NEW TABLE", "ADD TABLE"], answer: 1, explain: "CREATE TABLE is the DDL statement that defines a new table." },
      { q: "In a relation, what is a column also called?", options: ["A tuple", "A schema", "An attribute", "A domain"], answer: 2, explain: "Each column is an attribute; each row is a tuple." },
      { q: "Which SQL statement deletes a whole table, including its structure?", options: ["DELETE TABLE", "REMOVE TABLE", "DROP TABLE", "CLEAR TABLE"], answer: 2, explain: "DROP TABLE removes the table and its definition; DELETE only removes rows." },
      { q: "What is a database schema?", options: ["The data stored in the tables", "The structure of the database: its tables, columns, keys and relationships", "A backup copy of the database", "A single SQL query"], answer: 1, explain: "A schema is the blueprint of a database — what tables exist and how they are organised." },
    ]
  },
  {
    id: "dbms",
    lang: "DBMS",
    level: "intermediate",
    title: "DBMS Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What does DELETE FROM Students; do?", options: ["Deletes the Students table itself", "Deletes all rows from Students but keeps the table", "Deletes only the first row", "Deletes the whole database"], answer: 1, explain: "DELETE without WHERE removes every row; the table structure stays." },
      { q: "What is the difference between a primary key and a unique key?", options: ["A primary key can repeat, a unique key cannot", "A primary key can never be NULL, but a unique key can contain NULL", "A unique key can never be NULL, but a primary key can", "There is no difference"], answer: 1, explain: "A primary key is unique and never NULL; a unique key is unique but may hold NULL values." },
      { q: "What is a composite key?", options: ["A key made of two or more columns together", "A key that changes often", "A foreign key linking two tables", "A key stored in two databases"], answer: 0, explain: "A composite key uses several columns together to identify a row, for example (student_id, course_id)." },
      { q: "What does ROLLBACK do?", options: ["Makes the transaction permanent", "Undoes all changes made by the current transaction", "Deletes the transaction log", "Commits half of the transaction"], answer: 1, explain: "ROLLBACK undoes everything the transaction did since it began; COMMIT makes it permanent." },
      { q: "A candidate key that is not chosen as the primary key is called what?", options: ["An alternate key", "A superkey", "A foreign key", "A partial key"], answer: 0, explain: "Any candidate key not picked as the primary key is an alternate key." },
    ]
  },
  {
    id: "dbms",
    lang: "DBMS",
    level: "hard",
    title: "DBMS Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "Every relation in BCNF is also in 3NF, but a relation in 3NF is not always in BCNF. Why?", options: ["BCNF is weaker than 3NF", "BCNF also requires every determinant to be a superkey, which 3NF does not", "3NF forbids all redundancy and BCNF allows some", "BCNF only applies to tables with a single key"], answer: 1, explain: "3NF allows a non-key attribute to determine a prime attribute; BCNF forbids every FD whose left side is not a superkey." },
      { q: "T1 and T2 both read balance = 1000. T1 writes 1200 and commits; T2 writes 900 and commits, overwriting T1's change. What is this?", options: ["A dirty read", "A lost update", "A phantom read", "A deadlock"], answer: 1, explain: "T2's write overwrites T1's committed update, so T1's change is lost." },
      { q: "A schedule is conflict-serializable. What else is always true of it?", options: ["It is also view-serializable", "It is never view-serializable", "It must use strict two-phase locking", "It cannot contain any writes"], answer: 0, explain: "Every conflict-serializable schedule is view-serializable, but the reverse is not true — some view-serializable schedules are not conflict-serializable." },
      { q: "In a B-tree (not a B+ tree), where can data records live?", options: ["Only in the leaf nodes", "In internal nodes as well as leaf nodes", "Only in the root node", "Outside the tree, in a separate file"], answer: 1, explain: "A B-tree stores keys with their record pointers in every node; a B+ tree keeps data only in the leaves." },
      { q: "Enrolments.student_id is a foreign key to Students.id with ON DELETE SET NULL. What happens when a Students row is deleted?", options: ["The delete is rejected", "The matching Enrolments rows are deleted too", "student_id becomes NULL in the matching Enrolments rows", "The Students row is kept"], answer: 2, explain: "ON DELETE SET NULL keeps the referencing rows but clears their foreign key to NULL." },
    ]
  },
  {
    id: "dbms",
    lang: "DBMS",
    level: "pro",
    title: "DBMS Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "What is a cascadeless schedule?", options: ["A schedule with no transactions at all", "A schedule in which no transaction reads data written by an uncommitted transaction", "A schedule in which every transaction commits", "A schedule that uses no locks"], answer: 1, explain: "In a cascadeless schedule no transaction reads uncommitted data, so an abort can never force other transactions to abort." },
      { q: "T1 writes a value, T2 reads it, then T1 aborts. What must happen to T2?", options: ["T2 can commit normally", "T2 must also abort — a cascading rollback", "T2 must wait for T1 to restart", "T2's read is simply ignored"], answer: 1, explain: "T2 read data that no longer exists once T1 aborts, so T2 must roll back too." },
      { q: "What is a checkpoint in database recovery?", options: ["A backup of the whole database taken every hour", "A point where the DBMS flushes log records and dirty pages to disk, so recovery starts from there", "A lock placed on the whole database", "The moment a transaction commits"], answer: 1, explain: "At a checkpoint all log records and modified pages are written to stable storage, so recovery only needs to work forward from the last checkpoint." },
      { q: "What is the difference between a primary index and a secondary index?", options: ["A primary index is on the field the file is ordered by; a secondary index is on any other field", "A primary index is faster in every case", "A secondary index can only be built on a primary key", "There is no difference"], answer: 0, explain: "A primary index is built on the ordering key field of an ordered file; a secondary index can be built on any non-ordering field." },
      { q: "T1 reads row X, T2 updates and commits row X, then T1 reads row X again and gets a different value. What is this?", options: ["A dirty read", "A non-repeatable read", "A phantom read", "A lost update"], answer: 1, explain: "A non-repeatable read means the same row gives different values within one transaction because another transaction changed it." },
    ]
  },
  {
    id: "dbms",
    lang: "DBMS",
    level: "extraordinary",
    title: "DBMS Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "Relation R(A, B, C, D) has FDs AB -> C, C -> B, B -> D. Which set is a candidate key?", options: ["AB", "AD", "A", "D"], answer: 0, explain: "AB+ is {A, B, C, D}: AB gives C, C gives B and B gives D. AD+ is only {A, D}, A+ is {A} and D+ is {D}, so AB is the only candidate key." },
      { q: "A relation is in BCNF. Must it also be in 4NF?", options: ["Yes, BCNF is the strongest normal form", "No, BCNF checks only functional dependencies, so a multivalued dependency can still violate 4NF", "No, 4NF is weaker than BCNF", "Yes, but only if it has a single candidate key"], answer: 1, explain: "BCNF only restricts functional dependencies; 4NF additionally forbids non-trivial multivalued dependencies whose left side is not a superkey." },
      { q: "Schedule S: r1(A) w2(A) w1(A) r2(A) w1(B) r2(B) w2(B) w2(A). Is S conflict-serializable?", options: ["Yes, equivalent to T1 then T2", "No, but it is view-serializable, equivalent to T1 then T2", "No, and it is not view-serializable either", "Yes, equivalent to T2 then T1"], answer: 1, explain: "The precedence graph has a cycle T1 -> T2 -> T1, so S is not conflict-serializable; but every read reads from the same writer as in T1 then T2, and the final writes match, so it is view-serializable." },
      { q: "Which locking technique prevents phantom reads, where new rows appear in a range a transaction already read?", options: ["Locking single rows only", "Predicate locking — locking the condition (range) itself, not just existing rows", "Shared locks only", "No locking at all"], answer: 1, explain: "A predicate lock covers the whole condition, so no new row matching it can be inserted until the transaction ends." },
      { q: "In multi-granularity locking, what does an intention-shared (IS) lock on a table mean?", options: ["The whole table is locked for writing", "The transaction intends to take shared locks on some rows of the table", "No other transaction may read the table", "The table is locked until the database shuts down"], answer: 1, explain: "An IS lock signals that shared locks will be taken on finer units below, so conflicting exclusive locks on the whole table are blocked." },
    ]
  },
  {
    id: "os",
    lang: "Operating Systems",
    level: "easy",
    title: "Operating Systems Mock Test — Easy",
    minutes: 10,
    questions: [
      { q: "What is the kernel of an operating system?", options: ["The desktop wallpaper program", "The core of the OS that runs in privileged mode and manages the hardware", "A user application", "A file manager"], answer: 1, explain: "The kernel is the privileged core of the OS; it manages the CPU, memory, files and devices." },
      { q: "What is the difference between a program and a process?", options: ["A program is a file on disk; a process is a program in execution", "They are the same thing", "A process is a file; a program runs it", "A program uses memory, a process does not"], answer: 0, explain: "A program is passive code on disk; a process is that code running, with its own memory and state." },
      { q: "A process is waiting for a disk read to finish. Which state is it in?", options: ["Ready", "Running", "Waiting (blocked)", "Terminated"], answer: 2, explain: "A process waiting for I/O is in the waiting (blocked) state until the I/O completes." },
      { q: "What does the long-term (job) scheduler control?", options: ["Which process runs next on the CPU", "Which processes are admitted into the ready queue — the degree of multiprogramming", "How long a time quantum lasts", "Which page to evict from memory"], answer: 1, explain: "The long-term scheduler decides which jobs enter the system, controlling how many processes run at once." },
      { q: "What is spooling?", options: ["Storing jobs on disk so the I/O of one job overlaps the computation of another", "A way to speed up the CPU", "Deleting old files automatically", "Compressing the disk"], answer: 0, explain: "Spooling queues I/O work on disk (for example print jobs) so slow devices do not hold up the CPU." },
    ]
  },
  {
    id: "os",
    lang: "Operating Systems",
    level: "intermediate",
    title: "Operating Systems Mock Test — Intermediate",
    minutes: 10,
    questions: [
      { q: "What is response time in CPU scheduling?", options: ["The time from submission until the process finishes", "The time from submission until the first response is produced", "The time a process spends waiting for I/O", "The time of one context switch"], answer: 1, explain: "Response time measures how quickly a process first reacts, not when it completes." },
      { q: "What is the convoy effect?", options: ["Short processes finishing quickly", "Short processes stuck behind one long process under FCFS", "The CPU overheating under load", "Many processes arriving at the same time"], answer: 1, explain: "Under FCFS, one long job at the front delays every short job behind it — the convoy effect." },
      { q: "What is the main difference between a mutex and a binary semaphore?", options: ["There is no difference", "A mutex has ownership — only the thread that locked it may unlock it; a binary semaphore can be signalled by any process", "A mutex can be held by many processes at once", "A binary semaphore is faster in every case"], answer: 1, explain: "A mutex is owned by the thread that locked it; a binary semaphore has no owner and any process may signal it." },
      { q: "What is starvation in operating systems?", options: ["A process that waits indefinitely because others keep getting the resource first", "A process that uses too much memory", "A deadlock between two processes", "A process that crashes on start"], answer: 0, explain: "Starvation is indefinite waiting: higher-priority work keeps arriving ahead of the starving process." },
      { q: "What is demand paging?", options: ["Loading every page of a process at start-up", "Loading a page into memory only when it is first referenced", "Loading pages in alphabetical order", "Never loading pages from disk"], answer: 1, explain: "With demand paging, a page is loaded only when the process touches it; the first touch causes a page fault that loads it." },
    ]
  },
  {
    id: "os",
    lang: "Operating Systems",
    level: "hard",
    title: "Operating Systems Mock Test — Hard",
    minutes: 10,
    questions: [
      { q: "P1 (arrival 0, burst 6), P2 (arrival 2, burst 8), P3 (arrival 4, burst 7), P4 (arrival 5, burst 3) run under FCFS. What is the average turnaround time?", options: ["13.50", "12.50", "15.25", "7.50"], answer: 0, explain: "Completion times are 6, 14, 21 and 24, so turnarounds are 6, 12, 17 and 19, averaging 13.5." },
      { q: "For the same four processes, what is the average waiting time under non-preemptive SJF?", options: ["5.00", "7.50", "6.50", "8.75"], answer: 0, explain: "Order is P1, P4, P3, P2; waiting times are 0, 1, 5 and 14, averaging 5.0." },
      { q: "What is aging in CPU scheduling?", options: ["Making processes older so they use less CPU", "Gradually raising the priority of a waiting process so it cannot starve", "Killing processes that wait too long", "Lowering the priority of new processes"], answer: 1, explain: "Aging raises a waiting process's priority over time, so even the lowest-priority job eventually runs." },
      { q: "What is the difference between C-SCAN and C-LOOK disk scheduling?", options: ["C-LOOK goes to the disk end, C-SCAN does not", "C-LOOK only travels as far as the last request in each direction, while C-SCAN travels to the disk end", "C-LOOK serves requests in arrival order", "There is no difference"], answer: 1, explain: "C-LOOK is C-SCAN without the wasted travel to the disk end; it reverses at the last request instead." },
      { q: "What does the progress requirement of the critical-section problem say?", options: ["A process inside its critical section must leave within a time limit", "If no process is in the critical section, the choice of who enters next cannot be delayed by processes that do not want to enter", "Every waiting process must enter within a fixed number of turns", "Only one process may ever request the critical section"], answer: 1, explain: "Progress means the entry decision is made only by processes that want to enter, and it cannot be postponed forever; the fixed-number-of-turns rule is bounded waiting, a separate requirement." },
    ]
  },
  {
    id: "os",
    lang: "Operating Systems",
    level: "pro",
    title: "Operating Systems Mock Test — Pro",
    minutes: 10,
    questions: [
      { q: "P1 (burst 6), P2 (burst 4), P3 (burst 5), all arriving at 0, run under Round Robin with quantum 3. When does P2 finish?", options: ["13", "12", "15", "10"], answer: 0, explain: "Timeline: P1 0-3, P2 3-6, P3 6-9, P1 9-12, P2 12-13, so P2 finishes at 13." },
      { q: "What is the difference between preemptive and non-preemptive scheduling?", options: ["Preemptive scheduling never switches processes", "Preemptive scheduling can take the CPU away from a running process; non-preemptive lets it run until it finishes or blocks", "Non-preemptive scheduling is only for real-time systems", "There is no difference"], answer: 1, explain: "A preemptive scheduler can interrupt a running process (for example when its quantum ends); a non-preemptive one cannot." },
      { q: "In the bounded-buffer (producer-consumer) problem, what do the empty and full semaphores count?", options: ["Empty counts filled slots and full counts free slots", "Empty counts free slots and full counts filled slots", "Both count the total buffer size", "Empty counts producers and full counts consumers"], answer: 1, explain: "Empty starts at the buffer size and falls as items are added; full starts at 0 and rises as items are added." },
      { q: "Which page replacement algorithm never shows Belady's anomaly?", options: ["FIFO", "LRU", "Random replacement", "All of them can show it"], answer: 1, explain: "LRU is a stack algorithm, so giving it more frames can never increase its page faults; FIFO can." },
      { q: "What is the main difference between paging and segmentation?", options: ["Paging splits memory into fixed-size pages; segmentation splits it into variable-size logical units such as code, data and stack", "Segmentation uses fixed-size blocks and paging uses variable sizes", "Paging is for disks and segmentation is for memory", "There is no difference"], answer: 0, explain: "Paging divides memory into equal fixed pages; segmentation divides it by logical meaning, into units of different sizes." },
    ]
  },
  {
    id: "os",
    lang: "Operating Systems",
    level: "extraordinary",
    title: "Operating Systems Mock Test — Extraordinary",
    minutes: 10,
    questions: [
      { q: "TLB hit ratio is 90%, TLB access is 10 ns, memory access is 100 ns. What is the effective access time?", options: ["120 ns", "110 ns", "210 ns", "100 ns"], answer: 0, explain: "Hit costs 10 + 100 = 110 ns; miss costs 10 + 100 + 100 = 210 ns. EAT = 0.9 x 110 + 0.1 x 210 = 120 ns." },
      { q: "What is the difference between a page fault and a segmentation fault?", options: ["They are the same thing", "A page fault means the page is on disk and can be loaded; a segmentation fault means the process touched memory it is not allowed to access", "A segmentation fault can be fixed by loading a page", "A page fault always crashes the program"], answer: 1, explain: "A page fault is handled by loading the missing page; a segmentation fault is an illegal access and kills the process." },
      { q: "In the many-to-one thread model, all user threads map to a single kernel thread. If one user thread blocks on I/O, what happens?", options: ["Only that thread blocks", "The whole process blocks, because there is only one kernel thread", "Another kernel thread takes over automatically", "The process is killed"], answer: 1, explain: "With only one kernel thread, a blocking system call blocks it, so no user thread of the process can run." },
      { q: "What happens to a child process when its parent dies before the child finishes?", options: ["It is killed at once", "It becomes an orphan and is adopted by the init process", "It becomes a zombie forever", "It takes over its parent's pid"], answer: 1, explain: "An orphaned process is adopted by init (pid 1), which waits for it so it is reaped when it exits." },
      { q: "What is the difference between a hard link and a soft (symbolic) link?", options: ["A hard link is another directory entry pointing to the same inode; a soft link is a separate file holding the path of its target", "A soft link shares the inode; a hard link stores a path", "A hard link can point to a directory", "There is no difference"], answer: 0, explain: "A hard link is a second name for the same inode, so deleting one name leaves the file; a soft link is a small file containing a path, and it dangles if the target is deleted." },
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
