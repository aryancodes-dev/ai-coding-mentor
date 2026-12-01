/* AI Coding Mentor — Predict the Output Trainer data (v2).
   Every answer was VERIFIED by actually running the code
   (python3 / node / gcc / g++ / javac / sqlite3) and taking the real
   output as the correct option. Levels: easy, intermediate, hard,
   pro, extraordinary. A trainer question is unlocked when the
   previous level for that language is passed (see js/trainer.js).
   Count: 525 questions. */
const ACM_DATA_TRAINER = [
  {
    id: "py-easy-1",
    lang: "Python",
    level: "easy",
    code: "print(7 + 5)",
    question: "What is the output?",
    options: ["14", "11", "12", "13"],
    answer: 2,
    explain: "7 + 5 is 12."
  },
  {
    id: "py-easy-2",
    lang: "Python",
    level: "easy",
    code: "print(9 - 4)",
    question: "What is the output?",
    options: ["7", "4", "5", "6"],
    answer: 2,
    explain: "9 - 4 is 5."
  },
  {
    id: "py-easy-3",
    lang: "Python",
    level: "easy",
    code: "print(3 * 4)",
    question: "What is the output?",
    options: ["13", "11", "14", "12"],
    answer: 3,
    explain: "3 * 4 is 12."
  },
  {
    id: "py-easy-4",
    lang: "Python",
    level: "easy",
    code: "print(10 // 3)",
    question: "What is the output?",
    options: ["2", "3", "5", "4"],
    answer: 1,
    explain: "// is floor division: 10 // 3 is 3."
  },
  {
    id: "py-easy-5",
    lang: "Python",
    level: "easy",
    code: "print(10 % 3)",
    question: "What is the output?",
    options: ["2", "0", "1", "3"],
    answer: 2,
    explain: "% is the remainder: 10 % 3 is 1."
  },
  {
    id: "py-easy-6",
    lang: "Python",
    level: "easy",
    code: "print(2 ** 4)",
    question: "What is the output?",
    options: ["18", "17", "16", "15"],
    answer: 2,
    explain: "2 ** 4 means 2 to the power 4, which is 16."
  },
  {
    id: "py-easy-7",
    lang: "Python",
    level: "easy",
    code: "print(\"hi\" * 3)",
    question: "What is the output?",
    options: ["hihihi", "Rahul", "Aryan", "Priya"],
    answer: 0,
    explain: "Multiplying a string repeats it: \"hi\" * 3 is \"hihihi\"."
  },
  {
    id: "py-easy-8",
    lang: "Python",
    level: "easy",
    code: "print(len(\"coding\"))",
    question: "What is the output?",
    options: ["8", "7", "5", "6"],
    answer: 3,
    explain: "len counts characters: \"coding\" has 6 letters."
  },
  {
    id: "py-easy-9",
    lang: "Python",
    level: "easy",
    code: "x = [1, 2, 3]\nx.append(4)\nprint(len(x))",
    question: "What is the output?",
    options: ["3", "5", "4", "6"],
    answer: 2,
    explain: "append adds one item, so the list grows from 3 items to 4."
  },
  {
    id: "py-easy-10",
    lang: "Python",
    level: "easy",
    code: "x = [5, 9, 2]\nprint(max(x))",
    question: "What is the output?",
    options: ["11", "10", "9", "8"],
    answer: 2,
    explain: "max returns the largest item, 9."
  },
  {
    id: "py-easy-11",
    lang: "Python",
    level: "easy",
    code: "for i in range(4):\n    print(i, end=\" \")",
    question: "What is the output?",
    options: ["4 3 2 1", "1 2 3 4", "0 1 2 3 4", "0 1 2 3"],
    answer: 3,
    explain: "range(4) gives 0, 1, 2, 3."
  },
  {
    id: "py-easy-12",
    lang: "Python",
    level: "easy",
    code: "print(bool(0))",
    question: "What is the output?",
    options: ["False", "Priya", "Rahul", "Aryan"],
    answer: 0,
    explain: "0 is falsy in Python, so bool(0) is False."
  },
  {
    id: "py-easy-13",
    lang: "Python",
    level: "easy",
    code: "print(5 > 3 and 2 < 4)",
    question: "What is the output?",
    options: ["Priya", "Aryan", "Rahul", "True"],
    answer: 3,
    explain: "Both comparisons are true, and True and True is True."
  },
  {
    id: "py-easy-14",
    lang: "Python",
    level: "easy",
    code: "print(\"PYTHON\".lower())",
    question: "What is the output?",
    options: ["python", "PYTHON", "pYTHON", "Python"],
    answer: 0,
    explain: "lower() converts all letters to lowercase."
  },
  {
    id: "py-easy-15",
    lang: "Python",
    level: "easy",
    code: "a = 6\nb = a * 2\nprint(b)",
    question: "What is the output?",
    options: ["14", "11", "12", "13"],
    answer: 2,
    explain: "a is 6, so a * 2 is 12."
  },
  {
    id: "py-inter-1",
    lang: "Python",
    level: "intermediate",
    code: "nums = [3, 1, 4, 1, 5]\nprint(sorted(nums))",
    question: "What is the output?",
    options: ["[1, 1, 3, 4, 5]", "[3, 1, 4, 1, 5]", "Aryan", "[5, 4, 3, 1, 1]"],
    answer: 0,
    explain: "sorted returns a new list in ascending order."
  },
  {
    id: "py-inter-2",
    lang: "Python",
    level: "intermediate",
    code: "nums = [3, 1, 4, 1, 5]\nprint(sorted(nums, reverse=True))",
    question: "What is the output? (sorted, descending)",
    options: ["[1, 1, 3, 4, 5]", "[3, 1, 4, 1, 5]", "[5, 4, 3, 1, 1]", "[5, 4, 3, 1]"],
    answer: 2,
    explain: "sorted with reverse=True returns [5, 4, 3, 1, 1]."
  },
  {
    id: "py-inter-3",
    lang: "Python",
    level: "intermediate",
    code: "print([x * x for x in range(1, 5)])",
    question: "What is the output?",
    options: ["[2, 4, 6, 8]", "[1, 4, 9, 16]", "[1, 2, 3, 4]", "[1, 4, 9]"],
    answer: 1,
    explain: "The comprehension squares 1, 2, 3, 4 giving [1, 4, 9, 16]."
  },
  {
    id: "py-inter-4",
    lang: "Python",
    level: "intermediate",
    code: "print(\"hello world\".title())",
    question: "What is the output?",
    options: ["HELLO WORLD", "Hello World", "Hello world", "hello world"],
    answer: 1,
    explain: "title() capitalises the first letter of each word."
  },
  {
    id: "py-inter-5",
    lang: "Python",
    level: "intermediate",
    code: "d = {\"a\": 1, \"b\": 2}\nprint(d.get(\"c\", 0))",
    question: "What is the output?",
    options: ["2", "1", "-1", "0"],
    answer: 3,
    explain: ".get with a default returns 0 when the key is missing."
  },
  {
    id: "py-inter-6",
    lang: "Python",
    level: "intermediate",
    code: "total = 0\nfor i in range(1, 6):\n    if i % 2 == 0:\n        total += i\nprint(total)",
    question: "What is the output?",
    options: ["5", "6", "8", "7"],
    answer: 1,
    explain: "The even numbers 2 and 4 are added: 2 + 4 = 6."
  },
  {
    id: "py-inter-7",
    lang: "Python",
    level: "intermediate",
    code: "print(\", \".join([\"a\", \"b\", \"c\"]))",
    question: "What is the output?",
    options: ["a, b, c", "a b c", "a,b,c", "abc"],
    answer: 0,
    explain: "join connects the items with \", \" between them."
  },
  {
    id: "py-inter-8",
    lang: "Python",
    level: "intermediate",
    code: "x = 10\nx += 5\nx -= 3\nprint(x)",
    question: "What is the output?",
    options: ["11", "14", "13", "12"],
    answer: 3,
    explain: "10 + 5 is 15, then 15 - 3 is 12."
  },
  {
    id: "py-inter-9",
    lang: "Python",
    level: "intermediate",
    code: "print(15 // 4 * 2)",
    question: "What is the output?",
    options: ["6", "7", "8", "5"],
    answer: 0,
    explain: "// and * have the same precedence and run left to right: 15 // 4 is 3, then 3 * 2 is 6."
  },
  {
    id: "py-inter-10",
    lang: "Python",
    level: "intermediate",
    code: "s = \"banana\"\nprint(s.count(\"a\"))",
    question: "What is the output?",
    options: ["3", "5", "2", "4"],
    answer: 0,
    explain: "\"banana\" contains the letter a three times."
  },
  {
    id: "py-inter-11",
    lang: "Python",
    level: "intermediate",
    code: "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))",
    question: "What is the output?",
    options: ["3", "4", "6", "5"],
    answer: 1,
    explain: "b is the same list as a, so appending through b also grows a to 4 items."
  },
  {
    id: "py-inter-12",
    lang: "Python",
    level: "intermediate",
    code: "print(list(range(2, 9, 3)))",
    question: "What is the output?",
    options: ["Aryan", "[2, 5, 8]", "[3, 6, 9]", "[2, 3, 4, 5, 6, 7, 8]"],
    answer: 1,
    explain: "range(2, 9, 3) steps by 3 from 2: 2, 5, 8."
  },
  {
    id: "py-inter-13",
    lang: "Python",
    level: "intermediate",
    code: "def add(a, b=10):\n    return a + b\nprint(add(5))",
    question: "What is the output?",
    options: ["14", "17", "16", "15"],
    answer: 3,
    explain: "b defaults to 10, so add(5) returns 5 + 10 = 15."
  },
  {
    id: "py-inter-14",
    lang: "Python",
    level: "intermediate",
    code: "print(\"abc\" in \"abcdef\")",
    question: "What is the output?",
    options: ["Priya", "True", "Rahul", "Aryan"],
    answer: 1,
    explain: "\"abc\" is a substring of \"abcdef\", so in is True."
  },
  {
    id: "py-inter-15",
    lang: "Python",
    level: "intermediate",
    code: "nums = [5, 2, 8, 1]\nnums.sort(reverse=True)\nprint(nums)",
    question: "What is the output?",
    options: ["Aryan", "[5, 2, 8, 1]", "[1, 2, 5, 8]", "[8, 5, 2, 1]"],
    answer: 3,
    explain: "sort with reverse=True orders the list from largest to smallest."
  },
  {
    id: "py-hard-1",
    lang: "Python",
    level: "hard",
    code: "def fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)\nprint(fact(5))",
    question: "What is the output?",
    options: ["120", "121", "119", "122"],
    answer: 0,
    explain: "fact(5) is 5 * 4 * 3 * 2 * 1 = 120."
  },
  {
    id: "py-hard-2",
    lang: "Python",
    level: "hard",
    code: "print([x for x in range(10) if x % 3 == 0])",
    question: "What is the output?",
    options: ["[3, 6, 9]", "[0, 3, 6, 9]", "[0, 3, 6, 9, 12]", "[0, 3, 6]"],
    answer: 1,
    explain: "Numbers below 10 divisible by 3 are 0, 3, 6, 9."
  },
  {
    id: "py-hard-3",
    lang: "Python",
    level: "hard",
    code: "print(sum(x * x for x in range(1, 5)))",
    question: "What is the output?",
    options: ["32", "29", "30", "31"],
    answer: 2,
    explain: "1 + 4 + 9 + 16 = 30."
  },
  {
    id: "py-hard-4",
    lang: "Python",
    level: "hard",
    code: "a = [1, 2, 3]\nprint(a * 2)",
    question: "What is the output?",
    options: ["[2, 4, 6]", "Aryan", "[1, 2, 3]", "[1, 2, 3, 1, 2, 3]"],
    answer: 3,
    explain: "Multiplying a list repeats its items: [1, 2, 3, 1, 2, 3]."
  },
  {
    id: "py-hard-5",
    lang: "Python",
    level: "hard",
    code: "print(2 ** 3 ** 2)",
    question: "What is the output?",
    options: ["511", "512", "513", "514"],
    answer: 1,
    explain: "** is right-associative: 3 ** 2 is 9, then 2 ** 9 is 512."
  },
  {
    id: "py-hard-6",
    lang: "Python",
    level: "hard",
    code: "x = 5\ndef f():\n    x = 9\n    return x\nprint(f(), x)",
    question: "What is the output?",
    options: ["9 5", "9 9", "5 5", "5 9"],
    answer: 0,
    explain: "The x inside f is local (9); the global x stays 5."
  },
  {
    id: "py-hard-7",
    lang: "Python",
    level: "hard",
    code: "print(\"a,b,c\".split(\",\"))",
    question: "What is the output?",
    options: ["[\"a\", \"b\", \"c\"]", "a,b,c", "['a', 'b', 'c']", "['a,b,c']"],
    answer: 2,
    explain: "split(\",\") breaks the string at each comma."
  },
  {
    id: "py-hard-8",
    lang: "Python",
    level: "hard",
    code: "nums = [4, 2, 9, 1]\nprint(min(nums), max(nums))",
    question: "What is the output?",
    options: ["4 9", "1 9", "Aryan", "9 1"],
    answer: 1,
    explain: "The smallest is 1 and the largest is 9."
  },
  {
    id: "py-hard-9",
    lang: "Python",
    level: "hard",
    code: "print(len({1, 2, 2, 3, 3, 3}))",
    question: "What is the output?",
    options: ["3", "2", "5", "4"],
    answer: 0,
    explain: "A set keeps only unique values: {1, 2, 3} has 3 items."
  },
  {
    id: "py-hard-10",
    lang: "Python",
    level: "hard",
    code: "s = \"hello\"\nprint(s[1] + s[-1])",
    question: "What is the output?",
    options: ["eo", "Aryan", "ho", "el"],
    answer: 0,
    explain: "s[1] is 'e' and s[-1] is 'o', so the result is \"eo\"."
  },
  {
    id: "py-hard-11",
    lang: "Python",
    level: "hard",
    code: "for i in range(3):\n    print(i)\nelse:\n    print(\"done\")",
    question: "What is the output? (for...else)",
    options: ["0\n1\n2\ndone", "done", "0\n1\n2\n3", "0\n1\n2"],
    answer: 0,
    explain: "The loop finishes normally, so the else runs and prints done after 0, 1, 2."
  },
  {
    id: "py-hard-12",
    lang: "Python",
    level: "hard",
    code: "print(10 / 4)",
    question: "What is the output?",
    options: ["3", "2", "Aryan", "2.5"],
    answer: 3,
    explain: "Division with / always gives a float: 10 / 4 is 2.5."
  },
  {
    id: "py-hard-13",
    lang: "Python",
    level: "hard",
    code: "print(7 % 3 + 1)",
    question: "What is the output?",
    options: ["1", "4", "3", "2"],
    answer: 3,
    explain: "% runs before +: 7 % 3 is 1, then 1 + 1 is 2."
  },
  {
    id: "py-hard-14",
    lang: "Python",
    level: "hard",
    code: "d = {\"x\": 5}\nd[\"y\"] = d[\"x\"] + 1\nprint(d[\"y\"])",
    question: "What is the output?",
    options: ["6", "7", "8", "5"],
    answer: 0,
    explain: "d[\"x\"] is 5, so d[\"y\"] becomes 6."
  },
  {
    id: "py-hard-15",
    lang: "Python",
    level: "hard",
    code: "print(sorted(\"cab\"))",
    question: "What is the output?",
    options: ["Aryan", "['a', 'b', 'c']", "cab", "abc"],
    answer: 1,
    explain: "sorted on a string returns a sorted list of its characters."
  },
  {
    id: "py-pro-1",
    lang: "Python",
    level: "pro",
    code: "print(0.1 + 0.2)",
    question: "What is the output?",
    options: ["0.30000000000000004", "0.3", "Aryan", "0.3000000000000004"],
    answer: 0,
    explain: "Binary floating point cannot represent 0.1 exactly, so 0.1 + 0.2 is 0.30000000000000004."
  },
  {
    id: "py-pro-2",
    lang: "Python",
    level: "pro",
    code: "x = []\nprint(x == False, bool(x) == False)",
    question: "What is the output?",
    options: ["True True", "False False", "False True", "Aryan"],
    answer: 2,
    explain: "[] == False is False (different types, no equality), but bool([]) is False so bool([]) == False is True."
  },
  {
    id: "py-pro-3",
    lang: "Python",
    level: "pro",
    code: "a = b = []\na.append(1)\nprint(b)",
    question: "What is the output?",
    options: ["[1]", "Aryan", "[1, 1]", "[]"],
    answer: 0,
    explain: "a and b are the same list object, so appending through a shows up in b."
  },
  {
    id: "py-pro-4",
    lang: "Python",
    level: "pro",
    code: "print([1, 2, 3] == [1, 2, 3], [1, 2] is [1, 2])",
    question: "What is the output?",
    options: ["Aryan", "False False", "True True", "True False"],
    answer: 3,
    explain: "== compares values (True); is compares identity and the two lists are different objects (False)."
  },
  {
    id: "py-pro-5",
    lang: "Python",
    level: "pro",
    code: "def f(x, items=[]):\n    items.append(x)\n    return items\nprint(f(1))\nprint(f(2))",
    question: "What is the output?",
    options: ["[1]\n[1, 2]", "[2]\n[1, 2]", "[1]\n[2]", "[1, 2]\n[1, 2]"],
    answer: 0,
    explain: "The default list is created once and shared between calls, so the second call returns [1, 2]."
  },
  {
    id: "py-pro-6",
    lang: "Python",
    level: "pro",
    code: "print(1 < 2 < 3, 3 > 2 > 1)",
    question: "What is the output?",
    options: ["True True", "Aryan", "True False", "False True"],
    answer: 0,
    explain: "Python chains comparisons: 1 < 2 and 2 < 3 are both true."
  },
  {
    id: "py-pro-7",
    lang: "Python",
    level: "pro",
    code: "print(sum([True, True, False, True]))",
    question: "What is the output?",
    options: ["3", "2", "4", "5"],
    answer: 0,
    explain: "True counts as 1 and False as 0, so the sum is 3."
  },
  {
    id: "py-pro-8",
    lang: "Python",
    level: "pro",
    code: "x = 5\nprint(x if x > 3 else 0, x if x < 3 else 9)",
    question: "What is the output?",
    options: ["Aryan", "5 0", "5 9", "0 9"],
    answer: 2,
    explain: "x is 5, which is > 3 (so 5) and not < 3 (so 9)."
  },
  {
    id: "py-pro-9",
    lang: "Python",
    level: "pro",
    code: "print(list(map(lambda n: n * 2, [1, 2, 3])))",
    question: "What is the output?",
    options: ["[1, 2, 3]", "Aryan", "[2, 3, 4]", "[2, 4, 6]"],
    answer: 3,
    explain: "map applies the lambda to each item, doubling them."
  },
  {
    id: "py-pro-10",
    lang: "Python",
    level: "pro",
    code: "print(list(filter(lambda n: n % 2 == 0, range(1, 8))))",
    question: "What is the output?",
    options: ["[2, 4, 6]", "Aryan", "[1, 3, 5, 7]", "[2, 4, 6, 8]"],
    answer: 0,
    explain: "filter keeps the even numbers from 1 to 7: 2, 4, 6."
  },
  {
    id: "py-pro-11",
    lang: "Python",
    level: "pro",
    code: "a = [3, 1, 2]\nprint(sorted(a, key=lambda n: -n))",
    question: "What is the output?",
    options: ["[1, 2, 3]", "Aryan", "[3, 1, 2]", "[3, 2, 1]"],
    answer: 3,
    explain: "Sorting by -n puts the largest first: [3, 2, 1]."
  },
  {
    id: "py-pro-12",
    lang: "Python",
    level: "pro",
    code: "print(any([False, False, True]), all([True, True, False]))",
    question: "What is the output?",
    options: ["True False", "False False", "True True", "Aryan"],
    answer: 0,
    explain: "any is True if one item is true; all is False if any item is false."
  },
  {
    id: "py-pro-13",
    lang: "Python",
    level: "pro",
    code: "x = 10\nx = x + 1 if x > 5 else x - 1\nprint(x)",
    question: "What is the output?",
    options: ["10", "12", "11", "13"],
    answer: 2,
    explain: "x is 10, which is > 5, so x becomes 11."
  },
  {
    id: "py-pro-14",
    lang: "Python",
    level: "pro",
    code: "print(\"Python\"[0:6:2])",
    question: "What is the output?",
    options: ["Aryan", "yhn", "Pto", "Pyt"],
    answer: 2,
    explain: "Slicing with step 2 takes characters at index 0, 2, 4: P, t, o."
  },
  {
    id: "py-pro-15",
    lang: "Python",
    level: "pro",
    code: "print(max(\"banana\", \"apple\", \"cherry\"))",
    question: "What is the output?",
    options: ["apple", "banana", "Aryan", "cherry"],
    answer: 3,
    explain: "max compares strings alphabetically: cherry is the largest."
  },
  {
    id: "py-extra-1",
    lang: "Python",
    level: "extraordinary",
    code: "print(2 * 3 + 4 * 5)",
    question: "What is the output?",
    options: ["26", "27", "25", "28"],
    answer: 0,
    explain: "* runs before +: 6 + 20 = 26."
  },
  {
    id: "py-extra-2",
    lang: "Python",
    level: "extraordinary",
    code: "print(-2 ** 2)",
    question: "What is the output?",
    options: ["2", "-4", "4", "Aryan"],
    answer: 1,
    explain: "** binds tighter than unary minus: -(2 ** 2) is -4."
  },
  {
    id: "py-extra-3",
    lang: "Python",
    level: "extraordinary",
    code: "print(5 // 2, -5 // 2)",
    question: "What is the output?",
    options: ["Aryan", "2 -2", "2 -3", "2.5 -2.5"],
    answer: 2,
    explain: "Floor division rounds down: 5 // 2 is 2, and -5 // 2 is -3, not -2."
  },
  {
    id: "py-extra-4",
    lang: "Python",
    level: "extraordinary",
    code: "a = [1, 2]\na = a + [3]\nprint(a)",
    question: "What is the output?",
    options: ["[1, 2, 3]", "Aryan", "[1, 2, [3]]", "[1, 2]"],
    answer: 0,
    explain: "a + [3] makes a new list [1, 2, 3]."
  },
  {
    id: "py-extra-5",
    lang: "Python",
    level: "extraordinary",
    code: "print(len(\"a\\nb\"))",
    question: "What is the output?",
    options: ["2", "4", "Aryan", "3"],
    answer: 3,
    explain: "\\n is one newline character, so the string has 3 characters."
  },
  {
    id: "py-extra-6",
    lang: "Python",
    level: "extraordinary",
    code: "x = 1, 2, 3\nprint(x)",
    question: "What is the output?",
    options: ["Aryan", "1 2 3", "(1, 2, 3)", "[1, 2, 3]"],
    answer: 2,
    explain: "1, 2, 3 without brackets is a tuple: (1, 2, 3)."
  },
  {
    id: "py-extra-7",
    lang: "Python",
    level: "extraordinary",
    code: "print(10 % -3, -10 % 3)",
    question: "What is the output?",
    options: ["1 2", "-2 2", "Aryan", "1 -1"],
    answer: 1,
    explain: "Python's % takes the sign of the divisor: 10 % -3 is -2 and -10 % 3 is 2."
  },
  {
    id: "py-extra-8",
    lang: "Python",
    level: "extraordinary",
    code: "print(bool(\"False\"), bool(\"\"))",
    question: "What is the output?",
    options: ["True True", "False False", "Aryan", "True False"],
    answer: 3,
    explain: "Any non-empty string is truthy — even \"False\" — while \"\" is falsy."
  },
  {
    id: "py-extra-9",
    lang: "Python",
    level: "extraordinary",
    code: "nums = [1, 2, 3]\nprint(nums[10:] if len(nums) < 5 else nums[:1])",
    question: "What is the output?",
    options: ["Aryan", "[1]", "[]", "[1, 2, 3]"],
    answer: 2,
    explain: "len is 3 < 5, so nums[10:] is taken — slicing past the end gives an empty list."
  },
  {
    id: "py-extra-10",
    lang: "Python",
    level: "extraordinary",
    code: "print(3 * \"ab\" + \"c\")",
    question: "What is the output?",
    options: ["ababab", "abcabcabc", "Aryan", "abababc"],
    answer: 3,
    explain: "\"ab\" repeated 3 times is \"ababab\", then + \"c\" gives \"abababc\"."
  },
  {
    id: "py-extra-11",
    lang: "Python",
    level: "extraordinary",
    code: "def g():\n    yield 1\n    yield 2\nprint(list(g()))",
    question: "What is the output?",
    options: ["[1, 2]", "Aryan", "generator", "1 2"],
    answer: 0,
    explain: "A generator function returns a generator; list() collects its yields: [1, 2]."
  },
  {
    id: "py-extra-12",
    lang: "Python",
    level: "extraordinary",
    code: "print([i for i in range(5) if i != 2])",
    question: "What is the output?",
    options: ["[0, 1, 2, 3, 4]", "Aryan", "[0, 1, 3, 4]", "[1, 3, 4]"],
    answer: 2,
    explain: "The comprehension keeps every number except 2."
  },
  {
    id: "py-extra-13",
    lang: "Python",
    level: "extraordinary",
    code: "print(1 == True, 0 == False, 2 == True)",
    question: "What is the output?",
    options: ["True True True", "False False False", "Aryan", "True True False"],
    answer: 3,
    explain: "True is 1 and False is 0, so 1 == True and 0 == False are True, but 2 == True is False."
  },
  {
    id: "py-extra-14",
    lang: "Python",
    level: "extraordinary",
    code: "print(\"2\" + \"2\" * 2)",
    question: "What is the output?",
    options: ["44", "222", "Aryan", "22"],
    answer: 1,
    explain: "* runs before +: \"2\" * 2 is \"22\", then \"2\" + \"22\" is \"222\"."
  },
  {
    id: "py-extra-15",
    lang: "Python",
    level: "extraordinary",
    code: "try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    x = 99\nprint(x)",
    question: "What is the output?",
    options: ["98", "99", "101", "100"],
    answer: 1,
    explain: "Dividing by zero raises ZeroDivisionError, which the except catches and sets x to 99."
  },
  {
    id: "c-easy-1",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int a = 6, b = 4;\n    printf(\"%d\", a + b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["10", "11", "12", "9"],
    answer: 0,
    explain: "6 + 4 is 10."
  },
  {
    id: "c-easy-2",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int a = 9, b = 4;\n    printf(\"%d\", a - b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["7", "4", "6", "5"],
    answer: 3,
    explain: "9 - 4 is 5."
  },
  {
    id: "c-easy-3",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int a = 3, b = 5;\n    printf(\"%d\", a * b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["14", "17", "15", "16"],
    answer: 2,
    explain: "3 * 5 is 15."
  },
  {
    id: "c-easy-4",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int a = 7, b = 2;\n    printf(\"%d\", a / b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["4", "3", "5", "2"],
    answer: 1,
    explain: "Integer division: 7 / 2 truncates to 3."
  },
  {
    id: "c-easy-5",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int a = 7, b = 2;\n    printf(\"%d\", a % b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["1", "3", "0", "2"],
    answer: 0,
    explain: "7 divided by 2 leaves remainder 1."
  },
  {
    id: "c-easy-6",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int x = 5;\n    x++;\n    printf(\"%d\", x);\n    return 0;\n}",
    question: "What is the output?",
    options: ["8", "6", "5", "7"],
    answer: 1,
    explain: "x++ adds 1, so x becomes 6."
  },
  {
    id: "c-easy-7",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int x = 5;\n    printf(\"%d\", x++);\n    return 0;\n}",
    question: "What is the output?",
    options: ["7", "4", "5", "6"],
    answer: 2,
    explain: "Post-increment prints the old value 5, then x becomes 6."
  },
  {
    id: "c-easy-8",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int x = 5;\n    printf(\"%d\", ++x);\n    return 0;\n}",
    question: "What is the output?",
    options: ["6", "5", "7", "8"],
    answer: 0,
    explain: "Pre-increment adds 1 first, so 6 is printed."
  },
  {
    id: "c-easy-9",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    char c = 'A';\n    printf(\"%c\", c + 1);\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "C", "A", "B"],
    answer: 3,
    explain: "'A' is 65, so c + 1 is 66, which is the character 'B'."
  },
  {
    id: "c-easy-10",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int a = 10;\n    printf(\"%d\", a > 5);\n    return 0;\n}",
    question: "What is the output?",
    options: ["1", "2", "3", "0"],
    answer: 0,
    explain: "A true comparison is 1 in C."
  },
  {
    id: "c-easy-11",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int a = 10;\n    printf(\"%d\", a < 5);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "-1", "1", "2"],
    answer: 0,
    explain: "A false comparison is 0 in C."
  },
  {
    id: "c-easy-12",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    printf(\"%d\", 2 + 3 * 4);\n    return 0;\n}",
    question: "What is the output?",
    options: ["16", "13", "15", "14"],
    answer: 3,
    explain: "* runs before +: 2 + 12 is 14."
  },
  {
    id: "c-easy-13",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int arr[3] = {4, 7, 9};\n    printf(\"%d\", arr[1]);\n    return 0;\n}",
    question: "What is the output?",
    options: ["7", "6", "8", "9"],
    answer: 0,
    explain: "arr[1] is the second element, 7."
  },
  {
    id: "c-easy-14",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    int arr[3] = {4, 7, 9};\n    printf(\"%d\", arr[0] + arr[2]);\n    return 0;\n}",
    question: "What is the output?",
    options: ["15", "13", "12", "14"],
    answer: 1,
    explain: "arr[0] is 4 and arr[2] is 9, so the sum is 13."
  },
  {
    id: "c-easy-15",
    lang: "C",
    level: "easy",
    code: "#include <stdio.h>\nint main() {\n    float f = 3.5f;\n    printf(\"%.1f\", f);\n    return 0;\n}",
    question: "What is the output?",
    options: ["4", "3", "3.5", "Aryan"],
    answer: 2,
    explain: "%.1f prints one decimal place: 3.5."
  },
  {
    id: "c-inter-1",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int n = 6;\n    if (n % 2 == 0) printf(\"even\");\n    else printf(\"odd\");\n    return 0;\n}",
    question: "What is the output?",
    options: ["even", "Aryan", "6", "odd"],
    answer: 0,
    explain: "6 % 2 is 0, so the if branch prints even."
  },
  {
    id: "c-inter-2",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int n = 7;\n    if (n % 2 == 0) printf(\"even\");\n    else printf(\"odd\");\n    return 0;\n}",
    question: "What is the output?",
    options: ["odd", "Aryan", "7", "even"],
    answer: 0,
    explain: "7 % 2 is 1, so the else branch prints odd."
  },
  {
    id: "c-inter-3",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 4; i++) total += i;\n    printf(\"%d\", total);\n    return 0;\n}",
    question: "What is the output?",
    options: ["9", "11", "10", "12"],
    answer: 2,
    explain: "1 + 2 + 3 + 4 is 10."
  },
  {
    id: "c-inter-4",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int i = 0;\n    while (i < 3) { printf(\"%d\", i); i++; }\n    return 0;\n}",
    question: "What is the output?",
    options: ["123", "0 1 2", "012", "Aryan"],
    answer: 2,
    explain: "The loop prints i for 0, 1, 2 with no spaces."
  },
  {
    id: "c-inter-5",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int a = 5, b = 10;\n    printf(\"%d\", a > b ? a : b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["12", "10", "9", "11"],
    answer: 1,
    explain: "a is not greater than b, so the ternary gives b, 10."
  },
  {
    id: "c-inter-6",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int x = 12;\n    printf(\"%d\", x / 5 * 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["4", "6", "5", "3"],
    answer: 0,
    explain: "/ and * run left to right: 12 / 5 is 2, then 2 * 2 is 4."
  },
  {
    id: "c-inter-7",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int a = 3;\n    a += 4;\n    a *= 2;\n    printf(\"%d\", a);\n    return 0;\n}",
    question: "What is the output?",
    options: ["16", "15", "13", "14"],
    answer: 3,
    explain: "a becomes 7, then 7 * 2 is 14."
  },
  {
    id: "c-inter-8",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    char s[] = \"hello\";\n    printf(\"%d\", (int)sizeof(s));\n    return 0;\n}",
    question: "What is the output?",
    options: ["4", "6", "5", "Aryan"],
    answer: 1,
    explain: "The string \"hello\" plus its null terminator is 6 bytes."
  },
  {
    id: "c-inter-9",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int a = 8, b = 3;\n    printf(\"%d %d\", a % b, a / b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "2 2", "3 2", "2 3"],
    answer: 1,
    explain: "8 % 3 is 2 and 8 / 3 is 2."
  },
  {
    id: "c-inter-10",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int n = 5;\n    int f = 1;\n    for (int i = 2; i <= n; i++) f *= i;\n    printf(\"%d\", f);\n    return 0;\n}",
    question: "What is the output?",
    options: ["119", "122", "120", "121"],
    answer: 2,
    explain: "5! is 2 * 3 * 4 * 5 = 120."
  },
  {
    id: "c-inter-11",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int x = 0;\n    if (x) printf(\"yes\"); else printf(\"no\");\n    return 0;\n}",
    question: "What is the output?",
    options: ["yes", "no", "Aryan", "0"],
    answer: 1,
    explain: "0 is false in C, so the else branch prints no."
  },
  {
    id: "c-inter-12",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int a = 1, b = 2, c = 3;\n    printf(\"%d\", a + b * c);\n    return 0;\n}",
    question: "What is the output?",
    options: ["9", "7", "6", "8"],
    answer: 1,
    explain: "* runs before +: 1 + 6 is 7."
  },
  {
    id: "c-inter-13",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    int arr[4] = {2, 4, 6, 8};\n    int s = 0;\n    for (int i = 0; i < 4; i++) s += arr[i];\n    printf(\"%d\", s);\n    return 0;\n}",
    question: "What is the output?",
    options: ["21", "22", "20", "19"],
    answer: 2,
    explain: "2 + 4 + 6 + 8 is 20."
  },
  {
    id: "c-inter-14",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    printf(\"%d\", 10 > 5 && 3 < 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["2", "1", "-1", "0"],
    answer: 3,
    explain: "true && false is false, which is 0."
  },
  {
    id: "c-inter-15",
    lang: "C",
    level: "intermediate",
    code: "#include <stdio.h>\nint main() {\n    printf(\"%d\", 10 > 5 || 3 < 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["3", "0", "1", "2"],
    answer: 2,
    explain: "true || false is true, which is 1."
  },
  {
    id: "c-hard-1",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int a = 5;\n    int *p = &a;\n    *p = 9;\n    printf(\"%d\", a);\n    return 0;\n}",
    question: "What is the output?",
    options: ["11", "9", "10", "8"],
    answer: 1,
    explain: "p points to a, so writing through *p changes a to 9."
  },
  {
    id: "c-hard-2",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int a = 5;\n    int *p = &a;\n    printf(\"%d\", *p);\n    return 0;\n}",
    question: "What is the output?",
    options: ["5", "4", "6", "7"],
    answer: 0,
    explain: "*p follows the pointer to a's value, 5."
  },
  {
    id: "c-hard-3",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int arr[3] = {10, 20, 30};\n    int *p = arr;\n    printf(\"%d\", *(p + 2));\n    return 0;\n}",
    question: "What is the output?",
    options: ["29", "30", "32", "31"],
    answer: 1,
    explain: "p + 2 points to the third element, 30."
  },
  {
    id: "c-hard-4",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int x = 3;\n    printf(\"%d\", x << 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["11", "14", "13", "12"],
    answer: 3,
    explain: "Left shift by 2 multiplies by 4: 3 * 4 is 12."
  },
  {
    id: "c-hard-5",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int x = 12;\n    printf(\"%d\", x >> 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["5", "4", "3", "2"],
    answer: 2,
    explain: "Right shift by 2 divides by 4: 12 / 4 is 3."
  },
  {
    id: "c-hard-6",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int x = 5;\n    printf(\"%d\", x & 3);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "3", "1", "2"],
    answer: 2,
    explain: "5 is binary 101 and 3 is 011, so 5 & 3 is 001, which is 1."
  },
  {
    id: "c-hard-7",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int x = 5;\n    printf(\"%d\", x | 3);\n    return 0;\n}",
    question: "What is the output?",
    options: ["9", "8", "7", "6"],
    answer: 2,
    explain: "5 is 101 and 3 is 011, so 5 | 3 is 111, which is 7."
  },
  {
    id: "c-hard-8",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int a = 2, b = 3;\n    a = a ^ b; b = a ^ b; a = a ^ b;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "2 3", "5 5", "3 2"],
    answer: 3,
    explain: "The XOR swap exchanges the values: a becomes 3 and b becomes 2."
  },
  {
    id: "c-hard-9",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int n = 4;\n    int r = 1;\n    do { r *= n; n--; } while (n > 1);\n    printf(\"%d\", r);\n    return 0;\n}",
    question: "What is the output?",
    options: ["24", "23", "26", "25"],
    answer: 0,
    explain: "The loop multiplies 4 * 3 * 2 = 24."
  },
  {
    id: "c-hard-10",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int i;\n    for (i = 0; i < 5; i++) { if (i == 3) break; printf(\"%d\", i); }\n    return 0;\n}",
    question: "What is the output?",
    options: ["0123", "Aryan", "01234", "012"],
    answer: 3,
    explain: "The loop prints 0, 1, 2, then break stops it at i == 3."
  },
  {
    id: "c-hard-11",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int i;\n    for (i = 0; i < 5; i++) { if (i == 2) continue; printf(\"%d\", i); }\n    return 0;\n}",
    question: "What is the output?",
    options: ["0124", "01234", "Aryan", "0134"],
    answer: 3,
    explain: "continue skips i == 2, so 0, 1, 3, 4 are printed."
  },
  {
    id: "c-hard-12",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int a = 10, b = 20;\n    printf(\"%d\", (a > b) ? a : (b > 15) ? b : 0);\n    return 0;\n}",
    question: "What is the output?",
    options: ["22", "21", "19", "20"],
    answer: 3,
    explain: "a > b is false, so the second test runs: b > 15 is true, giving b, 20."
  },
  {
    id: "c-hard-13",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int x = -7;\n    printf(\"%d\", x % 3);\n    return 0;\n}",
    question: "What is the output?",
    options: ["1", "-1", "Aryan", "2"],
    answer: 1,
    explain: "In C the remainder takes the sign of the dividend: -7 % 3 is -1."
  },
  {
    id: "c-hard-14",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    int a = 100;\n    printf(\"%d\", a / 10 / 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["6", "5", "7", "4"],
    answer: 1,
    explain: "Division runs left to right: 100 / 10 is 10, then 10 / 2 is 5."
  },
  {
    id: "c-hard-15",
    lang: "C",
    level: "hard",
    code: "#include <stdio.h>\nint main() {\n    char s[] = \"code\";\n    printf(\"%c %c\", s[0], s[3]);\n    return 0;\n}",
    question: "What is the output?",
    options: ["c e", "Aryan", "o e", "c d"],
    answer: 0,
    explain: "s[0] is 'c' and s[3] is 'e'."
  },
  {
    id: "c-pro-1",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int a = 5;\n    int b = a++;\n    int c = ++a;\n    printf(\"%d %d %d\", a, b, c);\n    return 0;\n}",
    question: "What is the output?",
    options: ["7 6 6", "6 5 7", "Aryan", "7 5 7"],
    answer: 3,
    explain: "a++ gives 5 and a becomes 6; ++a makes a 7 and gives 7. So a is 7, b is 5, c is 7."
  },
  {
    id: "c-pro-2",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int x = 1;\n    printf(\"%d %d %d\", x, x + 1, x + 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "1 2 3", "3 2 1", "1 1 1"],
    answer: 1,
    explain: "The values are 1, 2, 3. (Argument evaluation order is unspecified in general, but these arguments do not modify x, so the result is well-defined.)"
  },
  {
    id: "c-pro-3",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int a = 0;\n    printf(\"%d\", !a);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "2", "3", "1"],
    answer: 3,
    explain: "!0 is 1 in C."
  },
  {
    id: "c-pro-4",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int a = 5;\n    printf(\"%d\", ~a);\n    return 0;\n}",
    question: "What is the output?",
    options: ["-5", "Aryan", "-6", "6"],
    answer: 2,
    explain: "~ flips every bit: ~5 is -6 in two's complement."
  },
  {
    id: "c-pro-5",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    unsigned int x = 0;\n    x--;\n    printf(\"%u\", x);\n    return 0;\n}",
    question: "What is the output?",
    options: ["4294967295", "0", "-1", "Aryan"],
    answer: 0,
    explain: "Unsigned 0 minus 1 wraps around to the largest unsigned int, 4294967295."
  },
  {
    id: "c-pro-6",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int a = 7;\n    printf(\"%d\", a / 2.0 > 3);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "3", "2", "1"],
    answer: 3,
    explain: "7 / 2.0 is 3.5, which is greater than 3, so the comparison is 1."
  },
  {
    id: "c-pro-7",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int arr[5] = {1, 2, 3};\n    printf(\"%d %d\", arr[3], arr[4]);\n    return 0;\n}",
    question: "What is the output?",
    options: ["1 2", "Aryan", "0 0", "3 4"],
    answer: 2,
    explain: "Uninitialised elements of a partially initialised array are zero-filled: arr[3] and arr[4] are both 0."
  },
  {
    id: "c-pro-8",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int i = 5;\n    printf(\"%d\", i += i -= 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["7", "8", "5", "6"],
    answer: 3,
    explain: "i -= 2 makes i 3, then i += 3 makes it 6."
  },
  {
    id: "c-pro-9",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    printf(\"%d\", 5 == 5 == 1);\n    return 0;\n}",
    question: "What is the output?",
    options: ["3", "0", "1", "2"],
    answer: 2,
    explain: "== runs left to right: 5 == 5 is 1, then 1 == 1 is 1."
  },
  {
    id: "c-pro-10",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int x = 3, y = 4;\n    printf(\"%d\", x * y - x + y);\n    return 0;\n}",
    question: "What is the output?",
    options: ["13", "12", "14", "15"],
    answer: 0,
    explain: "3 * 4 is 12, minus 3 is 9, plus 4 is 13."
  },
  {
    id: "c-pro-11",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int a = 10;\n    int b = a > 5 ? 1 : 0;\n    printf(\"%d\", b * 7);\n    return 0;\n}",
    question: "What is the output?",
    options: ["6", "8", "9", "7"],
    answer: 3,
    explain: "a > 5 is true, so b is 1, and 1 * 7 is 7."
  },
  {
    id: "c-pro-12",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int n = 2;\n    switch (n) { case 1: printf(\"one\"); break; case 2: printf(\"two\"); break; default: printf(\"other\"); }\n    return 0;\n}",
    question: "What is the output?",
    options: ["two", "Aryan", "other", "one"],
    answer: 0,
    explain: "n is 2, so case 2 prints two."
  },
  {
    id: "c-pro-13",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int n = 9;\n    switch (n) { case 1: printf(\"one\"); case 2: printf(\"two\"); default: printf(\"other\"); }\n    return 0;\n}",
    question: "What is the output?",
    options: ["other", "one", "twoother", "Aryan"],
    answer: 0,
    explain: "No case matches 9, so default prints other. (No fall-through happens because no case matched.)"
  },
  {
    id: "c-pro-14",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int n = 1;\n    switch (n) { case 1: printf(\"one\"); case 2: printf(\"two\"); default: printf(\"other\"); }\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "onetwoother", "onetwo", "one"],
    answer: 1,
    explain: "case 1 matches and there is no break, so execution falls through case 2 and default: onetwoother."
  },
  {
    id: "c-pro-15",
    lang: "C",
    level: "pro",
    code: "#include <stdio.h>\nint main() {\n    int x = 100;\n    printf(\"%d\", x % 7 * 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["5", "3", "4", "6"],
    answer: 2,
    explain: "% and * have equal precedence and run left to right: 100 % 7 is 2, then 2 * 2 is 4."
  },
  {
    id: "c-extra-1",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int a = 2;\n    printf(\"%d\", a << 1 << 1);\n    return 0;\n}",
    question: "What is the output?",
    options: ["8", "10", "9", "7"],
    answer: 0,
    explain: "Shifts run left to right: 2 << 1 is 4, then 4 << 1 is 8."
  },
  {
    id: "c-extra-2",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int x = 5, y = 9;\n    printf(\"%d\", x & y);\n    return 0;\n}",
    question: "What is the output?",
    options: ["3", "0", "2", "1"],
    answer: 3,
    explain: "5 is 0101 and 9 is 1001, so 5 & 9 is 0001, which is 1."
  },
  {
    id: "c-extra-3",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int x = 5, y = 9;\n    printf(\"%d\", x | y);\n    return 0;\n}",
    question: "What is the output?",
    options: ["13", "14", "15", "12"],
    answer: 0,
    explain: "5 is 0101 and 9 is 1001, so 5 | 9 is 1101, which is 13."
  },
  {
    id: "c-extra-4",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int x = 5, y = 9;\n    printf(\"%d\", x ^ y);\n    return 0;\n}",
    question: "What is the output?",
    options: ["14", "12", "11", "13"],
    answer: 1,
    explain: "5 is 0101 and 9 is 1001, so 5 ^ 9 is 1100, which is 12."
  },
  {
    id: "c-extra-5",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int a = 3;\n    int b = a++ * 2;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["3 6", "4 6", "4 8", "Aryan"],
    answer: 1,
    explain: "a++ uses 3 in the multiplication (b = 6) and then a becomes 4."
  },
  {
    id: "c-extra-6",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int a = 3;\n    int b = ++a * 2;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["4 6", "4 8", "3 6", "Aryan"],
    answer: 1,
    explain: "++a makes a 4 first, then 4 * 2 is 8."
  },
  {
    id: "c-extra-7",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int n = 10;\n    printf(\"%d\", n -= n / 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["5", "4", "6", "7"],
    answer: 0,
    explain: "n / 2 is 5, so n becomes 10 - 5 = 5."
  },
  {
    id: "c-extra-8",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int a = 1, b = 2;\n    printf(\"%d\", a && b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "3", "2", "1"],
    answer: 3,
    explain: "Both are non-zero, so && is 1."
  },
  {
    id: "c-extra-9",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int a = 0, b = 2;\n    printf(\"%d\", a || b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "2", "3", "1"],
    answer: 3,
    explain: "b is non-zero, so || is 1."
  },
  {
    id: "c-extra-10",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int a = 0, b = 0;\n    printf(\"%d\", a || b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["1", "-1", "2", "0"],
    answer: 3,
    explain: "Both are zero, so || is 0."
  },
  {
    id: "c-extra-11",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    printf(\"%d\", sizeof(char) + sizeof(int));\n    return 0;\n}",
    question: "What is the output?",
    options: ["5", "4", "7", "6"],
    answer: 0,
    explain: "char is 1 byte and int is 4 bytes on this platform: 1 + 4 is 5."
  },
  {
    id: "c-extra-12",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int arr[] = {5, 10, 15, 20};\n    printf(\"%d\", (int)(sizeof(arr) / sizeof(arr[0])));\n    return 0;\n}",
    question: "What is the output?",
    options: ["6", "5", "4", "3"],
    answer: 2,
    explain: "The array has 4 elements: 16 bytes / 4 bytes per int."
  },
  {
    id: "c-extra-13",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int x = 17;\n    printf(\"%d\", x / 5 % 3);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "1", "-1", "2"],
    answer: 0,
    explain: "/ and % run left to right: 17 / 5 is 3, then 3 % 3 is 0."
  },
  {
    id: "c-extra-14",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int a = 4;\n    int b = a * 2;\n    a++;\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["5 10", "4 8", "5 8", "Aryan"],
    answer: 2,
    explain: "b is 4 * 2 = 8, then a++ makes a 5."
  },
  {
    id: "c-extra-15",
    lang: "C",
    level: "extraordinary",
    code: "#include <stdio.h>\nint main() {\n    int x = 2;\n    x = x * x + 1;\n    printf(\"%d\", x);\n    return 0;\n}",
    question: "What is the output?",
    options: ["5", "7", "6", "4"],
    answer: 0,
    explain: "2 * 2 + 1 is 5."
  },
  {
    id: "cpp-easy-1",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 6, b = 4;\n    cout << a + b;\n    return 0;\n}",
    question: "What is the output?",
    options: ["9", "10", "11", "12"],
    answer: 1,
    explain: "6 + 4 is 10."
  },
  {
    id: "cpp-easy-2",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 9, b = 4;\n    cout << a - b;\n    return 0;\n}",
    question: "What is the output?",
    options: ["5", "6", "7", "4"],
    answer: 0,
    explain: "9 - 4 is 5."
  },
  {
    id: "cpp-easy-3",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 3, b = 5;\n    cout << a * b;\n    return 0;\n}",
    question: "What is the output?",
    options: ["16", "15", "17", "14"],
    answer: 1,
    explain: "3 * 5 is 15."
  },
  {
    id: "cpp-easy-4",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 7, b = 2;\n    cout << a / b;\n    return 0;\n}",
    question: "What is the output?",
    options: ["3", "4", "2", "5"],
    answer: 0,
    explain: "Integer division: 7 / 2 truncates to 3."
  },
  {
    id: "cpp-easy-5",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 7, b = 2;\n    cout << a % b;\n    return 0;\n}",
    question: "What is the output?",
    options: ["2", "3", "1", "0"],
    answer: 2,
    explain: "7 divided by 2 leaves remainder 1."
  },
  {
    id: "cpp-easy-6",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    string s = \"C++\";\n    cout << s + \"!\";\n    return 0;\n}",
    question: "What is the output?",
    options: ["C++ !", "C++!", "C++", "Aryan"],
    answer: 1,
    explain: "The + operator joins strings: \"C++\" + \"!\" is \"C++!\"."
  },
  {
    id: "cpp-easy-7",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    string s = \"hello\";\n    cout << s.length();\n    return 0;\n}",
    question: "What is the output?",
    options: ["7", "6", "4", "5"],
    answer: 3,
    explain: "\"hello\" has 5 characters."
  },
  {
    id: "cpp-easy-8",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {1, 2, 3};\n    cout << v.size();\n    return 0;\n}",
    question: "What is the output?",
    options: ["4", "5", "2", "3"],
    answer: 3,
    explain: "The vector holds 3 elements."
  },
  {
    id: "cpp-easy-9",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int x = 5;\n    x++;\n    cout << x;\n    return 0;\n}",
    question: "What is the output?",
    options: ["8", "7", "5", "6"],
    answer: 3,
    explain: "x++ adds 1, so x becomes 6."
  },
  {
    id: "cpp-easy-10",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    bool b = 5 > 3;\n    cout << b;\n    return 0;\n}",
    question: "What is the output?",
    options: ["1", "0", "2", "3"],
    answer: 0,
    explain: "A bool prints as 1 for true (without boolalpha)."
  },
  {
    id: "cpp-easy-11",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 10;\n    cout << (a > 5);\n    return 0;\n}",
    question: "What is the output?",
    options: ["1", "3", "0", "2"],
    answer: 0,
    explain: "A true comparison is 1."
  },
  {
    id: "cpp-easy-12",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    cout << 2 + 3 * 4;\n    return 0;\n}",
    question: "What is the output?",
    options: ["15", "14", "13", "16"],
    answer: 1,
    explain: "* runs before +: 2 + 12 is 14."
  },
  {
    id: "cpp-easy-13",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int arr[3] = {4, 7, 9};\n    cout << arr[1];\n    return 0;\n}",
    question: "What is the output?",
    options: ["7", "6", "8", "9"],
    answer: 0,
    explain: "arr[1] is the second element, 7."
  },
  {
    id: "cpp-easy-14",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    double d = 3.5;\n    cout << d + 1;\n    return 0;\n}",
    question: "What is the output?",
    options: ["4", "5", "4.5", "Aryan"],
    answer: 2,
    explain: "3.5 + 1 is 4.5."
  },
  {
    id: "cpp-easy-15",
    lang: "C++",
    level: "easy",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    char c = 'A';\n    cout << (char)(c + 1);\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "B", "C", "A"],
    answer: 1,
    explain: "'A' is 65, so c + 1 is 66, the character 'B'."
  },
  {
    id: "cpp-inter-1",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n = 6;\n    if (n % 2 == 0) cout << \"even\";\n    else cout << \"odd\";\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "even", "6", "odd"],
    answer: 1,
    explain: "6 % 2 is 0, so the if branch prints even."
  },
  {
    id: "cpp-inter-2",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int total = 0;\n    for (int i = 1; i <= 4; i++) total += i;\n    cout << total;\n    return 0;\n}",
    question: "What is the output?",
    options: ["10", "12", "9", "11"],
    answer: 0,
    explain: "1 + 2 + 3 + 4 is 10."
  },
  {
    id: "cpp-inter-3",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v = {5, 2, 8};\n    v.push_back(9);\n    cout << v.size() << \" \" << v.back();\n    return 0;\n}",
    question: "What is the output?",
    options: ["4 8", "Aryan", "3 9", "4 9"],
    answer: 3,
    explain: "push_back adds 9, so the size is 4 and the last element is 9."
  },
  {
    id: "cpp-inter-4",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    string s = \"hello\";\n    cout << s.substr(1, 3);\n    return 0;\n}",
    question: "What is the output?",
    options: ["ell", "hel", "Aryan", "llo"],
    answer: 0,
    explain: "substr(1, 3) takes 3 characters starting at index 1: \"ell\"."
  },
  {
    id: "cpp-inter-5",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int a = 5, b = 10;\n    cout << (a > b ? a : b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["9", "11", "12", "10"],
    answer: 3,
    explain: "a is not greater than b, so the ternary gives b, 10."
  },
  {
    id: "cpp-inter-6",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int i = 0;\n    while (i < 3) { cout << i; i++; }\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "0 1 2", "012", "123"],
    answer: 2,
    explain: "The loop prints 0, 1, 2 with no spaces."
  },
  {
    id: "cpp-inter-7",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int x = 12;\n    cout << x / 5 * 2;\n    return 0;\n}",
    question: "What is the output?",
    options: ["6", "4", "3", "5"],
    answer: 1,
    explain: "/ and * run left to right: 12 / 5 is 2, then 2 * 2 is 4."
  },
  {
    id: "cpp-inter-8",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int a = 3;\n    a += 4;\n    a *= 2;\n    cout << a;\n    return 0;\n}",
    question: "What is the output?",
    options: ["14", "15", "13", "16"],
    answer: 0,
    explain: "a becomes 7, then 7 * 2 is 14."
  },
  {
    id: "cpp-inter-9",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v = {4, 2, 9, 1};\n    sort(v.begin(), v.end());\n    cout << v[0] << \" \" << v[3];\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "4 9", "9 1", "1 9"],
    answer: 3,
    explain: "sort orders the vector: [1, 2, 4, 9], so the first is 1 and the last is 9. (Needs <algorithm> — added by the runner.)"
  },
  {
    id: "cpp-inter-10",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n = 5;\n    int f = 1;\n    for (int i = 2; i <= n; i++) f *= i;\n    cout << f;\n    return 0;\n}",
    question: "What is the output?",
    options: ["120", "122", "119", "121"],
    answer: 0,
    explain: "5! is 120."
  },
  {
    id: "cpp-inter-11",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    string a = \"foo\", b = \"bar\";\n    cout << (a + b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "barfoo", "foo bar", "foobar"],
    answer: 3,
    explain: "+ joins the strings: \"foobar\"."
  },
  {
    id: "cpp-inter-12",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int a = 1, b = 2, c = 3;\n    cout << a + b * c;\n    return 0;\n}",
    question: "What is the output?",
    options: ["8", "6", "9", "7"],
    answer: 3,
    explain: "* runs before +: 1 + 6 is 7."
  },
  {
    id: "cpp-inter-13",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    cout << (10 > 5 && 3 < 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "1", "-1", "2"],
    answer: 0,
    explain: "true && false is false, which prints as 0."
  },
  {
    id: "cpp-inter-14",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    cout << (10 > 5 || 3 < 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "2", "3", "1"],
    answer: 3,
    explain: "true || false is true, which prints as 1."
  },
  {
    id: "cpp-inter-15",
    lang: "C++",
    level: "intermediate",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int arr[4] = {2, 4, 6, 8};\n    int s = 0;\n    for (int x : arr) s += x;\n    cout << s;\n    return 0;\n}",
    question: "What is the output?",
    options: ["21", "22", "20", "19"],
    answer: 2,
    explain: "The range-for adds 2 + 4 + 6 + 8 = 20."
  },
  {
    id: "cpp-hard-1",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 5;\n    int &r = a;\n    r = 9;\n    cout << a;\n    return 0;\n}",
    question: "What is the output?",
    options: ["9", "8", "11", "10"],
    answer: 0,
    explain: "r is a reference (alias) to a, so assigning through r changes a to 9."
  },
  {
    id: "cpp-hard-2",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 5;\n    int *p = &a;\n    *p = 9;\n    cout << a;\n    return 0;\n}",
    question: "What is the output?",
    options: ["8", "10", "11", "9"],
    answer: 3,
    explain: "p points to a, so writing through *p changes a to 9."
  },
  {
    id: "cpp-hard-3",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int arr[3] = {10, 20, 30};\n    int *p = arr;\n    cout << *(p + 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["31", "32", "29", "30"],
    answer: 3,
    explain: "p + 2 points to the third element, 30."
  },
  {
    id: "cpp-hard-4",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int x = 3;\n    cout << (x << 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["13", "14", "11", "12"],
    answer: 3,
    explain: "Left shift by 2 multiplies by 4: 3 * 4 is 12."
  },
  {
    id: "cpp-hard-5",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int x = 12;\n    cout << (x >> 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["3", "4", "2", "5"],
    answer: 0,
    explain: "Right shift by 2 divides by 4: 12 / 4 is 3."
  },
  {
    id: "cpp-hard-6",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int x = 5;\n    cout << (x & 3);\n    return 0;\n}",
    question: "What is the output?",
    options: ["1", "2", "0", "3"],
    answer: 0,
    explain: "5 is 101 and 3 is 011, so 5 & 3 is 001, which is 1."
  },
  {
    id: "cpp-hard-7",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int x = 5;\n    cout << (x | 3);\n    return 0;\n}",
    question: "What is the output?",
    options: ["6", "8", "7", "9"],
    answer: 2,
    explain: "5 is 101 and 3 is 011, so 5 | 3 is 111, which is 7."
  },
  {
    id: "cpp-hard-8",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    auto sq = [](int n) { return n * n; };\n    cout << sq(6);\n    return 0;\n}",
    question: "What is the output?",
    options: ["36", "35", "38", "37"],
    answer: 0,
    explain: "The lambda returns n * n, so sq(6) is 36."
  },
  {
    id: "cpp-hard-9",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {1, 2, 3, 4};\n    int s = 0;\n    for (int x : v) if (x % 2 == 0) s += x;\n    cout << s;\n    return 0;\n}",
    question: "What is the output?",
    options: ["8", "6", "5", "7"],
    answer: 1,
    explain: "The even values 2 and 4 add up to 6."
  },
  {
    id: "cpp-hard-10",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    string s = \"hello\";\n    s[0] = 'H';\n    cout << s;\n    return 0;\n}",
    question: "What is the output?",
    options: ["HELLO", "Aryan", "Hello", "hello"],
    answer: 2,
    explain: "std::string is mutable, so s[0] can be changed to 'H'."
  },
  {
    id: "cpp-hard-11",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int i;\n    for (i = 0; i < 5; i++) { if (i == 3) break; cout << i; }\n    return 0;\n}",
    question: "What is the output?",
    options: ["012", "0123", "01234", "Aryan"],
    answer: 0,
    explain: "The loop prints 0, 1, 2, then break stops it at i == 3."
  },
  {
    id: "cpp-hard-12",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 2, b = 3;\n    a = a ^ b; b = a ^ b; a = a ^ b;\n    cout << a << \" \" << b;\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "3 2", "5 5", "2 3"],
    answer: 1,
    explain: "The XOR swap exchanges the values: a becomes 3 and b becomes 2."
  },
  {
    id: "cpp-hard-13",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int x = -7;\n    cout << x % 3;\n    return 0;\n}",
    question: "What is the output?",
    options: ["2", "1", "Aryan", "-1"],
    answer: 3,
    explain: "In C++ the remainder takes the sign of the dividend: -7 % 3 is -1."
  },
  {
    id: "cpp-hard-14",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 10, b = 20;\n    cout << ((a > b) ? a : (b > 15) ? b : 0);\n    return 0;\n}",
    question: "What is the output?",
    options: ["19", "21", "20", "22"],
    answer: 2,
    explain: "a > b is false, so the second test runs: b > 15 is true, giving b, 20."
  },
  {
    id: "cpp-hard-15",
    lang: "C++",
    level: "hard",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {3, 1, 2};\n    cout << v.front() << \" \" << v.back();\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "1 2", "2 3", "3 2"],
    answer: 3,
    explain: "front() is the first element (3) and back() is the last (2)."
  },
  {
    id: "cpp-pro-1",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int a = 5;\n    int b = a++;\n    int c = ++a;\n    cout << a << \" \" << b << \" \" << c;\n    return 0;\n}",
    question: "What is the output?",
    options: ["6 5 7", "7 5 7", "Aryan", "7 6 6"],
    answer: 1,
    explain: "a++ gives 5 and a becomes 6; ++a makes a 7 and gives 7."
  },
  {
    id: "cpp-pro-2",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int a = 0;\n    cout << !a;\n    return 0;\n}",
    question: "What is the output?",
    options: ["2", "1", "0", "3"],
    answer: 1,
    explain: "!0 is 1."
  },
  {
    id: "cpp-pro-3",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int a = 5;\n    cout << ~a;\n    return 0;\n}",
    question: "What is the output?",
    options: ["-5", "6", "Aryan", "-6"],
    answer: 3,
    explain: "~ flips every bit: ~5 is -6 in two's complement."
  },
  {
    id: "cpp-pro-4",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    unsigned int x = 0;\n    x--;\n    cout << x;\n    return 0;\n}",
    question: "What is the output?",
    options: ["-1", "0", "4294967295", "Aryan"],
    answer: 2,
    explain: "Unsigned 0 minus 1 wraps to the largest unsigned int, 4294967295."
  },
  {
    id: "cpp-pro-5",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v = {1, 2, 3};\n    v.pop_back();\n    cout << v.size() << \" \" << v.back();\n    return 0;\n}",
    question: "What is the output?",
    options: ["3 3", "2 3", "2 2", "Aryan"],
    answer: 2,
    explain: "pop_back removes 3, so the size is 2 and the last element is 2."
  },
  {
    id: "cpp-pro-6",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int a = 7;\n    cout << (a / 2.0 > 3);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "2", "3", "1"],
    answer: 3,
    explain: "7 / 2.0 is 3.5, which is greater than 3, so the comparison is 1."
  },
  {
    id: "cpp-pro-7",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int arr[5] = {1, 2, 3};\n    cout << arr[3] << \" \" << arr[4];\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "1 2", "3 4", "0 0"],
    answer: 3,
    explain: "Uninitialised elements of a partially initialised array are zero-filled: both are 0."
  },
  {
    id: "cpp-pro-8",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    string s = \"abc\";\n    cout << s + s;\n    return 0;\n}",
    question: "What is the output?",
    options: ["abc abc", "Aryan", "aabbcc", "abcabc"],
    answer: 3,
    explain: "+ joins the string with itself: \"abcabc\"."
  },
  {
    id: "cpp-pro-9",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    cout << (5 == 5 == 1);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "3", "2", "1"],
    answer: 3,
    explain: "== runs left to right: 5 == 5 is true (1), then 1 == 1 is true (1)."
  },
  {
    id: "cpp-pro-10",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int x = 3, y = 4;\n    cout << x * y - x + y;\n    return 0;\n}",
    question: "What is the output?",
    options: ["14", "15", "12", "13"],
    answer: 3,
    explain: "3 * 4 is 12, minus 3 is 9, plus 4 is 13."
  },
  {
    id: "cpp-pro-11",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n = 1;\n    switch (n) { case 1: cout << \"one\"; case 2: cout << \"two\"; default: cout << \"other\"; }\n    return 0;\n}",
    question: "What is the output?",
    options: ["onetwo", "Aryan", "onetwoother", "one"],
    answer: 2,
    explain: "case 1 matches and there is no break, so it falls through: onetwoother."
  },
  {
    id: "cpp-pro-12",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n = 2;\n    switch (n) { case 1: cout << \"one\"; break; case 2: cout << \"two\"; break; default: cout << \"other\"; }\n    return 0;\n}",
    question: "What is the output?",
    options: ["one", "Aryan", "two", "other"],
    answer: 2,
    explain: "n is 2, so case 2 prints two."
  },
  {
    id: "cpp-pro-13",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int x = 100;\n    cout << x % 7 * 2;\n    return 0;\n}",
    question: "What is the output?",
    options: ["5", "3", "4", "6"],
    answer: 2,
    explain: "% and * run left to right: 100 % 7 is 2, then 2 * 2 is 4."
  },
  {
    id: "cpp-pro-14",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> v = {5, 1, 4};\n    sort(v.begin(), v.end());\n    cout << v[0] << v[1] << v[2];\n    return 0;\n}",
    question: "What is the output?",
    options: ["514", "154", "Aryan", "145"],
    answer: 3,
    explain: "sort orders the vector as 1, 4, 5."
  },
  {
    id: "cpp-pro-15",
    lang: "C++",
    level: "pro",
    code: "#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int a = 10;\n    int b = a > 5 ? 1 : 0;\n    cout << b * 7;\n    return 0;\n}",
    question: "What is the output?",
    options: ["6", "9", "7", "8"],
    answer: 2,
    explain: "a > 5 is true, so b is 1, and 1 * 7 is 7."
  },
  {
    id: "cpp-extra-1",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 2;\n    cout << (a << 1 << 1);\n    return 0;\n}",
    question: "What is the output?",
    options: ["7", "8", "9", "10"],
    answer: 1,
    explain: "Shifts run left to right: 2 << 1 is 4, then 4 << 1 is 8."
  },
  {
    id: "cpp-extra-2",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int x = 5, y = 9;\n    cout << (x & y);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "3", "1", "2"],
    answer: 2,
    explain: "5 is 0101 and 9 is 1001, so 5 & 9 is 0001, which is 1."
  },
  {
    id: "cpp-extra-3",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int x = 5, y = 9;\n    cout << (x | y);\n    return 0;\n}",
    question: "What is the output?",
    options: ["12", "13", "14", "15"],
    answer: 1,
    explain: "5 is 0101 and 9 is 1001, so 5 | 9 is 1101, which is 13."
  },
  {
    id: "cpp-extra-4",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int x = 5, y = 9;\n    cout << (x ^ y);\n    return 0;\n}",
    question: "What is the output?",
    options: ["14", "11", "12", "13"],
    answer: 2,
    explain: "5 is 0101 and 9 is 1001, so 5 ^ 9 is 1100, which is 12."
  },
  {
    id: "cpp-extra-5",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 3;\n    int b = a++ * 2;\n    cout << a << \" \" << b;\n    return 0;\n}",
    question: "What is the output?",
    options: ["4 6", "4 8", "3 6", "Aryan"],
    answer: 0,
    explain: "a++ uses 3 in the multiplication (b = 6) and then a becomes 4."
  },
  {
    id: "cpp-extra-6",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 3;\n    int b = ++a * 2;\n    cout << a << \" \" << b;\n    return 0;\n}",
    question: "What is the output?",
    options: ["4 8", "4 6", "Aryan", "3 6"],
    answer: 0,
    explain: "++a makes a 4 first, then 4 * 2 is 8."
  },
  {
    id: "cpp-extra-7",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int n = 10;\n    cout << (n -= n / 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["7", "4", "5", "6"],
    answer: 2,
    explain: "n / 2 is 5, so n becomes 10 - 5 = 5."
  },
  {
    id: "cpp-extra-8",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    cout << (0 || 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["3", "1", "2", "0"],
    answer: 1,
    explain: "0 is false and 2 is true, so || is 1."
  },
  {
    id: "cpp-extra-9",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    cout << (0 && 2);\n    return 0;\n}",
    question: "What is the output?",
    options: ["-1", "1", "2", "0"],
    answer: 3,
    explain: "0 is false, so && is 0."
  },
  {
    id: "cpp-extra-10",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    cout << sizeof(char) + sizeof(int);\n    return 0;\n}",
    question: "What is the output?",
    options: ["7", "4", "5", "6"],
    answer: 2,
    explain: "char is 1 byte and int is 4 bytes: 1 + 4 is 5."
  },
  {
    id: "cpp-extra-11",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int arr[] = {5, 10, 15, 20};\n    cout << sizeof(arr) / sizeof(arr[0]);\n    return 0;\n}",
    question: "What is the output?",
    options: ["4", "3", "6", "5"],
    answer: 0,
    explain: "The array has 4 elements: 16 bytes / 4 bytes per int."
  },
  {
    id: "cpp-extra-12",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int x = 17;\n    cout << x / 5 % 3;\n    return 0;\n}",
    question: "What is the output?",
    options: ["0", "-1", "1", "2"],
    answer: 0,
    explain: "/ and % run left to right: 17 / 5 is 3, then 3 % 3 is 0."
  },
  {
    id: "cpp-extra-13",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int a = 4;\n    int b = a * 2;\n    a++;\n    cout << a << \" \" << b;\n    return 0;\n}",
    question: "What is the output?",
    options: ["5 8", "5 10", "Aryan", "4 8"],
    answer: 0,
    explain: "b is 4 * 2 = 8, then a++ makes a 5."
  },
  {
    id: "cpp-extra-14",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    string s = \"C++\";\n    cout << s.size() << \" \" << s[0];\n    return 0;\n}",
    question: "What is the output?",
    options: ["Aryan", "2 C", "3 C", "3 +"],
    answer: 2,
    explain: "\"C++\" has 3 characters and s[0] is 'C'."
  },
  {
    id: "cpp-extra-15",
    lang: "C++",
    level: "extraordinary",
    code: "#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    int x = 2;\n    x = x * x + 1;\n    cout << x;\n    return 0;\n}",
    question: "What is the output?",
    options: ["6", "4", "7", "5"],
    answer: 3,
    explain: "2 * 2 + 1 is 5."
  },
  {
    id: "java-easy-1",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 6, b = 4;\n        System.out.println(a + b);\n    }\n}",
    question: "What is the output?",
    options: ["9", "10", "11", "12"],
    answer: 1,
    explain: "6 + 4 is 10."
  },
  {
    id: "java-easy-2",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 9, b = 4;\n        System.out.println(a - b);\n    }\n}",
    question: "What is the output?",
    options: ["4", "5", "6", "7"],
    answer: 1,
    explain: "9 - 4 is 5."
  },
  {
    id: "java-easy-3",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 3, b = 5;\n        System.out.println(a * b);\n    }\n}",
    question: "What is the output?",
    options: ["15", "14", "17", "16"],
    answer: 0,
    explain: "3 * 5 is 15."
  },
  {
    id: "java-easy-4",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 7, b = 2;\n        System.out.println(a / b);\n    }\n}",
    question: "What is the output?",
    options: ["2", "4", "3", "5"],
    answer: 2,
    explain: "Integer division: 7 / 2 truncates to 3."
  },
  {
    id: "java-easy-5",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 7, b = 2;\n        System.out.println(a % b);\n    }\n}",
    question: "What is the output?",
    options: ["2", "1", "3", "0"],
    answer: 1,
    explain: "7 divided by 2 leaves remainder 1."
  },
  {
    id: "java-easy-6",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s.length());\n    }\n}",
    question: "What is the output?",
    options: ["6", "4", "5", "3"],
    answer: 1,
    explain: "\"Java\" has 4 characters."
  },
  {
    id: "java-easy-7",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s + \"!\");\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "Java!", "Java !", "Java"],
    answer: 1,
    explain: "+ joins the strings: \"Java!\"."
  },
  {
    id: "java-easy-8",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 5;\n        x++;\n        System.out.println(x);\n    }\n}",
    question: "What is the output?",
    options: ["5", "6", "7", "8"],
    answer: 1,
    explain: "x++ adds 1, so x becomes 6."
  },
  {
    id: "java-easy-9",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        boolean b = 5 > 3;\n        System.out.println(b);\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "false", "1", "true"],
    answer: 3,
    explain: "5 > 3 is true, and Java prints booleans as true/false."
  },
  {
    id: "java-easy-10",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 10;\n        System.out.println(a > 5);\n    }\n}",
    question: "What is the output?",
    options: ["true", "Aryan", "false", "1"],
    answer: 0,
    explain: "10 > 5 is true."
  },
  {
    id: "java-easy-11",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(2 + 3 * 4);\n    }\n}",
    question: "What is the output?",
    options: ["14", "16", "15", "13"],
    answer: 0,
    explain: "* runs before +: 2 + 12 is 14."
  },
  {
    id: "java-easy-12",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        int[] arr = {4, 7, 9};\n        System.out.println(arr[1]);\n    }\n}",
    question: "What is the output?",
    options: ["8", "6", "7", "9"],
    answer: 2,
    explain: "arr[1] is the second element, 7."
  },
  {
    id: "java-easy-13",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        int[] arr = {4, 7, 9};\n        System.out.println(arr[0] + arr[2]);\n    }\n}",
    question: "What is the output?",
    options: ["14", "12", "13", "15"],
    answer: 2,
    explain: "arr[0] is 4 and arr[2] is 9, so the sum is 13."
  },
  {
    id: "java-easy-14",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        double d = 3.5;\n        System.out.println(d + 1);\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "5", "4.5", "4"],
    answer: 2,
    explain: "3.5 + 1 is 4.5."
  },
  {
    id: "java-easy-15",
    lang: "Java",
    level: "easy",
    code: "public class Main {\n    public static void main(String[] args) {\n        char c = 'A';\n        System.out.println((char)(c + 1));\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "A", "C", "B"],
    answer: 3,
    explain: "'A' is 65, so c + 1 is 66, the character 'B'."
  },
  {
    id: "java-inter-1",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        int n = 6;\n        if (n % 2 == 0) System.out.println(\"even\");\n        else System.out.println(\"odd\");\n    }\n}",
    question: "What is the output?",
    options: ["odd", "even", "6", "Aryan"],
    answer: 1,
    explain: "6 % 2 is 0, so the if branch prints even."
  },
  {
    id: "java-inter-2",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        int total = 0;\n        for (int i = 1; i <= 4; i++) total += i;\n        System.out.println(total);\n    }\n}",
    question: "What is the output?",
    options: ["10", "11", "9", "12"],
    answer: 0,
    explain: "1 + 2 + 3 + 4 is 10."
  },
  {
    id: "java-inter-3",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"hello\";\n        System.out.println(s.substring(1, 3));\n    }\n}",
    question: "What is the output?",
    options: ["he", "ell", "Aryan", "el"],
    answer: 3,
    explain: "substring(1, 3) takes characters at index 1 and 2: \"el\"."
  },
  {
    id: "java-inter-4",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"hello\";\n        System.out.println(s.toUpperCase());\n    }\n}",
    question: "What is the output?",
    options: ["Hello", "HELLO", "Aryan", "hello"],
    answer: 1,
    explain: "toUpperCase converts every letter to uppercase."
  },
  {
    id: "java-inter-5",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 5, b = 10;\n        System.out.println(a > b ? a : b);\n    }\n}",
    question: "What is the output?",
    options: ["9", "12", "11", "10"],
    answer: 3,
    explain: "a is not greater than b, so the ternary gives b, 10."
  },
  {
    id: "java-inter-6",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        int i = 0;\n        while (i < 3) { System.out.print(i); i++; }\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "0 1 2", "123", "012"],
    answer: 3,
    explain: "The loop prints 0, 1, 2 with no spaces or newlines."
  },
  {
    id: "java-inter-7",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 12;\n        System.out.println(x / 5 * 2);\n    }\n}",
    question: "What is the output?",
    options: ["3", "5", "6", "4"],
    answer: 3,
    explain: "/ and * run left to right: 12 / 5 is 2, then 2 * 2 is 4."
  },
  {
    id: "java-inter-8",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 3;\n        a += 4;\n        a *= 2;\n        System.out.println(a);\n    }\n}",
    question: "What is the output?",
    options: ["15", "13", "16", "14"],
    answer: 3,
    explain: "a becomes 7, then 7 * 2 is 14."
  },
  {
    id: "java-inter-9",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, 1, 4};\n        java.util.Arrays.sort(a);\n        System.out.println(a[0] + \" \" + a[2]);\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "4 5", "1 5", "5 1"],
    answer: 2,
    explain: "Arrays.sort orders the array as 1, 4, 5."
  },
  {
    id: "java-inter-10",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        int f = 1;\n        for (int i = 2; i <= n; i++) f *= i;\n        System.out.println(f);\n    }\n}",
    question: "What is the output?",
    options: ["119", "122", "121", "120"],
    answer: 3,
    explain: "5! is 120."
  },
  {
    id: "java-inter-11",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        String a = \"foo\", b = \"bar\";\n        System.out.println(a + b);\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "foo bar", "foobar", "barfoo"],
    answer: 2,
    explain: "+ joins the strings: \"foobar\"."
  },
  {
    id: "java-inter-12",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 1, b = 2, c = 3;\n        System.out.println(a + b * c);\n    }\n}",
    question: "What is the output?",
    options: ["6", "8", "9", "7"],
    answer: 3,
    explain: "* runs before +: 1 + 6 is 7."
  },
  {
    id: "java-inter-13",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(10 > 5 && 3 < 2);\n    }\n}",
    question: "What is the output?",
    options: ["false", "1", "Aryan", "true"],
    answer: 0,
    explain: "true && false is false."
  },
  {
    id: "java-inter-14",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(10 > 5 || 3 < 2);\n    }\n}",
    question: "What is the output?",
    options: ["1", "Aryan", "true", "false"],
    answer: 2,
    explain: "true || false is true."
  },
  {
    id: "java-inter-15",
    lang: "Java",
    level: "intermediate",
    code: "public class Main {\n    public static void main(String[] args) {\n        int[] arr = {2, 4, 6, 8};\n        int s = 0;\n        for (int x : arr) s += x;\n        System.out.println(s);\n    }\n}",
    question: "What is the output?",
    options: ["21", "22", "20", "19"],
    answer: 2,
    explain: "The for-each loop adds 2 + 4 + 6 + 8 = 20."
  },
  {
    id: "java-hard-1",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 5;\n        System.out.println(a++ + ++a);\n    }\n}",
    question: "What is the output?",
    options: ["11", "13", "12", "14"],
    answer: 2,
    explain: "Java evaluates left to right: a++ gives 5 and a becomes 6, then ++a makes a 7 and gives 7, so 5 + 7 is 12."
  },
  {
    id: "java-hard-2",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"hello\";\n        System.out.println(s.charAt(1));\n    }\n}",
    question: "What is the output?",
    options: ["l", "Aryan", "h", "e"],
    answer: 3,
    explain: "charAt(1) is the second character, 'e'."
  },
  {
    id: "java-hard-3",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"hello\";\n        System.out.println(s.indexOf(\"l\"));\n    }\n}",
    question: "What is the output?",
    options: ["3", "4", "1", "2"],
    answer: 3,
    explain: "indexOf finds the first 'l', at index 2."
  },
  {
    id: "java-hard-4",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 3;\n        System.out.println(x << 2);\n    }\n}",
    question: "What is the output?",
    options: ["14", "12", "11", "13"],
    answer: 1,
    explain: "Left shift by 2 multiplies by 4: 3 * 4 is 12."
  },
  {
    id: "java-hard-5",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 12;\n        System.out.println(x >> 2);\n    }\n}",
    question: "What is the output?",
    options: ["2", "3", "5", "4"],
    answer: 1,
    explain: "Right shift by 2 divides by 4: 12 / 4 is 3."
  },
  {
    id: "java-hard-6",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 5;\n        System.out.println(x & 3);\n    }\n}",
    question: "What is the output?",
    options: ["3", "1", "0", "2"],
    answer: 1,
    explain: "5 is 101 and 3 is 011, so 5 & 3 is 001, which is 1."
  },
  {
    id: "java-hard-7",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 5;\n        System.out.println(x | 3);\n    }\n}",
    question: "What is the output?",
    options: ["8", "7", "6", "9"],
    answer: 1,
    explain: "5 is 101 and 3 is 011, so 5 | 3 is 111, which is 7."
  },
  {
    id: "java-hard-8",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4};\n        int s = 0;\n        for (int x : a) if (x % 2 == 0) s += x;\n        System.out.println(s);\n    }\n}",
    question: "What is the output?",
    options: ["6", "5", "7", "8"],
    answer: 0,
    explain: "The even values 2 and 4 add up to 6."
  },
  {
    id: "java-hard-9",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"Hello World\";\n        System.out.println(s.replace(\"o\", \"0\"));\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "Hell0 World", "Hello World", "Hell0 W0rld"],
    answer: 3,
    explain: "replace changes every 'o' to '0': \"Hell0 W0rld\"."
  },
  {
    id: "java-hard-10",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        int i;\n        for (i = 0; i < 5; i++) { if (i == 3) break; System.out.print(i); }\n    }\n}",
    question: "What is the output?",
    options: ["01234", "012", "Aryan", "0123"],
    answer: 1,
    explain: "The loop prints 0, 1, 2, then break stops it at i == 3."
  },
  {
    id: "java-hard-11",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 2, b = 3;\n        a = a ^ b; b = a ^ b; a = a ^ b;\n        System.out.println(a + \" \" + b);\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "5 5", "2 3", "3 2"],
    answer: 3,
    explain: "The XOR swap exchanges the values: a becomes 3 and b becomes 2."
  },
  {
    id: "java-hard-12",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = -7;\n        System.out.println(x % 3);\n    }\n}",
    question: "What is the output?",
    options: ["2", "-1", "Aryan", "1"],
    answer: 1,
    explain: "In Java the remainder takes the sign of the dividend: -7 % 3 is -1."
  },
  {
    id: "java-hard-13",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 10, b = 20;\n        System.out.println((a > b) ? a : (b > 15) ? b : 0);\n    }\n}",
    question: "What is the output?",
    options: ["20", "22", "19", "21"],
    answer: 0,
    explain: "a > b is false, so the second test runs: b > 15 is true, giving b, 20."
  },
  {
    id: "java-hard-14",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        double d = 7.0 / 2;\n        System.out.println(d);\n    }\n}",
    question: "What is the output?",
    options: ["3.0", "3.5", "3", "Aryan"],
    answer: 1,
    explain: "7.0 / 2 is floating-point division: 3.5."
  },
  {
    id: "java-hard-15",
    lang: "Java",
    level: "hard",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"  hi  \";\n        System.out.println(s.trim().length());\n    }\n}",
    question: "What is the output?",
    options: ["1", "2", "4", "3"],
    answer: 1,
    explain: "trim removes the surrounding spaces, leaving \"hi\" with length 2."
  },
  {
    id: "java-pro-1",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 5;\n        int b = a++;\n        int c = ++a;\n        System.out.println(a + \" \" + b + \" \" + c);\n    }\n}",
    question: "What is the output?",
    options: ["7 5 7", "7 6 6", "Aryan", "6 5 7"],
    answer: 0,
    explain: "a++ gives 5 and a becomes 6; ++a makes a 7 and gives 7."
  },
  {
    id: "java-pro-2",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 0;\n        System.out.println(! (a == 0));\n    }\n}",
    question: "What is the output?",
    options: ["true", "Aryan", "0", "false"],
    answer: 3,
    explain: "a == 0 is true, and !true is false."
  },
  {
    id: "java-pro-3",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 5;\n        System.out.println(~a);\n    }\n}",
    question: "What is the output?",
    options: ["-6", "-5", "Aryan", "6"],
    answer: 0,
    explain: "~ flips every bit: ~5 is -6 in two's complement."
  },
  {
    id: "java-pro-4",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s == \"Java\");\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "true", "error", "false"],
    answer: 1,
    explain: "String literals are interned, so == is true here — but .equals() is the safe way to compare strings."
  },
  {
    id: "java-pro-5",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = new String(\"Java\");\n        System.out.println(s == \"Java\");\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "error", "false", "true"],
    answer: 2,
    explain: "new String creates a different object, so == (identity) is false — use .equals() for value comparison."
  },
  {
    id: "java-pro-6",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 7;\n        System.out.println(a / 2.0 > 3);\n    }\n}",
    question: "What is the output?",
    options: ["true", "Aryan", "false", "1"],
    answer: 0,
    explain: "7 / 2.0 is 3.5, which is greater than 3, so the comparison is true."
  },
  {
    id: "java-pro-7",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        int[] arr = new int[5];\n        System.out.println(arr[3]);\n    }\n}",
    question: "What is the output?",
    options: ["0", "1", "-1", "2"],
    answer: 0,
    explain: "A new int array is filled with 0 by default, so arr[3] is 0."
  },
  {
    id: "java-pro-8",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"abc\";\n        System.out.println(s + s);\n    }\n}",
    question: "What is the output?",
    options: ["aabbcc", "abc abc", "abcabc", "Aryan"],
    answer: 2,
    explain: "+ joins the string with itself: \"abcabc\"."
  },
  {
    id: "java-pro-9",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(5 == 5 == true);\n    }\n}",
    question: "What is the output?",
    options: ["error", "Aryan", "false", "true"],
    answer: 3,
    explain: "5 == 5 is true, and true == true is true."
  },
  {
    id: "java-pro-10",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 3, y = 4;\n        System.out.println(x * y - x + y);\n    }\n}",
    question: "What is the output?",
    options: ["13", "14", "15", "12"],
    answer: 0,
    explain: "3 * 4 is 12, minus 3 is 9, plus 4 is 13."
  },
  {
    id: "java-pro-11",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        int n = 1;\n        switch (n) { case 1: System.out.print(\"one\"); case 2: System.out.print(\"two\"); default: System.out.print(\"other\"); }\n    }\n}",
    question: "What is the output?",
    options: ["one", "onetwo", "onetwoother", "Aryan"],
    answer: 2,
    explain: "case 1 matches and there is no break, so it falls through: onetwoother."
  },
  {
    id: "java-pro-12",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        int n = 2;\n        switch (n) { case 1: System.out.print(\"one\"); break; case 2: System.out.print(\"two\"); break; default: System.out.print(\"other\"); }\n    }\n}",
    question: "What is the output?",
    options: ["other", "one", "two", "Aryan"],
    answer: 2,
    explain: "n is 2, so case 2 prints two."
  },
  {
    id: "java-pro-13",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 100;\n        System.out.println(x % 7 * 2);\n    }\n}",
    question: "What is the output?",
    options: ["3", "4", "6", "5"],
    answer: 1,
    explain: "% and * run left to right: 100 % 7 is 2, then 2 * 2 is 4."
  },
  {
    id: "java-pro-14",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 10;\n        int b = a > 5 ? 1 : 0;\n        System.out.println(b * 7);\n    }\n}",
    question: "What is the output?",
    options: ["6", "7", "9", "8"],
    answer: 1,
    explain: "a > 5 is true, so b is 1, and 1 * 7 is 7."
  },
  {
    id: "java-pro-15",
    lang: "Java",
    level: "pro",
    code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.max(3, 9) + Math.min(3, 9));\n    }\n}",
    question: "What is the output?",
    options: ["12", "11", "13", "14"],
    answer: 0,
    explain: "Math.max gives 9 and Math.min gives 3, so 9 + 3 is 12."
  },
  {
    id: "java-extra-1",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 2;\n        System.out.println(a << 1 << 1);\n    }\n}",
    question: "What is the output?",
    options: ["10", "8", "9", "7"],
    answer: 1,
    explain: "Shifts run left to right: 2 << 1 is 4, then 4 << 1 is 8."
  },
  {
    id: "java-extra-2",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 5, y = 9;\n        System.out.println(x & y);\n    }\n}",
    question: "What is the output?",
    options: ["2", "3", "1", "0"],
    answer: 2,
    explain: "5 is 0101 and 9 is 1001, so 5 & 9 is 0001, which is 1."
  },
  {
    id: "java-extra-3",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 5, y = 9;\n        System.out.println(x | y);\n    }\n}",
    question: "What is the output?",
    options: ["14", "15", "12", "13"],
    answer: 3,
    explain: "5 is 0101 and 9 is 1001, so 5 | 9 is 1101, which is 13."
  },
  {
    id: "java-extra-4",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 5, y = 9;\n        System.out.println(x ^ y);\n    }\n}",
    question: "What is the output?",
    options: ["13", "11", "12", "14"],
    answer: 2,
    explain: "5 is 0101 and 9 is 1001, so 5 ^ 9 is 1100, which is 12."
  },
  {
    id: "java-extra-5",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 3;\n        int b = a++ * 2;\n        System.out.println(a + \" \" + b);\n    }\n}",
    question: "What is the output?",
    options: ["Aryan", "3 6", "4 6", "4 8"],
    answer: 2,
    explain: "a++ uses 3 in the multiplication (b = 6) and then a becomes 4."
  },
  {
    id: "java-extra-6",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 3;\n        int b = ++a * 2;\n        System.out.println(a + \" \" + b);\n    }\n}",
    question: "What is the output?",
    options: ["3 6", "4 8", "Aryan", "4 6"],
    answer: 1,
    explain: "++a makes a 4 first, then 4 * 2 is 8."
  },
  {
    id: "java-extra-7",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        int n = 10;\n        System.out.println(n -= n / 2);\n    }\n}",
    question: "What is the output?",
    options: ["6", "7", "4", "5"],
    answer: 3,
    explain: "n / 2 is 5, so n becomes 10 - 5 = 5."
  },
  {
    id: "java-extra-8",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(0.1 + 0.2);\n    }\n}",
    question: "What is the output?",
    options: ["0.30000000000000004", "0.3000000000000004", "0.3", "Aryan"],
    answer: 0,
    explain: "Binary floating point cannot represent 0.1 exactly, so 0.1 + 0.2 prints 0.30000000000000004."
  },
  {
    id: "java-extra-9",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(1 / 0.0);\n    }\n}",
    question: "What is the output?",
    options: ["0", "error", "Aryan", "Infinity"],
    answer: 3,
    explain: "Dividing a double by 0.0 gives Infinity in Java (no exception for floating point)."
  },
  {
    id: "java-extra-10",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, 10, 15, 20};\n        System.out.println(a.length);\n    }\n}",
    question: "What is the output?",
    options: ["4", "5", "6", "3"],
    answer: 0,
    explain: "The array has 4 elements."
  },
  {
    id: "java-extra-11",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 17;\n        System.out.println(x / 5 % 3);\n    }\n}",
    question: "What is the output?",
    options: ["1", "0", "-1", "2"],
    answer: 1,
    explain: "/ and % run left to right: 17 / 5 is 3, then 3 % 3 is 0."
  },
  {
    id: "java-extra-12",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 4;\n        int b = a * 2;\n        a++;\n        System.out.println(a + \" \" + b);\n    }\n}",
    question: "What is the output?",
    options: ["5 8", "Aryan", "5 10", "4 8"],
    answer: 0,
    explain: "b is 4 * 2 = 8, then a++ makes a 5."
  },
  {
    id: "java-extra-13",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s.length() + \" \" + s.charAt(0));\n    }\n}",
    question: "What is the output?",
    options: ["4J", "Aryan", "4 J", "78"],
    answer: 2,
    explain: "length() is 4 and charAt(0) is 'J'. The + with the string \" \" in the middle turns the whole expression into concatenation, giving \"4 J\"."
  },
  {
    id: "java-extra-14",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        int x = 2;\n        x = x * x + 1;\n        System.out.println(x);\n    }\n}",
    question: "What is the output?",
    options: ["4", "6", "5", "7"],
    answer: 2,
    explain: "2 * 2 + 1 is 5."
  },
  {
    id: "java-extra-15",
    lang: "Java",
    level: "extraordinary",
    code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"5\" + 2 + 3);\n    }\n}",
    question: "What is the output?",
    options: ["55", "10", "Aryan", "523"],
    answer: 3,
    explain: "+ runs left to right: \"5\" + 2 is \"52\", then \"52\" + 3 is \"523\"."
  },
  {
    id: "js-easy-1",
    lang: "JavaScript",
    level: "easy",
    code: "console.log(7 + 5);",
    question: "What is the output?",
    options: ["14", "13", "12", "11"],
    answer: 2,
    explain: "7 + 5 is 12."
  },
  {
    id: "js-easy-2",
    lang: "JavaScript",
    level: "easy",
    code: "console.log(9 - 4);",
    question: "What is the output?",
    options: ["6", "7", "5", "4"],
    answer: 2,
    explain: "9 - 4 is 5."
  },
  {
    id: "js-easy-3",
    lang: "JavaScript",
    level: "easy",
    code: "console.log(3 * 4);",
    question: "What is the output?",
    options: ["11", "12", "14", "13"],
    answer: 1,
    explain: "3 * 4 is 12."
  },
  {
    id: "js-easy-4",
    lang: "JavaScript",
    level: "easy",
    code: "console.log(7 / 2);",
    question: "What is the output?",
    options: ["Aryan", "3", "3.5", "4"],
    answer: 2,
    explain: "JavaScript division is floating-point: 7 / 2 is 3.5."
  },
  {
    id: "js-easy-5",
    lang: "JavaScript",
    level: "easy",
    code: "console.log(7 % 2);",
    question: "What is the output?",
    options: ["3", "2", "0", "1"],
    answer: 3,
    explain: "7 divided by 2 leaves remainder 1."
  },
  {
    id: "js-easy-6",
    lang: "JavaScript",
    level: "easy",
    code: "console.log(2 ** 4);",
    question: "What is the output?",
    options: ["17", "15", "16", "18"],
    answer: 2,
    explain: "2 ** 4 is 16."
  },
  {
    id: "js-easy-7",
    lang: "JavaScript",
    level: "easy",
    code: "console.log(\"hi\" + \"!\" );",
    question: "What is the output?",
    options: ["hi !", "Aryan", "hi", "hi!"],
    answer: 3,
    explain: "+ joins the strings: \"hi!\"."
  },
  {
    id: "js-easy-8",
    lang: "JavaScript",
    level: "easy",
    code: "console.log(\"hello\".length);",
    question: "What is the output?",
    options: ["5", "6", "7", "4"],
    answer: 0,
    explain: "\"hello\" has 5 characters."
  },
  {
    id: "js-easy-9",
    lang: "JavaScript",
    level: "easy",
    code: "let a = [1, 2, 3];\nconsole.log(a.length);",
    question: "What is the output?",
    options: ["2", "4", "3", "5"],
    answer: 2,
    explain: "The array has 3 items."
  },
  {
    id: "js-easy-10",
    lang: "JavaScript",
    level: "easy",
    code: "let a = [1, 2, 3];\na.push(4);\nconsole.log(a.length);",
    question: "What is the output?",
    options: ["4", "3", "6", "5"],
    answer: 0,
    explain: "push adds one item, so the length becomes 4."
  },
  {
    id: "js-easy-11",
    lang: "JavaScript",
    level: "easy",
    code: "for (let i = 0; i < 3; i++) console.log(i);",
    question: "What is the output?",
    options: ["0\n1\n2", "1\n2\n3", "0 1 2", "Aryan"],
    answer: 0,
    explain: "The loop prints 0, 1, 2, each on its own line."
  },
  {
    id: "js-easy-12",
    lang: "JavaScript",
    level: "easy",
    code: "console.log(Boolean(0));",
    question: "What is the output?",
    options: ["Aryan", "0", "true", "false"],
    answer: 3,
    explain: "0 is falsy, so Boolean(0) is false."
  },
  {
    id: "js-easy-13",
    lang: "JavaScript",
    level: "easy",
    code: "console.log(5 > 3 && 2 < 4);",
    question: "What is the output?",
    options: ["1", "true", "Aryan", "false"],
    answer: 1,
    explain: "Both comparisons are true, so && is true."
  },
  {
    id: "js-easy-14",
    lang: "JavaScript",
    level: "easy",
    code: "console.log(\"PYTHON\".toLowerCase());",
    question: "What is the output?",
    options: ["Aryan", "Python", "python", "PYTHON"],
    answer: 2,
    explain: "toLowerCase converts every letter to lowercase."
  },
  {
    id: "js-easy-15",
    lang: "JavaScript",
    level: "easy",
    code: "let x = 6;\nconsole.log(x * 2);",
    question: "What is the output?",
    options: ["11", "13", "12", "14"],
    answer: 2,
    explain: "6 * 2 is 12."
  },
  {
    id: "js-inter-1",
    lang: "JavaScript",
    level: "intermediate",
    code: "console.log([3, 1, 4].sort());",
    question: "What is the output?",
    options: ["4,3,1", "[ 1, 3, 4 ]", "1,3,4", "3,1,4"],
    answer: 1,
    explain: "sort without a compare function sorts numbers as strings: 1, 3, 4 — here the result is 1,3,4."
  },
  {
    id: "js-inter-2",
    lang: "JavaScript",
    level: "intermediate",
    code: "console.log([3, 1, 4].sort((a, b) => a - b));",
    question: "What is the output?",
    options: ["[ 1, 3, 4 ]", "4,3,1", "3,1,4", "1,3,4"],
    answer: 0,
    explain: "The compare function sorts numbers numerically: 1,3,4."
  },
  {
    id: "js-inter-3",
    lang: "JavaScript",
    level: "intermediate",
    code: "console.log([1, 2, 3, 4].filter(n => n % 2 === 0));",
    question: "What is the output?",
    options: ["2,4,6", "2,4", "1,3", "[ 2, 4 ]"],
    answer: 3,
    explain: "filter keeps the even numbers: 2,4."
  },
  {
    id: "js-inter-4",
    lang: "JavaScript",
    level: "intermediate",
    code: "console.log([1, 2, 3].map(n => n * 10));",
    question: "What is the output?",
    options: ["10,20,30", "[ 10, 20, 30 ]", "11,12,13", "1,2,3"],
    answer: 1,
    explain: "map multiplies each item by 10: 1,2,3 becomes 10,20,30."
  },
  {
    id: "js-inter-5",
    lang: "JavaScript",
    level: "intermediate",
    code: "console.log(\"hello world\".split(\" \"));",
    question: "What is the output?",
    options: ["[ 'hello', 'world' ]", "hello,world", "hello world", "h,e,l,l,o"],
    answer: 0,
    explain: "split(\" \") breaks the string at each space."
  },
  {
    id: "js-inter-6",
    lang: "JavaScript",
    level: "intermediate",
    code: "let d = {a: 1, b: 2};\nconsole.log(d.a + d.b);",
    question: "What is the output?",
    options: ["4", "2", "5", "3"],
    answer: 3,
    explain: "d.a is 1 and d.b is 2, so the sum is 3."
  },
  {
    id: "js-inter-7",
    lang: "JavaScript",
    level: "intermediate",
    code: "let total = 0;\nfor (let i = 1; i <= 5; i++) if (i % 2 === 0) total += i;\nconsole.log(total);",
    question: "What is the output?",
    options: ["5", "8", "6", "7"],
    answer: 2,
    explain: "The even numbers 2 and 4 add up to 6."
  },
  {
    id: "js-inter-8",
    lang: "JavaScript",
    level: "intermediate",
    code: "console.log(\"a,b,c\".split(\",\").join(\"-\"));",
    question: "What is the output?",
    options: ["a,b,c", "Aryan", "a-b-c", "abc"],
    answer: 2,
    explain: "split breaks at commas, join reconnects with \"-\": \"a-b-c\"."
  },
  {
    id: "js-inter-9",
    lang: "JavaScript",
    level: "intermediate",
    code: "let x = 10;\nx += 5;\nx -= 3;\nconsole.log(x);",
    question: "What is the output?",
    options: ["13", "11", "14", "12"],
    answer: 3,
    explain: "10 + 5 is 15, then 15 - 3 is 12."
  },
  {
    id: "js-inter-10",
    lang: "JavaScript",
    level: "intermediate",
    code: "console.log(15 % 4 * 2);",
    question: "What is the output?",
    options: ["6", "8", "5", "7"],
    answer: 0,
    explain: "% and * run left to right: 15 % 4 is 3, then 3 * 2 is 6."
  },
  {
    id: "js-inter-11",
    lang: "JavaScript",
    level: "intermediate",
    code: "console.log(\"banana\".indexOf(\"a\"));",
    question: "What is the output?",
    options: ["3", "1", "0", "2"],
    answer: 1,
    explain: "indexOf finds the first 'a', at index 1."
  },
  {
    id: "js-inter-12",
    lang: "JavaScript",
    level: "intermediate",
    code: "let a = [1, 2, 3];\nlet b = a;\nb.push(4);\nconsole.log(a.length);",
    question: "What is the output?",
    options: ["6", "5", "3", "4"],
    answer: 3,
    explain: "b is the same array as a, so pushing through b also grows a to 4 items."
  },
  {
    id: "js-inter-13",
    lang: "JavaScript",
    level: "intermediate",
    code: "console.log(Array.from(\"abc\"));",
    question: "What is the output?",
    options: ["[ 'a', 'b', 'c' ]", "a,b,c", "[a, b, c]", "abc"],
    answer: 0,
    explain: "Array.from turns the string into an array of its characters."
  },
  {
    id: "js-inter-14",
    lang: "JavaScript",
    level: "intermediate",
    code: "function add(a, b = 10) { return a + b; }\nconsole.log(add(5));",
    question: "What is the output?",
    options: ["16", "15", "14", "17"],
    answer: 1,
    explain: "b defaults to 10, so add(5) returns 15."
  },
  {
    id: "js-inter-15",
    lang: "JavaScript",
    level: "intermediate",
    code: "console.log(\"abc\".includes(\"b\"));",
    question: "What is the output?",
    options: ["Aryan", "true", "false", "1"],
    answer: 1,
    explain: "\"abc\" contains \"b\", so includes is true."
  },
  {
    id: "js-hard-1",
    lang: "JavaScript",
    level: "hard",
    code: "function fact(n) { return n <= 1 ? 1 : n * fact(n - 1); }\nconsole.log(fact(5));",
    question: "What is the output?",
    options: ["121", "120", "119", "122"],
    answer: 1,
    explain: "fact(5) is 5 * 4 * 3 * 2 * 1 = 120."
  },
  {
    id: "js-hard-2",
    lang: "JavaScript",
    level: "hard",
    code: "console.log([1, 2, 3, 4, 5].reduce((a, b) => a + b, 0));",
    question: "What is the output?",
    options: ["14", "15", "17", "16"],
    answer: 1,
    explain: "reduce adds all the numbers: 1 + 2 + 3 + 4 + 5 is 15."
  },
  {
    id: "js-hard-3",
    lang: "JavaScript",
    level: "hard",
    code: "console.log([1, 2, 3].reduce((a, b) => a * b, 1));",
    question: "What is the output?",
    options: ["7", "8", "5", "6"],
    answer: 3,
    explain: "reduce multiplies all the numbers: 1 * 2 * 3 is 6."
  },
  {
    id: "js-hard-4",
    lang: "JavaScript",
    level: "hard",
    code: "console.log(2 ** 3 ** 2);",
    question: "What is the output?",
    options: ["513", "512", "514", "511"],
    answer: 1,
    explain: "** is right-associative: 3 ** 2 is 9, then 2 ** 9 is 512."
  },
  {
    id: "js-hard-5",
    lang: "JavaScript",
    level: "hard",
    code: "let x = 5;\nfunction f() { let x = 9; return x; }\nconsole.log(f(), x);",
    question: "What is the output?",
    options: ["9 9", "5 5", "Aryan", "9 5"],
    answer: 3,
    explain: "The x inside f is local (9); the outer x stays 5."
  },
  {
    id: "js-hard-6",
    lang: "JavaScript",
    level: "hard",
    code: "console.log(\"a,b,c\".split(\",\"));",
    question: "What is the output?",
    options: ["a,b,c", "[a, b, c]", "[ 'a', 'b', 'c' ]", "Aryan"],
    answer: 2,
    explain: "split(\",\") breaks the string at each comma."
  },
  {
    id: "js-hard-7",
    lang: "JavaScript",
    level: "hard",
    code: "console.log(Math.min(4, 2, 9, 1), Math.max(4, 2, 9, 1));",
    question: "What is the output?",
    options: ["1 9", "9 1", "4 9", "Aryan"],
    answer: 0,
    explain: "The smallest is 1 and the largest is 9."
  },
  {
    id: "js-hard-8",
    lang: "JavaScript",
    level: "hard",
    code: "console.log(new Set([1, 2, 2, 3, 3, 3]).size);",
    question: "What is the output?",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explain: "A Set keeps only unique values: {1, 2, 3} has size 3."
  },
  {
    id: "js-hard-9",
    lang: "JavaScript",
    level: "hard",
    code: "console.log(\"hello\"[1] + \"hello\"[4]);",
    question: "What is the output?",
    options: ["Aryan", "eo", "el", "ho"],
    answer: 1,
    explain: "Index 1 is 'e' and index 4 is 'o', so the result is \"eo\"."
  },
  {
    id: "js-hard-10",
    lang: "JavaScript",
    level: "hard",
    code: "let total = 0;\nfor (let i = 0; i < 3; i++) total += i;\nconsole.log(total);",
    question: "What is the output?",
    options: ["4", "3", "2", "5"],
    answer: 1,
    explain: "0 + 1 + 2 is 3."
  },
  {
    id: "js-hard-11",
    lang: "JavaScript",
    level: "hard",
    code: "console.log(10 / 4);",
    question: "What is the output?",
    options: ["Aryan", "2", "3", "2.5"],
    answer: 3,
    explain: "JavaScript division is floating-point: 10 / 4 is 2.5."
  },
  {
    id: "js-hard-12",
    lang: "JavaScript",
    level: "hard",
    code: "console.log(7 % 3 + 1);",
    question: "What is the output?",
    options: ["4", "2", "1", "3"],
    answer: 1,
    explain: "% runs before +: 7 % 3 is 1, then 1 + 1 is 2."
  },
  {
    id: "js-hard-13",
    lang: "JavaScript",
    level: "hard",
    code: "let d = {x: 5};\nd.y = d.x + 1;\nconsole.log(d.y);",
    question: "What is the output?",
    options: ["8", "7", "6", "5"],
    answer: 2,
    explain: "d.x is 5, so d.y becomes 6."
  },
  {
    id: "js-hard-14",
    lang: "JavaScript",
    level: "hard",
    code: "console.log(\"cab\".split(\"\").sort().join(\"\"));",
    question: "What is the output?",
    options: ["Aryan", "bac", "cab", "abc"],
    answer: 3,
    explain: "split, sort and join turn \"cab\" into \"abc\"."
  },
  {
    id: "js-hard-15",
    lang: "JavaScript",
    level: "hard",
    code: "console.log([5, 2, 8].sort((a, b) => b - a));",
    question: "What is the output?",
    options: ["2,5,8", "8,5,2", "5,2,8", "[ 8, 5, 2 ]"],
    answer: 3,
    explain: "Sorting with b - a puts the largest first: 8,5,2."
  },
  {
    id: "js-pro-1",
    lang: "JavaScript",
    level: "pro",
    code: "console.log(0.1 + 0.2);",
    question: "What is the output?",
    options: ["Aryan", "0.3000000000000004", "0.3", "0.30000000000000004"],
    answer: 3,
    explain: "Binary floating point cannot represent 0.1 exactly, so 0.1 + 0.2 is 0.30000000000000004."
  },
  {
    id: "js-pro-2",
    lang: "JavaScript",
    level: "pro",
    code: "console.log([] == false, Boolean([]) == false);",
    question: "What is the output?",
    options: ["Aryan", "false false", "true true", "true false"],
    answer: 3,
    explain: "[] == false is true ([] converts to \"\" then to 0, and false is 0), but Boolean([]) is true, so Boolean([]) == false is false."
  },
  {
    id: "js-pro-3",
    lang: "JavaScript",
    level: "pro",
    code: "let a = b = [];\na.push(1);\nconsole.log(b);",
    question: "What is the output?",
    options: ["[ 1 ]", "[]", "Aryan", "[1, 1]"],
    answer: 0,
    explain: "a and b are the same array, so pushing through a shows up in b."
  },
  {
    id: "js-pro-4",
    lang: "JavaScript",
    level: "pro",
    code: "console.log([1, 2, 3] == [1, 2, 3], [1, 2] === [1, 2]);",
    question: "What is the output?",
    options: ["true true", "true false", "Aryan", "false false"],
    answer: 3,
    explain: "Arrays are objects compared by reference: two different arrays are never equal, so both are false."
  },
  {
    id: "js-pro-5",
    lang: "JavaScript",
    level: "pro",
    code: "console.log(1 < 2 < 3, 3 > 2 > 1);",
    question: "What is the output?",
    options: ["false false", "true true", "Aryan", "true false"],
    answer: 3,
    explain: "Comparisons run left to right: 1 < 2 is true, then true < 3 is true (true becomes 1); 3 > 2 is true, then true > 1 is false (1 > 1 is false)."
  },
  {
    id: "js-pro-6",
    lang: "JavaScript",
    level: "pro",
    code: "console.log([true, true, false, true].filter(Boolean).length);",
    question: "What is the output?",
    options: ["2", "5", "4", "3"],
    answer: 3,
    explain: "filter(Boolean) keeps the three true values, so the length is 3."
  },
  {
    id: "js-pro-7",
    lang: "JavaScript",
    level: "pro",
    code: "console.log(\"5\" - 2, \"5\" + 2);",
    question: "What is the output?",
    options: ["3 52", "3 7", "Aryan", "52 3"],
    answer: 0,
    explain: "- converts to numbers (5 - 2 = 3) while + with a string concatenates (\"52\")."
  },
  {
    id: "js-pro-8",
    lang: "JavaScript",
    level: "pro",
    code: "console.log(typeof null, typeof undefined);",
    question: "What is the output?",
    options: ["null undefined", "Aryan", "object object", "object undefined"],
    answer: 3,
    explain: "typeof null is famously \"object\" (a historic bug) and typeof undefined is \"undefined\"."
  },
  {
    id: "js-pro-9",
    lang: "JavaScript",
    level: "pro",
    code: "console.log(null == undefined, null === undefined);",
    question: "What is the output?",
    options: ["Aryan", "false false", "true true", "true false"],
    answer: 3,
    explain: "== treats null and undefined as equal, but === checks type too, so they are not strictly equal."
  },
  {
    id: "js-pro-10",
    lang: "JavaScript",
    level: "pro",
    code: "console.log([1, 2, 3].map(n => n * 2).filter(n => n > 2));",
    question: "What is the output?",
    options: ["4,6", "[ 4, 6 ]", "2,4", "2,4,6"],
    answer: 1,
    explain: "map doubles to 2,4,6, then filter keeps values over 2: 4,6."
  },
  {
    id: "js-pro-11",
    lang: "JavaScript",
    level: "pro",
    code: "console.log([3, 1, 2].sort((a, b) => -a + b));",
    question: "What is the output?",
    options: ["1,2,3", "3,2,1", "3,1,2", "[ 3, 2, 1 ]"],
    answer: 3,
    explain: "The compare function -a + b is b - a, which sorts largest first: 3,2,1."
  },
  {
    id: "js-pro-12",
    lang: "JavaScript",
    level: "pro",
    code: "console.log(\"Python\".slice(0, 6, 2));",
    question: "What is the output?",
    options: ["Pyt", "Python", "Aryan", "Pto"],
    answer: 1,
    explain: "slice does not take a step argument — the third argument is ignored, so slice(0, 6) gives \"Python\"."
  },
  {
    id: "js-pro-13",
    lang: "JavaScript",
    level: "pro",
    code: "let x = 10;\nconsole.log(x > 5 ? x : 0, x < 5 ? x : 9);",
    question: "What is the output?",
    options: ["Aryan", "0 9", "10 9", "10 0"],
    answer: 2,
    explain: "x is 10, which is > 5 (so 10) and not < 5 (so 9)."
  },
  {
    id: "js-pro-14",
    lang: "JavaScript",
    level: "pro",
    code: "console.log(Math.floor(7.8), Math.ceil(7.2), Math.round(7.5));",
    question: "What is the output?",
    options: ["8 8 7", "7 7 8", "Aryan", "7 8 8"],
    answer: 3,
    explain: "floor is 7, ceil is 8, and round(7.5) rounds up to 8."
  },
  {
    id: "js-pro-15",
    lang: "JavaScript",
    level: "pro",
    code: "console.log(\"a\" + 1 + 2, 1 + 2 + \"a\");",
    question: "What is the output?",
    options: ["a3 3a", "Aryan", "12a 3a", "a12 3a"],
    answer: 3,
    explain: "+ runs left to right: \"a\" + 1 is \"a1\", then + 2 is \"a12\"; 1 + 2 is 3, then 3 + \"a\" is \"3a\"."
  },
  {
    id: "js-extra-1",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log(2 * 3 + 4 * 5);",
    question: "What is the output?",
    options: ["27", "25", "26", "28"],
    answer: 2,
    explain: "* runs before +: 6 + 20 = 26."
  },
  {
    id: "js-extra-3",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log(5 % -3, -5 % 3);",
    question: "What is the output?",
    options: ["2 -2", "Aryan", "2 2", "-2 2"],
    answer: 0,
    explain: "In JavaScript % takes the sign of the dividend: 5 % -3 is 2 and -5 % 3 is -2."
  },
  {
    id: "js-extra-4",
    lang: "JavaScript",
    level: "extraordinary",
    code: "let a = [1, 2];\nconsole.log(a.concat([3]));",
    question: "What is the output?",
    options: ["[ 1, 2, 3 ]", "1,2,3", "1,2", "1,2,[3]"],
    answer: 0,
    explain: "concat returns a new array [1, 2, 3] without changing a."
  },
  {
    id: "js-extra-5",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log(\"a\\nb\".length);",
    question: "What is the output?",
    options: ["4", "2", "3", "Aryan"],
    answer: 2,
    explain: "\\n is one newline character, so the string has 3 characters."
  },
  {
    id: "js-extra-6",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log(10 % -3, -10 % 3);",
    question: "What is the output?",
    options: ["1 1", "Aryan", "-1 1", "1 -1"],
    answer: 3,
    explain: "10 % -3 is 1 and -10 % 3 is -1 in JavaScript (sign follows the dividend)."
  },
  {
    id: "js-extra-7",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log(Boolean(\"false\"), Boolean(\"\"));",
    question: "What is the output?",
    options: ["true true", "Aryan", "false false", "true false"],
    answer: 3,
    explain: "Any non-empty string is truthy — even \"false\" — while \"\" is falsy."
  },
  {
    id: "js-extra-8",
    lang: "JavaScript",
    level: "extraordinary",
    code: "let nums = [1, 2, 3];\nconsole.log(nums.slice(10));",
    question: "What is the output?",
    options: ["[]", "[1, 2, 3]", "Aryan", "[1]"],
    answer: 0,
    explain: "Slicing past the end gives an empty array."
  },
  {
    id: "js-extra-9",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log(3 * \"ab\" + \"c\");",
    question: "What is the output?",
    options: ["3abc", "NaN", "abababc", "NaNc"],
    answer: 3,
    explain: "\"ab\" * 3 is NaN (multiplication converts to numbers), then NaN + \"c\" is \"NaNc\"."
  },
  {
    id: "js-extra-10",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log([1, 2, 3].join(\"\"));",
    question: "What is the output?",
    options: ["1 2 3", "123", "Aryan", "1,2,3"],
    answer: 1,
    explain: "join(\"\") concatenates the items with nothing between them: \"123\"."
  },
  {
    id: "js-extra-11",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log([1, 2, 3, 4].find(n => n > 2));",
    question: "What is the output?",
    options: ["4", "3", "5", "2"],
    answer: 1,
    explain: "find returns the first item that passes the test: 3."
  },
  {
    id: "js-extra-12",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log([1, 2, 3, 4].findIndex(n => n > 2));",
    question: "What is the output?",
    options: ["4", "2", "1", "3"],
    answer: 1,
    explain: "findIndex returns the position of the first match: 3 is at index 2."
  },
  {
    id: "js-extra-13",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log(1 == true, 0 == false, 2 == true);",
    question: "What is the output?",
    options: ["true true false", "false false false", "Aryan", "true true true"],
    answer: 0,
    explain: "== converts types: 1 == true and 0 == false are true, but 2 == true is false (true converts to 1)."
  },
  {
    id: "js-extra-14",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log(\"2\" + \"2\" * 2);",
    question: "What is the output?",
    options: ["Aryan", "24", "222", "44"],
    answer: 1,
    explain: "* runs before +: \"2\" * 2 is 4, then \"2\" + 4 is \"24\"."
  },
  {
    id: "js-extra-15",
    lang: "JavaScript",
    level: "extraordinary",
    code: "try { let x = undefinedVar; } catch (e) { console.log(\"caught\"); }",
    question: "What is the output?",
    options: ["Aryan", "undefined", "caught", "error"],
    answer: 2,
    explain: "Reading an undeclared variable throws ReferenceError, which the catch handles and prints caught."
  },
  {
    id: "js-extra-16",
    lang: "JavaScript",
    level: "extraordinary",
    code: "console.log([1, 2, 3].includes(2), [1, 2, 3].includes(5));",
    question: "What is the output?",
    options: ["true false", "true true", "false false", "Aryan"],
    answer: 0,
    explain: "includes checks membership: 2 is in the array (true) and 5 is not (false)."
  },
  {
    id: "dsa-easy-1",
    lang: "DSA",
    level: "easy",
    code: "a = [1, 3, 5, 7, 9]\nprint(a[len(a) // 2])",
    question: "Binary search starts at the middle element. What is it?",
    options: ["6", "7", "4", "5"],
    answer: 3,
    explain: "The list has 5 items, so index 2 holds 5."
  },
  {
    id: "dsa-easy-2",
    lang: "DSA",
    level: "easy",
    code: "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)",
    question: "What is the output? (Sum of 1 to 5.)",
    options: ["17", "16", "14", "15"],
    answer: 3,
    explain: "1 + 2 + 3 + 4 + 5 is 15."
  },
  {
    id: "dsa-easy-3",
    lang: "DSA",
    level: "easy",
    code: "s = []\ns.append(1)\ns.append(2)\nprint(s.pop())",
    question: "A stack is last-in, first-out. What is printed?",
    options: ["1", "4", "2", "3"],
    answer: 2,
    explain: "pop() removes and returns the last item pushed, 2."
  },
  {
    id: "dsa-easy-4",
    lang: "DSA",
    level: "easy",
    code: "s = \"abc\"\nprint(s[::-1])",
    question: "What is the output? (Reversing a string.)",
    options: ["Aryan", "abc", "cba", "bca"],
    answer: 2,
    explain: "\"abc\" reversed is \"cba\"."
  },
  {
    id: "dsa-easy-5",
    lang: "DSA",
    level: "easy",
    code: "a = [5, 2, 8, 1]\nprint(min(a), max(a))",
    question: "What is the output?",
    options: ["Aryan", "5 8", "1 8", "8 1"],
    answer: 2,
    explain: "The smallest is 1 and the largest is 8."
  },
  {
    id: "dsa-easy-6",
    lang: "DSA",
    level: "easy",
    code: "print(len([1, 2, 3, 4, 5]))",
    question: "What is the output?",
    options: ["6", "5", "7", "4"],
    answer: 1,
    explain: "The list has 5 items."
  },
  {
    id: "dsa-easy-7",
    lang: "DSA",
    level: "easy",
    code: "a = [1, 2, 3]\nprint(a[0] + a[-1])",
    question: "What is the output?",
    options: ["3", "4", "5", "6"],
    answer: 1,
    explain: "a[0] is 1 and a[-1] is 3, so the sum is 4."
  },
  {
    id: "dsa-easy-8",
    lang: "DSA",
    level: "easy",
    code: "print(2 * 3 + 1)",
    question: "What is the output?",
    options: ["7", "9", "6", "8"],
    answer: 0,
    explain: "2 * 3 is 6, plus 1 is 7."
  },
  {
    id: "dsa-easy-9",
    lang: "DSA",
    level: "easy",
    code: "n = 6\nprint(n % 2 == 0)",
    question: "What is the output?",
    options: ["6", "False", "Aryan", "True"],
    answer: 3,
    explain: "6 is even, so the comparison is True."
  },
  {
    id: "dsa-easy-10",
    lang: "DSA",
    level: "easy",
    code: "a = [10, 20, 30]\nprint(a[1] * 2)",
    question: "What is the output?",
    options: ["39", "41", "42", "40"],
    answer: 3,
    explain: "a[1] is 20, doubled is 40."
  },
  {
    id: "dsa-easy-11",
    lang: "DSA",
    level: "easy",
    code: "print(sum([1, 2, 3, 4]))",
    question: "What is the output?",
    options: ["11", "12", "9", "10"],
    answer: 3,
    explain: "1 + 2 + 3 + 4 is 10."
  },
  {
    id: "dsa-easy-12",
    lang: "DSA",
    level: "easy",
    code: "print([1, 2, 3][::-1])",
    question: "What is the output?",
    options: ["[2, 1, 3]", "Aryan", "[3, 2, 1]", "[1, 2, 3]"],
    answer: 2,
    explain: "Reversing [1, 2, 3] gives [3, 2, 1]."
  },
  {
    id: "dsa-easy-13",
    lang: "DSA",
    level: "easy",
    code: "print(\"racecar\" == \"racecar\"[::-1])",
    question: "What is the output?",
    options: ["racecar", "False", "True", "Aryan"],
    answer: 2,
    explain: "\"racecar\" reads the same backwards, so it is a palindrome: True."
  },
  {
    id: "dsa-easy-14",
    lang: "DSA",
    level: "easy",
    code: "a = [3, 1, 2]\na.sort()\nprint(a)",
    question: "What is the output?",
    options: ["[1, 2, 3]", "Aryan", "[3, 2, 1]", "[3, 1, 2]"],
    answer: 0,
    explain: "sort orders the list as [1, 2, 3]."
  },
  {
    id: "dsa-easy-15",
    lang: "DSA",
    level: "easy",
    code: "print(10 // 3, 10 % 3)",
    question: "What is the output?",
    options: ["Aryan", "3.33 1", "3 3", "3 1"],
    answer: 3,
    explain: "10 // 3 is 3 and 10 % 3 is 1."
  },
  {
    id: "dsa-inter-1",
    lang: "DSA",
    level: "intermediate",
    code: "def binary_search(a, t):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == t: return mid\n        if a[mid] < t: lo = mid + 1\n        else: hi = mid - 1\n    return -1\nprint(binary_search([2, 5, 8, 12, 16], 12))",
    question: "What is the output?",
    options: ["4", "3", "2", "5"],
    answer: 1,
    explain: "12 is at index 3 in the sorted list."
  },
  {
    id: "dsa-inter-2",
    lang: "DSA",
    level: "intermediate",
    code: "def binary_search(a, t):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == t: return mid\n        if a[mid] < t: lo = mid + 1\n        else: hi = mid - 1\n    return -1\nprint(binary_search([2, 5, 8, 12, 16], 7))",
    question: "What is the output?",
    options: ["1", "0", "-1", "-2"],
    answer: 2,
    explain: "7 is not in the list, so binary search returns -1."
  },
  {
    id: "dsa-inter-3",
    lang: "DSA",
    level: "intermediate",
    code: "from collections import deque\nq = deque([1, 2, 3])\nq.append(4)\nprint(q.popleft(), list(q))",
    question: "What is the output? (Queue: FIFO.)",
    options: ["1 [2, 3, 4]", "Aryan", "1 [1, 2, 3]", "4 [1, 2, 3]"],
    answer: 0,
    explain: "popleft removes the front item 1, leaving [2, 3, 4]."
  },
  {
    id: "dsa-inter-4",
    lang: "DSA",
    level: "intermediate",
    code: "print(sorted([5, 2, 9, 1, 7]))",
    question: "What is the output?",
    options: ["[9, 7, 5, 2, 1]", "Aryan", "[1, 2, 5, 7, 9]", "[5, 2, 9, 1, 7]"],
    answer: 2,
    explain: "sorted orders the numbers: [1, 2, 5, 7, 9]."
  },
  {
    id: "dsa-inter-5",
    lang: "DSA",
    level: "intermediate",
    code: "a = [1, 2, 3, 4, 5]\nprint(a[1:4])",
    question: "What is the output?",
    options: ["Aryan", "[2, 3, 4]", "[2, 3, 4, 5]", "[1, 2, 3]"],
    answer: 1,
    explain: "Slicing [1:4] takes indexes 1, 2, 3: [2, 3, 4]."
  },
  {
    id: "dsa-inter-6",
    lang: "DSA",
    level: "intermediate",
    code: "def is_pal(s):\n    return s == s[::-1]\nprint(is_pal(\"madam\"), is_pal(\"hello\"))",
    question: "What is the output?",
    options: ["True False", "True True", "Aryan", "False False"],
    answer: 0,
    explain: "\"madam\" is a palindrome (True) and \"hello\" is not (False)."
  },
  {
    id: "dsa-inter-7",
    lang: "DSA",
    level: "intermediate",
    code: "counts = {}\nfor ch in \"aabbc\":\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts[\"a\"], counts[\"b\"], counts[\"c\"])",
    question: "What is the output?",
    options: ["2 2 1", "1 2 2", "Aryan", "2 1 1"],
    answer: 0,
    explain: "\"aabbc\" has two a's, two b's and one c."
  },
  {
    id: "dsa-inter-8",
    lang: "DSA",
    level: "intermediate",
    code: "print(sum(1 for x in [2, 4, 6, 7] if x % 2 == 0))",
    question: "What is the output?",
    options: ["3", "4", "5", "2"],
    answer: 0,
    explain: "Three numbers in the list are even: 2, 4, 6."
  },
  {
    id: "dsa-inter-9",
    lang: "DSA",
    level: "intermediate",
    code: "a = [1, 2, 3]\nb = [4, 5]\nprint(a + b)",
    question: "What is the output?",
    options: ["Aryan", "[1, 2, 3, 4, 5]", "[5, 7]", "[1, 2, 3]"],
    answer: 1,
    explain: "+ joins the lists: [1, 2, 3, 4, 5]."
  },
  {
    id: "dsa-inter-10",
    lang: "DSA",
    level: "intermediate",
    code: "print(list(range(0, 10, 2)))",
    question: "What is the output?",
    options: ["Aryan", "[2, 4, 6, 8]", "[0, 2, 4, 6, 8, 10]", "[0, 2, 4, 6, 8]"],
    answer: 3,
    explain: "range(0, 10, 2) gives the even numbers 0, 2, 4, 6, 8."
  },
  {
    id: "dsa-inter-11",
    lang: "DSA",
    level: "intermediate",
    code: "def second_largest(a):\n    return sorted(set(a))[-2]\nprint(second_largest([5, 1, 9, 9, 3]))",
    question: "What is the output?",
    options: ["5", "4", "7", "6"],
    answer: 0,
    explain: "The unique sorted values are [1, 3, 5, 9], so the second largest is 5."
  },
  {
    id: "dsa-inter-12",
    lang: "DSA",
    level: "intermediate",
    code: "a = [7, 3, 9, 1]\nprint(a.index(9))",
    question: "What is the output?",
    options: ["4", "1", "3", "2"],
    answer: 3,
    explain: "9 is at index 2."
  },
  {
    id: "dsa-inter-13",
    lang: "DSA",
    level: "intermediate",
    code: "print([x for x in range(10) if x % 2 == 1])",
    question: "What is the output?",
    options: ["[0, 2, 4, 6, 8]", "[1, 3, 5, 7]", "[1, 3, 5, 7, 9]", "Aryan"],
    answer: 2,
    explain: "The odd numbers below 10 are 1, 3, 5, 7, 9."
  },
  {
    id: "dsa-inter-14",
    lang: "DSA",
    level: "intermediate",
    code: "s = {1, 2, 3}\ns.add(2)\ns.add(4)\nprint(len(s))",
    question: "What is the output?",
    options: ["5", "4", "6", "3"],
    answer: 1,
    explain: "Adding 2 again changes nothing; adding 4 grows the set to 4 items."
  },
  {
    id: "dsa-inter-15",
    lang: "DSA",
    level: "intermediate",
    code: "print(max([3, 7, 2]) - min([3, 7, 2]))",
    question: "What is the output?",
    options: ["4", "6", "5", "7"],
    answer: 2,
    explain: "7 - 2 is 5."
  },
  {
    id: "dsa-hard-1",
    lang: "DSA",
    level: "hard",
    code: "def fib(n):\n    return n if n < 2 else fib(n-1) + fib(n-2)\nprint(fib(7))",
    question: "What is the output?",
    options: ["15", "14", "13", "12"],
    answer: 2,
    explain: "The Fibonacci sequence is 0, 1, 1, 2, 3, 5, 8, 13 — fib(7) is 13."
  },
  {
    id: "dsa-hard-2",
    lang: "DSA",
    level: "hard",
    code: "def fact(n):\n    return 1 if n <= 1 else n * fact(n-1)\nprint(fact(6))",
    question: "What is the output?",
    options: ["722", "721", "719", "720"],
    answer: 3,
    explain: "6! is 720."
  },
  {
    id: "dsa-hard-3",
    lang: "DSA",
    level: "hard",
    code: "a = [5, 2, 9, 1, 7]\nfor i in range(len(a)):\n    for j in range(len(a) - 1 - i):\n        if a[j] > a[j+1]:\n            a[j], a[j+1] = a[j+1], a[j]\nprint(a)",
    question: "What is the output? (Bubble sort.)",
    options: ["[9, 7, 5, 2, 1]", "[1, 2, 5, 7, 9]", "[5, 2, 9, 1, 7]", "Aryan"],
    answer: 1,
    explain: "Bubble sort orders the list: [1, 2, 5, 7, 9]."
  },
  {
    id: "dsa-hard-4",
    lang: "DSA",
    level: "hard",
    code: "def two_sum(a, t):\n    seen = {}\n    for i, x in enumerate(a):\n        if t - x in seen:\n            return (seen[t - x], i)\n        seen[x] = i\n    return None\nprint(two_sum([2, 7, 11, 15], 9))",
    question: "What is the output?",
    options: ["(1, 0)", "(0, 1)", "Aryan", "None"],
    answer: 1,
    explain: "2 + 7 is 9, at indexes 0 and 1."
  },
  {
    id: "dsa-hard-5",
    lang: "DSA",
    level: "hard",
    code: "stack = []\nfor ch in \"([{}])\":\n    if ch in \"([{\":\n        stack.append(ch)\n    else:\n        stack.pop()\nprint(len(stack))",
    question: "What is the output? (Balanced brackets.)",
    options: ["0", "1", "2", "-1"],
    answer: 0,
    explain: "Every opening bracket is matched and popped, so the stack ends empty."
  },
  {
    id: "dsa-hard-6",
    lang: "DSA",
    level: "hard",
    code: "print(sorted(\"dcba\"))",
    question: "What is the output?",
    options: ["abcd", "Aryan", "dcba", "['a', 'b', 'c', 'd']"],
    answer: 3,
    explain: "sorted returns the characters in order: ['a', 'b', 'c', 'd']."
  },
  {
    id: "dsa-hard-7",
    lang: "DSA",
    level: "hard",
    code: "a = [1, 2, 3, 4, 5]\nleft, right = 0, len(a) - 1\nwhile left < right:\n    a[left], a[right] = a[right], a[left]\n    left += 1\n    right -= 1\nprint(a)",
    question: "What is the output? (Two-pointer reverse.)",
    options: ["[5, 4, 3, 2, 1]", "[5, 4, 3]", "Aryan", "[1, 2, 3, 4, 5]"],
    answer: 0,
    explain: "Swapping from both ends reverses the list: [5, 4, 3, 2, 1]."
  },
  {
    id: "dsa-hard-8",
    lang: "DSA",
    level: "hard",
    code: "print(sum(x for x in range(1, 101) if x % 5 == 0))",
    question: "What is the output?",
    options: ["1050", "1052", "1049", "1051"],
    answer: 0,
    explain: "The multiples of 5 from 1 to 100 are 5 + 10 + ... + 100 = 1050."
  },
  {
    id: "dsa-hard-9",
    lang: "DSA",
    level: "hard",
    code: "def count_vowels(s):\n    return sum(1 for ch in s.lower() if ch in \"aeiou\")\nprint(count_vowels(\"Education\"))",
    question: "What is the output?",
    options: ["5", "7", "6", "4"],
    answer: 0,
    explain: "\"Education\" has the vowels e, u, a, i, o — five of them."
  },
  {
    id: "dsa-hard-10",
    lang: "DSA",
    level: "hard",
    code: "a = [4, 2, 4, 2, 4]\nprint(a.count(4), len(set(a)))",
    question: "What is the output?",
    options: ["2 3", "Aryan", "3 2", "3 3"],
    answer: 2,
    explain: "4 appears 3 times and the set {2, 4} has 2 unique values."
  },
  {
    id: "dsa-hard-11",
    lang: "DSA",
    level: "hard",
    code: "def merge(a, b):\n    out = []\n    i = j = 0\n    while i < len(a) and j < len(b):\n        if a[i] < b[j]:\n            out.append(a[i]); i += 1\n        else:\n            out.append(b[j]); j += 1\n    return out + a[i:] + b[j:]\nprint(merge([1, 3, 5], [2, 4, 6]))",
    question: "What is the output? (Merge step of merge sort.)",
    options: ["[1, 2, 3, 4, 5, 6]", "[1, 3, 5, 2, 4, 6]", "Aryan", "[1, 2, 3, 4, 5]"],
    answer: 0,
    explain: "Merging two sorted lists gives [1, 2, 3, 4, 5, 6]."
  },
  {
    id: "dsa-hard-12",
    lang: "DSA",
    level: "hard",
    code: "print(2 ** 10)",
    question: "What is the output?",
    options: ["1023", "1025", "1024", "1026"],
    answer: 2,
    explain: "2 to the power 10 is 1024 — the number of values in 10 bits."
  },
  {
    id: "dsa-hard-13",
    lang: "DSA",
    level: "hard",
    code: "def is_prime(n):\n    if n < 2: return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0: return False\n        i += 1\n    return True\nprint(is_prime(29), is_prime(27))",
    question: "What is the output?",
    options: ["Aryan", "True True", "False False", "True False"],
    answer: 3,
    explain: "29 is prime (True) and 27 is divisible by 3 (False)."
  },
  {
    id: "dsa-hard-14",
    lang: "DSA",
    level: "hard",
    code: "a = [[1, 2], [3, 4]]\nprint(a[1][0] + a[0][1])",
    question: "What is the output?",
    options: ["4", "5", "6", "7"],
    answer: 1,
    explain: "a[1][0] is 3 and a[0][1] is 2, so the sum is 5."
  },
  {
    id: "dsa-hard-15",
    lang: "DSA",
    level: "hard",
    code: "print(len(\"hello world\".split()))",
    question: "What is the output?",
    options: ["1", "4", "3", "2"],
    answer: 3,
    explain: "split() on whitespace gives [\"hello\", \"world\"] — 2 words."
  },
  {
    id: "dsa-pro-1",
    lang: "DSA",
    level: "pro",
    code: "def gcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a\nprint(gcd(48, 36))",
    question: "What is the output? (Euclid's algorithm.)",
    options: ["12", "11", "13", "14"],
    answer: 0,
    explain: "gcd(48, 36) is 12."
  },
  {
    id: "dsa-pro-2",
    lang: "DSA",
    level: "pro",
    code: "def lcm(a, b):\n    g = 12\n    return a * b // g\nprint(lcm(12, 18))",
    question: "What is the output?",
    options: ["17", "20", "18", "19"],
    answer: 2,
    explain: "12 * 18 / 12 is 18 — lcm(12, 18) is 18."
  },
  {
    id: "dsa-pro-3",
    lang: "DSA",
    level: "pro",
    code: "a = [1, 2, 3, 4]\nprint(a[1:3] + a[3:])",
    question: "What is the output?",
    options: ["Aryan", "[1, 2, 3, 4]", "[2, 3]", "[2, 3, 4]"],
    answer: 3,
    explain: "a[1:3] is [2, 3] and a[3:] is [4], joined: [2, 3, 4]."
  },
  {
    id: "dsa-pro-4",
    lang: "DSA",
    level: "pro",
    code: "def power(x, n):\n    return 1 if n == 0 else x * power(x, n - 1)\nprint(power(3, 4))",
    question: "What is the output?",
    options: ["82", "81", "80", "83"],
    answer: 1,
    explain: "3 to the power 4 is 81."
  },
  {
    id: "dsa-pro-5",
    lang: "DSA",
    level: "pro",
    code: "print(sorted([10, 9, 8, 7, 6, 5, 4, 3, 2, 1])[:3])",
    question: "What is the output?",
    options: ["Aryan", "[10, 9, 8]", "[1, 2]", "[1, 2, 3]"],
    answer: 3,
    explain: "Sorting gives 1..10, and the first three are [1, 2, 3]."
  },
  {
    id: "dsa-pro-6",
    lang: "DSA",
    level: "pro",
    code: "from collections import Counter\nprint(Counter(\"banana\").most_common(1))",
    question: "What is the output?",
    options: ["[('n', 2)]", "Aryan", "[('a', 3)]", "[('b', 1)]"],
    answer: 2,
    explain: "The most common letter in \"banana\" is 'a', appearing 3 times."
  },
  {
    id: "dsa-pro-7",
    lang: "DSA",
    level: "pro",
    code: "a = [5, 3, 8, 1]\nprint(sorted(a, key=lambda x: -x))",
    question: "What is the output?",
    options: ["Aryan", "[8, 5, 3, 1]", "[5, 3, 8, 1]", "[1, 3, 5, 8]"],
    answer: 1,
    explain: "Sorting by -x puts the largest first: [8, 5, 3, 1]."
  },
  {
    id: "dsa-pro-8",
    lang: "DSA",
    level: "pro",
    code: "def kadane(a):\n    best = cur = a[0]\n    for x in a[1:]:\n        cur = max(x, cur + x)\n        best = max(best, cur)\n    return best\nprint(kadane([-2, 1, -3, 4, -1, 2, 1, -5, 4]))",
    question: "What is the output? (Maximum subarray sum.)",
    options: ["6", "5", "7", "8"],
    answer: 0,
    explain: "Kadane's algorithm finds the best subarray [4, -1, 2, 1] with sum 6."
  },
  {
    id: "dsa-pro-9",
    lang: "DSA",
    level: "pro",
    code: "print([x * x for x in range(1, 6) if x % 2 == 0])",
    question: "What is the output?",
    options: ["[4, 16]", "Aryan", "[2, 4]", "[1, 4, 9, 16, 25]"],
    answer: 0,
    explain: "The even numbers 2 and 4 are squared: [4, 16]."
  },
  {
    id: "dsa-pro-10",
    lang: "DSA",
    level: "pro",
    code: "def search(a, t):\n    return t in a\nprint(search([1, 3, 5, 7], 6), search([1, 3, 5, 7], 5))",
    question: "What is the output?",
    options: ["Aryan", "True True", "True False", "False True"],
    answer: 3,
    explain: "6 is not in the list (False) and 5 is (True)."
  },
  {
    id: "dsa-pro-11",
    lang: "DSA",
    level: "pro",
    code: "print(100 // 7, 100 % 7)",
    question: "What is the output?",
    options: ["14 2", "14 14", "15 2", "Aryan"],
    answer: 0,
    explain: "100 // 7 is 14 and 100 % 7 is 2."
  },
  {
    id: "dsa-pro-12",
    lang: "DSA",
    level: "pro",
    code: "a = [2, 2, 3, 3, 3, 4]\nprint(max(set(a), key=a.count))",
    question: "What is the output?",
    options: ["3", "2", "5", "4"],
    answer: 0,
    explain: "3 appears most often (3 times), so it is the most frequent element."
  },
  {
    id: "dsa-pro-13",
    lang: "DSA",
    level: "pro",
    code: "def reverse_words(s):\n    return \" \".join(s.split()[::-1])\nprint(reverse_words(\"learn code every day\"))",
    question: "What is the output?",
    options: ["Aryan", "yad yr eve edoc nrael", "day every code learn", "learn code every day"],
    answer: 2,
    explain: "The words are reversed: \"day every code learn\"."
  },
  {
    id: "dsa-pro-14",
    lang: "DSA",
    level: "pro",
    code: "print(sum(range(1, 11)))",
    question: "What is the output?",
    options: ["54", "55", "56", "57"],
    answer: 1,
    explain: "1 + 2 + ... + 10 is 55."
  },
  {
    id: "dsa-pro-15",
    lang: "DSA",
    level: "pro",
    code: "a = [1, 2, 3, 2, 1]\nprint(a == a[::-1])",
    question: "What is the output?",
    options: ["True", "Aryan", "[1, 2, 3, 2, 1]", "False"],
    answer: 0,
    explain: "[1, 2, 3, 2, 1] reads the same forwards and backwards: True."
  },
  {
    id: "dsa-extra-1",
    lang: "DSA",
    level: "extraordinary",
    code: "def fibs(n):\n    a, b = 0, 1\n    out = []\n    for _ in range(n):\n        out.append(a)\n        a, b = b, a + b\n    return out\nprint(fibs(6))",
    question: "What is the output?",
    options: ["[1, 1, 2, 3, 5, 8]", "[0, 1, 2, 3, 5, 8]", "[0, 1, 1, 2, 3, 5]", "Aryan"],
    answer: 2,
    explain: "The first 6 Fibonacci numbers are 0, 1, 1, 2, 3, 5."
  },
  {
    id: "dsa-extra-2",
    lang: "DSA",
    level: "extraordinary",
    code: "print(2 ** 20)",
    question: "What is the output?",
    options: ["1048578", "1048575", "1048577", "1048576"],
    answer: 3,
    explain: "2 to the power 20 is 1,048,576."
  },
  {
    id: "dsa-extra-3",
    lang: "DSA",
    level: "extraordinary",
    code: "a = [3, 1, 4, 1, 5, 9, 2, 6]\nprint(sorted(a)[len(a) // 2])",
    question: "What is the output? (Median of 8 numbers, upper middle.)",
    options: ["3", "4", "5", "6"],
    answer: 1,
    explain: "Sorted: [1, 1, 2, 3, 4, 5, 6, 9]; index 4 holds 4."
  },
  {
    id: "dsa-extra-4",
    lang: "DSA",
    level: "extraordinary",
    code: "print(len(set(\"abracadabra\")))",
    question: "What is the output?",
    options: ["6", "4", "5", "7"],
    answer: 2,
    explain: "\"abracadabra\" uses the letters a, b, r, c, d — 5 unique letters."
  },
  {
    id: "dsa-extra-5",
    lang: "DSA",
    level: "extraordinary",
    code: "def count_ones(n):\n    return bin(n).count(\"1\")\nprint(count_ones(13), count_ones(255))",
    question: "What is the output?",
    options: ["3 8", "Aryan", "3 7", "2 8"],
    answer: 0,
    explain: "13 is binary 1101 (three 1s) and 255 is eight 1s."
  },
  {
    id: "dsa-extra-6",
    lang: "DSA",
    level: "extraordinary",
    code: "print(sum(i * i for i in range(1, 6)))",
    question: "What is the output?",
    options: ["55", "54", "57", "56"],
    answer: 0,
    explain: "1 + 4 + 9 + 16 + 25 is 55."
  },
  {
    id: "dsa-extra-7",
    lang: "DSA",
    level: "extraordinary",
    code: "a = [10, 20, 30, 40]\nprint(a[-2:])",
    question: "What is the output?",
    options: ["[40]", "[30, 40]", "Aryan", "[20, 30]"],
    answer: 1,
    explain: "The last two elements are [30, 40]."
  },
  {
    id: "dsa-extra-8",
    lang: "DSA",
    level: "extraordinary",
    code: "def digits(n):\n    return len(str(abs(n)))\nprint(digits(12345), digits(-99))",
    question: "What is the output?",
    options: ["5 3", "5 2", "6 2", "Aryan"],
    answer: 1,
    explain: "12345 has 5 digits and 99 has 2."
  },
  {
    id: "dsa-extra-9",
    lang: "DSA",
    level: "extraordinary",
    code: "print(7 * 8 - 6 * 5)",
    question: "What is the output?",
    options: ["27", "28", "26", "25"],
    answer: 2,
    explain: "56 - 30 is 26."
  },
  {
    id: "dsa-extra-10",
    lang: "DSA",
    level: "extraordinary",
    code: "a = [1, 2, 3, 4, 5, 6]\nprint(a[::2])",
    question: "What is the output?",
    options: ["[2, 4, 6]", "[1, 2, 3]", "[1, 3, 5]", "Aryan"],
    answer: 2,
    explain: "Slicing with step 2 takes indexes 0, 2, 4: [1, 3, 5]."
  },
  {
    id: "dsa-extra-11",
    lang: "DSA",
    level: "extraordinary",
    code: "print(3 ** 3 ** 1)",
    question: "What is the output?",
    options: ["27", "29", "26", "28"],
    answer: 0,
    explain: "** is right-associative: 3 ** 1 is 3, then 3 ** 3 is 27."
  },
  {
    id: "dsa-extra-12",
    lang: "DSA",
    level: "extraordinary",
    code: "def is_even(n):\n    return n & 1 == 0\nprint(is_even(42), is_even(43))",
    question: "What is the output?",
    options: ["Aryan", "False False", "True True", "True False"],
    answer: 3,
    explain: "42 is even (True) and 43 is odd (False). & binds tighter than ==, so n & 1 == 0 means (n & 1) == 0: the last bit is 0 for even numbers and 1 for odd ones."
  },
  {
    id: "dsa-extra-13",
    lang: "DSA",
    level: "extraordinary",
    code: "print([n for n in range(2, 20) if all(n % d for d in range(2, n))][:5])",
    question: "What is the output? (First 5 primes.)",
    options: ["[2, 3, 5, 7]", "[3, 5, 7, 11, 13]", "[2, 3, 5, 7, 11]", "Aryan"],
    answer: 2,
    explain: "The primes below 20 start 2, 3, 5, 7, 11."
  },
  {
    id: "dsa-extra-14",
    lang: "DSA",
    level: "extraordinary",
    code: "print(abs(-7) + abs(3))",
    question: "What is the output?",
    options: ["10", "11", "12", "9"],
    answer: 0,
    explain: "7 + 3 is 10."
  },
  {
    id: "dsa-extra-15",
    lang: "DSA",
    level: "extraordinary",
    code: "print(999 // 100, 999 % 100)",
    question: "What is the output?",
    options: ["10 99", "9 9", "Aryan", "9 99"],
    answer: 3,
    explain: "999 // 100 is 9 and 999 % 100 is 99."
  },
  {
    id: "sql-easy-1",
    lang: "SQL",
    level: "easy",
    code: "SELECT COUNT(*) FROM students;",
    question: "What does this query return?",
    options: ["8", "5", "7", "6"],
    answer: 3,
    explain: "There are 6 rows in students."
  },
  {
    id: "sql-easy-2",
    lang: "SQL",
    level: "easy",
    code: "SELECT COUNT(*) FROM students WHERE course = 'BCA';",
    question: "What does this query return?",
    options: ["3", "5", "4", "6"],
    answer: 2,
    explain: "Four of the six students are on the BCA course."
  },
  {
    id: "sql-easy-3",
    lang: "SQL",
    level: "easy",
    code: "SELECT MAX(marks) FROM students;",
    question: "What does this query return?",
    options: ["91", "93", "92", "90"],
    answer: 0,
    explain: "The highest marks value is 91 (Priya)."
  },
  {
    id: "sql-easy-4",
    lang: "SQL",
    level: "easy",
    code: "SELECT MIN(marks) FROM students;",
    question: "What does this query return?",
    options: ["59", "57", "60", "58"],
    answer: 3,
    explain: "The lowest marks value is 58 (Arjun)."
  },
  {
    id: "sql-easy-5",
    lang: "SQL",
    level: "easy",
    code: "SELECT name FROM students WHERE id = 1;",
    question: "What does this query return?",
    options: ["Aryan", "Priya", "Meera", "Rahul"],
    answer: 0,
    explain: "The student with id 1 is Aryan."
  },
  {
    id: "sql-easy-6",
    lang: "SQL",
    level: "easy",
    code: "SELECT marks FROM students WHERE name = 'Priya';",
    question: "What does this query return?",
    options: ["90", "93", "92", "91"],
    answer: 3,
    explain: "Priya scored 91."
  },
  {
    id: "sql-easy-7",
    lang: "SQL",
    level: "easy",
    code: "SELECT COUNT(*) FROM orders;",
    question: "What does this query return?",
    options: ["5", "7", "6", "8"],
    answer: 2,
    explain: "There are 6 rows in orders."
  },
  {
    id: "sql-easy-8",
    lang: "SQL",
    level: "easy",
    code: "SELECT COUNT(*) FROM orders WHERE item = 'Notebook';",
    question: "What does this query return?",
    options: ["3", "2", "5", "4"],
    answer: 0,
    explain: "Three orders are for a Notebook."
  },
  {
    id: "sql-easy-9",
    lang: "SQL",
    level: "easy",
    code: "SELECT SUM(price) FROM orders WHERE item = 'Pen';",
    question: "What does this query return?",
    options: ["42", "39", "40", "41"],
    answer: 2,
    explain: "Two pens at 20 each total 40."
  },
  {
    id: "sql-easy-10",
    lang: "SQL",
    level: "easy",
    code: "SELECT COUNT(*) FROM students WHERE marks >= 80;",
    question: "What does this query return?",
    options: ["5", "4", "3", "2"],
    answer: 2,
    explain: "Aryan (82), Priya (91) and Sana (88) scored 80 or more: 3 students."
  },
  {
    id: "sql-easy-11",
    lang: "SQL",
    level: "easy",
    code: "SELECT COUNT(*) FROM students WHERE marks < 60;",
    question: "What does this query return?",
    options: ["0", "1", "3", "2"],
    answer: 1,
    explain: "Only Arjun (58) scored below 60."
  },
  {
    id: "sql-easy-12",
    lang: "SQL",
    level: "easy",
    code: "SELECT name FROM students WHERE course = 'BSc';",
    question: "What does this query return?",
    options: ["Meera", "Meera, Sana", "Sana", "Meera Sana"],
    answer: 1,
    explain: "Meera and Sana are on the BSc course."
  },
  {
    id: "sql-easy-13",
    lang: "SQL",
    level: "easy",
    code: "SELECT MAX(price) FROM orders;",
    question: "What does this query return?",
    options: ["500", "501", "499", "498"],
    answer: 2,
    explain: "The most expensive order is the Bag at 499."
  },
  {
    id: "sql-easy-14",
    lang: "SQL",
    level: "easy",
    code: "SELECT MIN(price) FROM orders;",
    question: "What is the output?",
    options: ["19", "22", "20", "21"],
    answer: 2,
    explain: "The cheapest order is a Pen at 20."
  },
  {
    id: "sql-easy-15",
    lang: "SQL",
    level: "easy",
    code: "SELECT COUNT(DISTINCT course) FROM students;",
    question: "What does this query return?",
    options: ["4", "3", "2", "1"],
    answer: 2,
    explain: "The students are on two courses: BCA and BSc."
  },
  {
    id: "sql-inter-1",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT AVG(marks) FROM students WHERE course = 'BCA';",
    question: "What does this query return?",
    options: ["76.6", "73.75", "76", "77"],
    answer: 1,
    explain: "BCA marks are 82 + 91 + 64 + 58 = 295; 295 / 4 is 73.75."
  },
  {
    id: "sql-inter-2",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT name FROM students ORDER BY marks DESC LIMIT 1;",
    question: "What does this query return?",
    options: ["Sana", "Rahul", "Priya", "Aryan"],
    answer: 2,
    explain: "Priya has the highest marks (91)."
  },
  {
    id: "sql-inter-3",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT name FROM students ORDER BY marks ASC LIMIT 1;",
    question: "What does this query return?",
    options: ["Aryan", "Rahul", "Arjun", "Meera"],
    answer: 2,
    explain: "Arjun has the lowest marks (58)."
  },
  {
    id: "sql-inter-4",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT COUNT(*) FROM students WHERE name LIKE 'A%';",
    question: "What does this query return?",
    options: ["3", "4", "2", "1"],
    answer: 2,
    explain: "Two names start with A: Aryan and Arjun."
  },
  {
    id: "sql-inter-5",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT SUM(price) FROM orders WHERE student_id = 1;",
    question: "What does this query return?",
    options: ["171", "170", "169", "168"],
    answer: 2,
    explain: "Aryan's orders are a Notebook (149) and a Pen (20): 169 in total."
  },
  {
    id: "sql-inter-6",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT COUNT(*) FROM orders WHERE price > 100;",
    question: "What does this query return?",
    options: ["3", "6", "5", "4"],
    answer: 3,
    explain: "The Notebook orders (3) and the Bag (1) cost more than 100: 4 orders."
  },
  {
    id: "sql-inter-7",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT course, COUNT(*) FROM students GROUP BY course ORDER BY course;",
    question: "What does this query return?",
    options: ["BCA 4, BSc 2", "BCA 5 BSc 2", "BCA 5 BSc 1", "BCA 2 BSc 5"],
    answer: 0,
    explain: "BCA has 4 students and BSc has 2."
  },
  {
    id: "sql-inter-8",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT name FROM students WHERE marks BETWEEN 70 AND 90 ORDER BY name;",
    question: "What does this query return?",
    options: ["Meera Sana", "Aryan, Meera, Sana", "Aryan Meera Sana", "Aryan Sana"],
    answer: 1,
    explain: "Aryan (82), Meera (75) and Sana (88) are between 70 and 90."
  },
  {
    id: "sql-inter-9",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT AVG(marks) FROM students;",
    question: "What does this query return?",
    options: ["Aryan", "76.33333333333333", "76", "76.33"],
    answer: 1,
    explain: "Total marks are 82+91+64+75+58+88 = 458; 458 / 6 is 76.333... (SQLite prints 76.33333333333333)."
  },
  {
    id: "sql-inter-10",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT item, COUNT(*) FROM orders GROUP BY item ORDER BY item;",
    question: "What does this query return?",
    options: ["Notebook 3 Pen 2 Bag 1", "Bag 1, Notebook 3, Pen 2", "Bag 1 Notebook 2 Pen 3", "Bag 1 Notebook 3 Pen 2"],
    answer: 1,
    explain: "Bag 1, Notebook 3, Pen 2 — in alphabetical item order."
  },
  {
    id: "sql-inter-11",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT name FROM students WHERE marks > (SELECT AVG(marks) FROM students) ORDER BY name;",
    question: "What does this query return?",
    options: ["Aryan, Priya, Sana", "Aryan Priya Sana", "Aryan Priya", "Priya Sana"],
    answer: 0,
    explain: "The average is 76.33; Aryan (82), Priya (91) and Sana (88) are above it."
  },
  {
    id: "sql-inter-12",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT COUNT(*) FROM students WHERE course = 'BCA' AND marks >= 80;",
    question: "What does this query return?",
    options: ["2", "4", "1", "3"],
    answer: 0,
    explain: "Aryan, Priya and Sana are BCA students with 80 or more: 3."
  },
  {
    id: "sql-inter-13",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT SUM(price) FROM orders;",
    question: "What does this query return?",
    options: ["985", "987", "986", "988"],
    answer: 2,
    explain: "149 + 20 + 149 + 499 + 20 + 149 is 1086."
  },
  {
    id: "sql-inter-14",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT name FROM students ORDER BY name LIMIT 2;",
    question: "What does this query return?",
    options: ["Arjun Meera", "Arjun Aryan", "Arjun, Aryan", "Aryan Arjun"],
    answer: 2,
    explain: "Alphabetically the first two names are Arjun and Aryan."
  },
  {
    id: "sql-inter-15",
    lang: "SQL",
    level: "intermediate",
    code: "SELECT DISTINCT item FROM orders ORDER BY item;",
    question: "What does this query return?",
    options: ["Bag Notebook Pen", "Bag Pen Notebook", "Bag, Notebook, Pen", "Notebook Pen Bag"],
    answer: 2,
    explain: "The distinct items are Bag, Notebook and Pen."
  },
  {
    id: "sql-hard-1",
    lang: "SQL",
    level: "hard",
    code: "SELECT s.name, COUNT(o.id) FROM students s LEFT JOIN orders o ON o.student_id = s.id GROUP BY s.id ORDER BY s.id;",
    question: "What does this query return?",
    options: ["Aryan 2 Priya 2 Rahul 1 Meera 1 Arjun 1 Sana 1", "Aryan 2 Priya 2 Rahul 1 Meera 1 Arjun 0 Sana 0", "Aryan 1 Priya 1 Rahul 1 Meera 1 Arjun 0 Sana 0", "Aryan 2, Priya 2, Rahul 1, Meera 1, Arjun 0, Sana 0"],
    answer: 3,
    explain: "Order counts per student: Aryan 2, Priya 2, Rahul 1, Meera 1, Arjun 0, Sana 0."
  },
  {
    id: "sql-hard-2",
    lang: "SQL",
    level: "hard",
    code: "SELECT name FROM students WHERE id IN (SELECT student_id FROM orders WHERE price > 400);",
    question: "What does this query return?",
    options: ["Priya", "Rahul", "Aryan", "Meera"],
    answer: 1,
    explain: "Only the Bag order costs over 400, and it belongs to Rahul (student 3)."
  },
  {
    id: "sql-hard-3",
    lang: "SQL",
    level: "hard",
    code: "SELECT course, AVG(marks) FROM students GROUP BY course ORDER BY course;",
    question: "What does this query return?",
    options: ["BCA 73.75, BSc 81.5", "BCA 76.6 BSc 81", "BCA 81.5 BSc 76.6", "BCA 76.6 BSc 81.5"],
    answer: 0,
    explain: "BCA average is 295 / 4 = 73.75; BSc average is (75 + 88) / 2 = 81.5."
  },
  {
    id: "sql-hard-4",
    lang: "SQL",
    level: "hard",
    code: "SELECT name FROM students WHERE marks = (SELECT MAX(marks) FROM students);",
    question: "What does this query return?",
    options: ["Aryan", "Priya", "Rahul", "Sana"],
    answer: 1,
    explain: "The highest marks (91) belong to Priya."
  },
  {
    id: "sql-hard-5",
    lang: "SQL",
    level: "hard",
    code: "SELECT COUNT(*) FROM students WHERE marks > 80 AND course = 'BSc';",
    question: "What does this query return?",
    options: ["1", "2", "0", "3"],
    answer: 0,
    explain: "Only Sana (88) is a BSc student above 80."
  },
  {
    id: "sql-hard-6",
    lang: "SQL",
    level: "hard",
    code: "SELECT item FROM orders GROUP BY item HAVING COUNT(*) > 1 ORDER BY item;",
    question: "What does this query return?",
    options: ["Notebook Pen", "Notebook", "Bag Notebook Pen", "Notebook, Pen"],
    answer: 3,
    explain: "Notebook (3 orders) and Pen (2 orders) appear more than once; Bag appears once."
  },
  {
    id: "sql-hard-7",
    lang: "SQL",
    level: "hard",
    code: "SELECT s.name FROM students s JOIN orders o ON o.student_id = s.id WHERE o.item = 'Bag';",
    question: "What does this query return?",
    options: ["Priya", "Aryan", "Rahul", "Meera"],
    answer: 2,
    explain: "The Bag was ordered by Rahul."
  },
  {
    id: "sql-hard-8",
    lang: "SQL",
    level: "hard",
    code: "SELECT name, marks FROM students ORDER BY marks DESC LIMIT 2;",
    question: "What does this query return?",
    options: ["Sana 88 Priya 91", "Priya 91 Aryan 82", "Priya 91, Sana 88", "Priya 91 Sana 88"],
    answer: 2,
    explain: "The top two are Priya (91) and Sana (88)."
  },
  {
    id: "sql-hard-9",
    lang: "SQL",
    level: "hard",
    code: "SELECT COUNT(*) FROM (SELECT DISTINCT student_id FROM orders);",
    question: "What does this query return?",
    options: ["4", "6", "5", "3"],
    answer: 0,
    explain: "Four different students placed orders: Aryan, Priya, Rahul and Meera."
  },
  {
    id: "sql-hard-10",
    lang: "SQL",
    level: "hard",
    code: "SELECT name FROM students WHERE LENGTH(name) = 5 ORDER BY name;",
    question: "What does this query return?",
    options: ["Aryan Meera", "Priya Sana", "Arjun, Aryan, Meera, Priya, Rahul", "Meera Priya"],
    answer: 2,
    explain: "Aryan and Meera both have 5-letter names; Priya also has 5 letters."
  },
  {
    id: "sql-hard-11",
    lang: "SQL",
    level: "hard",
    code: "SELECT UPPER(name) FROM students WHERE id = 2;",
    question: "What does this query return?",
    options: ["Priya", "priya", "PRIYA", "Aryan"],
    answer: 2,
    explain: "UPPER converts Priya to PRIYA."
  },
  {
    id: "sql-hard-12",
    lang: "SQL",
    level: "hard",
    code: "SELECT name FROM students WHERE name LIKE '%a' ORDER BY name;",
    question: "What does this query return?",
    options: ["Aryan Priya", "Meera, Priya, Sana", "Meera Sana", "Meera Priya Sana"],
    answer: 1,
    explain: "Names ending in 'a' are Meera, Priya and Sana."
  },
  {
    id: "sql-hard-13",
    lang: "SQL",
    level: "hard",
    code: "SELECT ROUND(AVG(marks), 1) FROM students;",
    question: "What does this query return?",
    options: ["76", "76.33", "76.3", "Aryan"],
    answer: 2,
    explain: "The average is 76.333..., rounded to one decimal place: 76.3."
  },
  {
    id: "sql-hard-14",
    lang: "SQL",
    level: "hard",
    code: "SELECT student_id, SUM(price) FROM orders GROUP BY student_id ORDER BY student_id;",
    question: "What does this query return?",
    options: ["1 169 2 149 3 499 4 169", "1 149 2 149 3 499 4 149", "1 169, 2 169, 3 499, 4 149", "1 169 2 169 3 499 4 149"],
    answer: 2,
    explain: "Totals per student: 1: 169, 2: 169, 3: 499, 4: 149."
  },
  {
    id: "sql-hard-15",
    lang: "SQL",
    level: "hard",
    code: "SELECT COUNT(*) FROM students s WHERE EXISTS (SELECT 1 FROM orders o WHERE o.student_id = s.id AND o.price < 50);",
    question: "What does this query return?",
    options: ["3", "4", "2", "1"],
    answer: 2,
    explain: "Aryan and Priya both ordered a Pen at 20, so 2 students match."
  },
  {
    id: "sql-pro-1",
    lang: "SQL",
    level: "pro",
    code: "SELECT name FROM students WHERE marks > (SELECT MAX(marks) FROM students WHERE course = 'BSc');",
    question: "What does this query return?",
    options: ["Aryan", "Priya Sana", "Priya", "Sana"],
    answer: 2,
    explain: "BSc marks are 75 and 88, so a student must beat 88: Priya (91) only."
  },
  {
    id: "sql-pro-2",
    lang: "SQL",
    level: "pro",
    code: "SELECT CASE WHEN marks >= 90 THEN 'A' WHEN marks >= 75 THEN 'B' ELSE 'C' END FROM students WHERE id = 1;",
    question: "What does this query return?",
    options: ["A", "Aryan", "C", "B"],
    answer: 3,
    explain: "Aryan scored 82, which is in the B band (75-89)."
  },
  {
    id: "sql-pro-3",
    lang: "SQL",
    level: "pro",
    code: "SELECT CASE WHEN marks >= 90 THEN 'A' WHEN marks >= 75 THEN 'B' ELSE 'C' END FROM students WHERE id = 3;",
    question: "What does this query return?",
    options: ["B", "C", "Aryan", "A"],
    answer: 1,
    explain: "Rahul scored 64, which is in the C band (below 75)."
  },
  {
    id: "sql-pro-4",
    lang: "SQL",
    level: "pro",
    code: "SELECT COUNT(*) FROM students WHERE marks IN (SELECT marks FROM students WHERE course = 'BSc');",
    question: "What does this query return?",
    options: ["2", "1", "4", "3"],
    answer: 0,
    explain: "BSc marks are 75 and 88; no BCA student has 75 or 88, so only the 2 BSc students match."
  },
  {
    id: "sql-pro-5",
    lang: "SQL",
    level: "pro",
    code: "SELECT COALESCE(NULL, 'fallback');",
    question: "What does this query return?",
    options: ["", "NULL", "Aryan", "fallback"],
    answer: 3,
    explain: "COALESCE returns the first non-NULL value: 'fallback'."
  },
  {
    id: "sql-pro-6",
    lang: "SQL",
    level: "pro",
    code: "SELECT name FROM students ORDER BY marks DESC, name ASC LIMIT 3;",
    question: "What does this query return?",
    options: ["Priya Aryan Sana", "Priya Sana Aryan", "Sana Priya Aryan", "Priya, Sana, Aryan"],
    answer: 3,
    explain: "Top three by marks: Priya (91), Sana (88), Aryan (82)."
  },
  {
    id: "sql-pro-7",
    lang: "SQL",
    level: "pro",
    code: "SELECT s.name, IFNULL(SUM(o.price), 0) FROM students s LEFT JOIN orders o ON o.student_id = s.id GROUP BY s.id ORDER BY s.id;",
    question: "What does this query return?",
    options: ["Aryan 149 Priya 149 Rahul 499 Meera 149 Arjun 0 Sana 0", "Aryan 169 Priya 169 Rahul 499 Meera 149 Arjun 0 Sana 0", "Aryan 169 Priya 169 Rahul 499 Meera 149 Arjun 149 Sana 149", "Aryan 169, Priya 169, Rahul 499, Meera 149, Arjun 0, Sana 0"],
    answer: 3,
    explain: "Totals per student, with 0 for students with no orders: Aryan 169, Priya 169, Rahul 499, Meera 149, Arjun 0, Sana 0."
  },
  {
    id: "sql-pro-8",
    lang: "SQL",
    level: "pro",
    code: "SELECT COUNT(*) FROM orders o JOIN students s ON s.id = o.student_id WHERE s.course = 'BCA';",
    question: "What does this query return?",
    options: ["5", "6", "4", "7"],
    answer: 0,
    explain: "BCA students placed 5 orders (Aryan 2, Priya 2, Rahul 1)."
  },
  {
    id: "sql-pro-9",
    lang: "SQL",
    level: "pro",
    code: "SELECT item, SUM(price) FROM orders GROUP BY item ORDER BY SUM(price) DESC;",
    question: "What does this query return?",
    options: ["Bag 499 Notebook 447 Pen 40", "Notebook 447 Bag 499 Pen 40", "Bag 499 Pen 40 Notebook 447", "Bag 499, Notebook 447, Pen 40"],
    answer: 3,
    explain: "Bag totals 499, Notebook totals 149*3=447, Pen totals 40. Descending by total: Bag 499, Notebook 447, Pen 40."
  },
  {
    id: "sql-pro-10",
    lang: "SQL",
    level: "pro",
    code: "SELECT name FROM students WHERE id NOT IN (SELECT student_id FROM orders) ORDER BY name;",
    question: "What does this query return?",
    options: ["Arjun, Sana", "Arjun Sana", "Sana Arjun", "Arjun"],
    answer: 0,
    explain: "Arjun and Sana placed no orders."
  },
  {
    id: "sql-pro-11",
    lang: "SQL",
    level: "pro",
    code: "SELECT SUBSTR(name, 1, 2) FROM students WHERE id = 1;",
    question: "What does this query return?",
    options: ["Ay", "Ra", "Ar", "An"],
    answer: 2,
    explain: "SUBSTR takes the first 2 characters of Aryan: \"Ar\"."
  },
  {
    id: "sql-pro-12",
    lang: "SQL",
    level: "pro",
    code: "SELECT COUNT(*) FROM students WHERE marks >= 60 AND marks <= 90;",
    question: "What does this query return?",
    options: ["4", "6", "5", "3"],
    answer: 0,
    explain: "Aryan (82), Rahul (64), Meera (75) and Sana (88) are in range: 4 students."
  },
  {
    id: "sql-pro-13",
    lang: "SQL",
    level: "pro",
    code: "SELECT name FROM students WHERE marks = (SELECT MIN(marks) FROM students WHERE course = 'BCA');",
    question: "What does this query return?",
    options: ["Aryan", "Meera", "Rahul", "Arjun"],
    answer: 3,
    explain: "The lowest BCA marks (58) belong to Arjun."
  },
  {
    id: "sql-pro-14",
    lang: "SQL",
    level: "pro",
    code: "SELECT ROUND(AVG(price), 2) FROM orders;",
    question: "What does this query return?",
    options: ["181.0", "181", "164.33", "181.00"],
    answer: 2,
    explain: "Total price is 1086 over 6 orders: 1086 / 6 is 181.0."
  },
  {
    id: "sql-pro-15",
    lang: "SQL",
    level: "pro",
    code: "SELECT COUNT(DISTINCT student_id) FROM orders WHERE item = 'Notebook';",
    question: "What does this query return?",
    options: ["4", "2", "3", "5"],
    answer: 2,
    explain: "Notebooks were ordered by Aryan, Priya and Meera: 3 different students."
  },
  {
    id: "sql-extra-1",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT name FROM students WHERE marks > (SELECT AVG(marks) FROM students WHERE course = 'BCA') AND course = 'BSc';",
    question: "What does this query return?",
    options: ["Sana", "Meera, Sana", "Meera Sana", "Meera"],
    answer: 1,
    explain: "The BCA average is 73.75; Meera (75) and Sana (88) are the BSc students above it."
  },
  {
    id: "sql-extra-2",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT COUNT(*) FROM students WHERE name LIKE '_r%';",
    question: "What does this query return?",
    options: ["3", "4", "5", "2"],
    answer: 0,
    explain: "The _ wildcard matches exactly one character, so names with 'r' as the second letter: Aryan, Priya, Arjun — 3 names."
  },
  {
    id: "sql-extra-3",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT name, RANK() OVER (ORDER BY marks DESC) FROM students WHERE id = 2;",
    question: "What does this query return? (Window function.)",
    options: ["Priya 2", "Priya 1", "Aryan", "Priya 91"],
    answer: 1,
    explain: "Priya has the highest marks, so her rank is 1."
  },
  {
    id: "sql-extra-4",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT COUNT(*) FROM students WHERE marks BETWEEN 60 AND 90 AND course <> 'BSc';",
    question: "What does this query return?",
    options: ["1", "2", "4", "3"],
    answer: 1,
    explain: "BCA students between 60 and 90: Aryan (82) and Rahul (64) — 2 students."
  },
  {
    id: "sql-extra-5",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT GROUP_CONCAT(name, ', ') FROM (SELECT name FROM students ORDER BY name LIMIT 3);",
    question: "What does this query return?",
    options: ["Aryan, Arjun, Meera", "Arjun, Aryan, Priya", "Aryan", "Arjun, Aryan, Meera"],
    answer: 3,
    explain: "The first three names alphabetically, joined: \"Arjun, Aryan, Meera\"."
  },
  {
    id: "sql-extra-6",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT SUM(price) FROM orders WHERE item IN ('Pen', 'Bag');",
    question: "What does this query return?",
    options: ["539", "540", "538", "541"],
    answer: 0,
    explain: "Two pens (40) plus the Bag (499) total 539."
  },
  {
    id: "sql-extra-7",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT name FROM students WHERE LENGTH(name) > 5 ORDER BY name;",
    question: "What does this query return?",
    options: ["Arjun Priya", "Arjun", "(no rows)", "Aryan"],
    answer: 2,
    explain: "Only Arjun has a name longer than 5 letters."
  },
  {
    id: "sql-extra-8",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT COUNT(*) FROM orders WHERE price BETWEEN 100 AND 200;",
    question: "What does this query return?",
    options: ["2", "3", "5", "4"],
    answer: 1,
    explain: "The three Notebook orders at 149 each are in range: 3."
  },
  {
    id: "sql-extra-9",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT name FROM students ORDER BY marks DESC LIMIT 1 OFFSET 1;",
    question: "What does this query return?",
    options: ["Rahul", "Priya", "Sana", "Aryan"],
    answer: 2,
    explain: "The second-highest scorer is Sana (88)."
  },
  {
    id: "sql-extra-10",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT ABS(-5) + ABS(3);",
    question: "What does this query return?",
    options: ["7", "8", "10", "9"],
    answer: 1,
    explain: "5 + 3 is 8."
  },
  {
    id: "sql-extra-11",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT COUNT(*) FROM students WHERE UPPER(course) = 'BCA';",
    question: "What does this query return?",
    options: ["3", "5", "6", "4"],
    answer: 3,
    explain: "UPPER makes the comparison case-insensitive here; 5 students are on BCA."
  },
  {
    id: "sql-extra-12",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT name FROM students WHERE marks % 2 = 0 ORDER BY name;",
    question: "What does this query return?",
    options: ["Arjun, Aryan, Rahul, Sana", "Aryan Rahul Arjun", "Arjun Aryan Rahul Sana", "Arjun Aryan Sana"],
    answer: 0,
    explain: "Even marks: Aryan (82), Rahul (64), Arjun (58), Sana (88) — 4 students."
  },
  {
    id: "sql-extra-13",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT MAX(LENGTH(name)) FROM students;",
    question: "What does this query return?",
    options: ["6", "5", "4", "7"],
    answer: 1,
    explain: "The longest name is Arjun, with 5 letters. (Priya and Aryan also have 5.)"
  },
  {
    id: "sql-extra-14",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT COUNT(*) FROM (SELECT 1 FROM students UNION SELECT 1 FROM orders);",
    question: "What does this query return?",
    options: ["3", "1", "2", "0"],
    answer: 1,
    explain: "UNION removes duplicates, so the two identical rows collapse to 1."
  },
  {
    id: "sql-extra-15",
    lang: "SQL",
    level: "extraordinary",
    code: "SELECT name FROM students WHERE id = (SELECT MIN(id) FROM students WHERE marks > 80);",
    question: "What does this query return?",
    options: ["Sana", "Aryan", "Rahul", "Priya"],
    answer: 1,
    explain: "The lowest id among students above 80 is 1 (Aryan)."
  },
];
