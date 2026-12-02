/* AI Coding Mentor — Predict the Output Trainer data (v2).
   Every answer was VERIFIED by actually running the code
   (python3 / node / gcc / g++ / javac / sqlite3) and taking the real
   output as the correct option. Levels: easy, intermediate, hard,
   pro, extraordinary. A trainer question is unlocked when the
   previous level for that language is passed (see js/trainer.js).
   Count: 765 questions. */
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
{
    id: "ts-easy-1",
    lang: "TypeScript",
    level: "easy",
    code: "let x: number = 5;\nconsole.log(x);",
    question: "What is the output?",
    options: ["5", "Error", "undefined", "null"],
    answer: 0,
    explain: "x is 5."
  },
  {
    id: "ts-easy-2",
    lang: "TypeScript",
    level: "easy",
    code: "let name: string = \"Aryan\";\nconsole.log(name);",
    question: "What is the output?",
    options: ["Aryan", "name", "undefined", "Error"],
    answer: 0,
    explain: "name holds the string \"Aryan\"."
  },
  {
    id: "ts-easy-3",
    lang: "TypeScript",
    level: "easy",
    code: "let a: number = 3;\nlet b: number = 4;\nconsole.log(a + b);",
    question: "What is the output?",
    options: ["34", "7", "12", "1"],
    answer: 1,
    explain: "3 + 4 is 7."
  },
  {
    id: "ts-easy-4",
    lang: "TypeScript",
    level: "easy",
    code: "let passed: boolean = true;\nconsole.log(passed);",
    question: "What is the output?",
    options: ["1", "true", "\"true\"", "undefined"],
    answer: 1,
    explain: "passed is the boolean true."
  },
  {
    id: "ts-easy-5",
    lang: "TypeScript",
    level: "easy",
    code: "function double(n: number): number {\n  return n * 2;\n}\nconsole.log(double(6));",
    question: "What is the output?",
    options: ["6", "12", "36", "66"],
    answer: 1,
    explain: "double(6) returns 6 * 2, which is 12."
  },
  {
    id: "ts-easy-6",
    lang: "TypeScript",
    level: "easy",
    code: "const marks: number[] = [10, 20, 30];\nconsole.log(marks.length);",
    question: "What is the output?",
    options: ["2", "3", "60", "30"],
    answer: 1,
    explain: "The array has 3 elements, so length is 3."
  },
  {
    id: "ts-easy-7",
    lang: "TypeScript",
    level: "easy",
    code: "let age: number = 18;\nconsole.log(typeof age);",
    question: "What is the output?",
    options: ["number", "string", "int", "object"],
    answer: 0,
    explain: "typeof 18 is \"number\"."
  },
  {
    id: "ts-easy-8",
    lang: "TypeScript",
    level: "easy",
    code: "interface Point { x: number; y: number; }\nconst p: Point = { x: 3, y: 4 };\nconsole.log(p.x + p.y);",
    question: "What is the output?",
    options: ["34", "7", "12", "3"],
    answer: 1,
    explain: "p.x is 3 and p.y is 4, so 3 + 4 is 7."
  },
  {
    id: "ts-easy-9",
    lang: "TypeScript",
    level: "easy",
    code: "let city: string = \"Kolkata\";\nconsole.log(city.length);",
    question: "What is the output?",
    options: ["6", "7", "8", "Kolkata"],
    answer: 1,
    explain: "\"Kolkata\" has 7 letters."
  },
  {
    id: "ts-easy-10",
    lang: "TypeScript",
    level: "easy",
    code: "let score: number = 90;\nconsole.log(score >= 40 ? \"Pass\" : \"Fail\");",
    question: "What is the output?",
    options: ["Fail", "Pass", "90", "true"],
    answer: 1,
    explain: "90 is at least 40, so the result is \"Pass\"."
  },
  {
    id: "ts-intermediate-1",
    lang: "TypeScript",
    level: "intermediate",
    code: "type Id = string | number;\nfunction show(id: Id): string {\n  if (typeof id === \"string\") return id.toUpperCase();\n  return \"N\" + id;\n}\nconsole.log(show(\"abc\"));",
    question: "What is the output?",
    options: ["abc", "ABC", "Nabc", "Error"],
    answer: 1,
    explain: "The typeof check narrows id to string, so toUpperCase() gives \"ABC\"."
  },
  {
    id: "ts-intermediate-2",
    lang: "TypeScript",
    level: "intermediate",
    code: "function first<T>(items: T[]): T {\n  return items[0];\n}\nconsole.log(first([5, 9, 2]));",
    question: "What is the output?",
    options: ["5", "9", "[5, 9, 2]", "undefined"],
    answer: 0,
    explain: "T is inferred as number and first returns items[0], which is 5."
  },
  {
    id: "ts-intermediate-3",
    lang: "TypeScript",
    level: "intermediate",
    code: "const pair: [string, number] = [\"Aryan\", 82];\nconsole.log(pair[1]);",
    question: "What is the output?",
    options: ["Aryan", "82", "undefined", "Error"],
    answer: 1,
    explain: "pair[1] is the second element, the number 82."
  },
  {
    id: "ts-intermediate-4",
    lang: "TypeScript",
    level: "intermediate",
    code: "interface User { name: string; age?: number; }\nconst u: User = { name: \"Aryan\" };\nconsole.log(u.age);",
    question: "What is the output?",
    options: ["0", "undefined", "null", "Error"],
    answer: 1,
    explain: "age is optional and was not given, so it is undefined."
  },
  {
    id: "ts-intermediate-5",
    lang: "TypeScript",
    level: "intermediate",
    code: "type Grade = \"A\" | \"B\" | \"C\";\nconst g: Grade = \"B\";\nconsole.log(g);",
    question: "What is the output?",
    options: ["A", "B", "C", "Error"],
    answer: 1,
    explain: "g holds the literal \"B\", which is allowed by the Grade union."
  },
  {
    id: "ts-intermediate-6",
    lang: "TypeScript",
    level: "intermediate",
    code: "function greet(name?: string): string {\n  return \"Hi \" + (name ?? \"guest\");\n}\nconsole.log(greet());",
    question: "What is the output?",
    options: ["Hi undefined", "Hi guest", "Hi ", "Error"],
    answer: 1,
    explain: "name is undefined, so ?? gives the fallback \"guest\"."
  },
  {
    id: "ts-intermediate-7",
    lang: "TypeScript",
    level: "intermediate",
    code: "const nums: number[] = [1, 2, 3];\nconsole.log(nums.map(n => n * 10).join(\", \"));",
    question: "What is the output?",
    options: ["1, 2, 3", "10, 20, 30", "11, 12, 13", "10"],
    answer: 1,
    explain: "map multiplies each element by 10, giving 10, 20, 30."
  },
  {
    id: "ts-intermediate-8",
    lang: "TypeScript",
    level: "intermediate",
    code: "let value: unknown = 42;\nif (typeof value === \"number\") console.log(value + 8);",
    question: "What is the output?",
    options: ["42", "50", "428", "Error"],
    answer: 1,
    explain: "The typeof check narrows unknown to number, so 42 + 8 is 50."
  },
  {
    id: "ts-intermediate-9",
    lang: "TypeScript",
    level: "intermediate",
    code: "type Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; side: number };\nconst s: Shape = { kind: \"square\", side: 5 };\nconsole.log(s.kind === \"square\" ? s.side * s.side : 0);",
    question: "What is the output?",
    options: ["5", "10", "25", "0"],
    answer: 2,
    explain: "The kind check narrows s to the square branch, so side * side is 25."
  },
  {
    id: "ts-intermediate-10",
    lang: "TypeScript",
    level: "intermediate",
    code: "const x = \"hello\" as const;\nconsole.log(typeof x);",
    question: "What is the output?",
    options: ["string", "object", "\"hello\"", "undefined"],
    answer: 0,
    explain: "At runtime x is still a string value, so typeof gives \"string\"; as const only changes the type."
  },
  {
    id: "ts-hard-1",
    lang: "TypeScript",
    level: "hard",
    code: "type A = { a: string };\ntype B = { b: number };\ntype C = A & B;\nconst c: C = { a: \"x\", b: 2 };\nconsole.log(c.a + c.b);",
    question: "What is the output?",
    options: ["x2", "2", "NaN", "Error"],
    answer: 0,
    explain: "C needs both properties; \"x\" + 2 concatenates to \"x2\"."
  },
  {
    id: "ts-hard-2",
    lang: "TypeScript",
    level: "hard",
    code: "function pick<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconsole.log(pick({ name: \"Aryan\", age: 18 }, \"age\"));",
    question: "What is the output?",
    options: ["Aryan", "18", "age", "undefined"],
    answer: 1,
    explain: "pick returns obj[\"age\"], which is 18, typed as number."
  },
  {
    id: "ts-hard-3",
    lang: "TypeScript",
    level: "hard",
    code: "const arr = [1, 2, 3] as const;\nconsole.log(arr[0] + arr.length);",
    question: "What is the output?",
    options: ["3", "4", "1", "Error"],
    answer: 1,
    explain: "arr[0] is 1 and the readonly tuple length is 3, so 1 + 3 is 4."
  },
  {
    id: "ts-hard-4",
    lang: "TypeScript",
    level: "hard",
    code: "type Fn = (x: string) => number;\nconst f: Fn = (s) => s.length;\nconsole.log(f(\"hello\"));",
    question: "What is the output?",
    options: ["hello", "5", "0", "Error"],
    answer: 1,
    explain: "f returns the length of \"hello\", which is 5."
  },
  {
    id: "ts-hard-5",
    lang: "TypeScript",
    level: "hard",
    code: "let x: string | null = null;\nconsole.log(x ?? \"default\");",
    question: "What is the output?",
    options: ["null", "default", "undefined", ""],
    answer: 1,
    explain: "?? gives the right side when the left is null, so the result is \"default\"."
  },
  {
    id: "ts-hard-6",
    lang: "TypeScript",
    level: "hard",
    code: "type Result = { ok: true; value: number } | { ok: false; error: string };\nfunction get(r: Result): string {\n  return r.ok ? String(r.value) : r.error;\n}\nconsole.log(get({ ok: false, error: \"bad\" }));",
    question: "What is the output?",
    options: ["true", "bad", "false", "undefined"],
    answer: 1,
    explain: "ok is false, so the false branch returns r.error, \"bad\"."
  },
  {
    id: "ts-hard-7",
    lang: "TypeScript",
    level: "hard",
    code: "class Counter {\n  count: number = 0;\n  inc(): number { return ++this.count; }\n}\nconst c = new Counter();\nconsole.log(c.inc(), c.inc());",
    question: "What is the output?",
    options: ["0 1", "1 2", "1 1", "2 2"],
    answer: 1,
    explain: "Each inc() adds 1 first and returns it, so the calls give 1 then 2."
  },
  {
    id: "ts-hard-8",
    lang: "TypeScript",
    level: "hard",
    code: "type Keys = keyof { name: string; age: number };\nconst k: Keys = \"age\";\nconsole.log(k);",
    question: "What is the output?",
    options: ["name", "age", "string", "number"],
    answer: 1,
    explain: "keyof gives \"name\" | \"age\", and k was assigned \"age\"."
  },
  {
    id: "ts-hard-9",
    lang: "TypeScript",
    level: "hard",
    code: "async function f(): Promise<number> {\n  return 7;\n}\nf().then(v => console.log(v * 3));",
    question: "What is the output?",
    options: ["7", "21", "Promise", "undefined"],
    answer: 1,
    explain: "f resolves to 7, and 7 * 3 is 21."
  },
  {
    id: "ts-hard-10",
    lang: "TypeScript",
    level: "hard",
    code: "function isString(v: unknown): v is string {\n  return typeof v === \"string\";\n}\nconst v: unknown = \"hi\";\nconsole.log(isString(v) ? v.length : 0);",
    question: "What is the output?",
    options: ["0", "2", "hi", "Error"],
    answer: 1,
    explain: "isString returns true and narrows v to string, so v.length is 2."
  },
  {
    id: "nd-easy-1",
    lang: "Node.js",
    level: "easy",
    code: "console.log(\"Hello, Node!\");",
    question: "What is the output?",
    options: ["Hello, Node!", "hello", "undefined", "Error"],
    answer: 0,
    explain: "console.log prints the string exactly as written."
  },
  {
    id: "nd-easy-2",
    lang: "Node.js",
    level: "easy",
    code: "console.log(2 + 3 * 4);",
    question: "What is the output?",
    options: ["20", "14", "24", "9"],
    answer: 1,
    explain: "Multiplication runs first: 3 * 4 is 12, plus 2 is 14."
  },
  {
    id: "nd-easy-3",
    lang: "Node.js",
    level: "easy",
    code: "const fs = require(\"fs\");\nfs.writeFileSync(\"/tmp/nd-t1.txt\", \"hi\");\nconsole.log(fs.readFileSync(\"/tmp/nd-t1.txt\", \"utf8\"));",
    question: "What is the output?",
    options: ["hi", "Buffer", "undefined", "Error"],
    answer: 0,
    explain: "writeFileSync writes \"hi\" and readFileSync with \"utf8\" reads it back as the string \"hi\"."
  },
  {
    id: "nd-easy-4",
    lang: "Node.js",
    level: "easy",
    code: "console.log(process.argv[0].includes(\"node\"));",
    question: "What is the output?",
    options: ["true", "false", "node", "undefined"],
    answer: 0,
    explain: "process.argv[0] is the path to the node executable, which contains \"node\"."
  },
  {
    id: "nd-easy-5",
    lang: "Node.js",
    level: "easy",
    code: "const buf = Buffer.from(\"ABC\");\nconsole.log(buf.length);",
    question: "What is the output?",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explain: "\"ABC\" is 3 ASCII characters, so the buffer holds 3 bytes."
  },
  {
    id: "nd-easy-6",
    lang: "Node.js",
    level: "easy",
    code: "const path = require(\"path\");\nconsole.log(path.join(\"a\", \"b\", \"c.txt\"));",
    question: "What is the output?",
    options: ["a/b/c.txt", "a\\b\\c.txt", "abc.txt", "a-b-c.txt"],
    answer: 0,
    explain: "On Linux, path.join joins segments with \"/\", giving \"a/b/c.txt\"."
  },
  {
    id: "nd-easy-7",
    lang: "Node.js",
    level: "easy",
    code: "const { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\ne.on(\"hi\", () => console.log(\"hello\"));\ne.emit(\"hi\");",
    question: "What is the output?",
    options: ["hello", "hi", "undefined", "Nothing is printed"],
    answer: 0,
    explain: "emit(\"hi\") runs the listener, which prints \"hello\"."
  },
  {
    id: "nd-easy-8",
    lang: "Node.js",
    level: "easy",
    code: "console.log(typeof process);",
    question: "What is the output?",
    options: ["function", "object", "string", "undefined"],
    answer: 1,
    explain: "process is a global object in Node.js."
  },
  {
    id: "nd-easy-9",
    lang: "Node.js",
    level: "easy",
    code: "console.log(1);\nsetTimeout(() => console.log(2), 0);\nconsole.log(3);",
    question: "What is the output?",
    options: ["1, 2, 3", "1, 3, 2", "2, 1, 3", "3, 2, 1"],
    answer: 1,
    explain: "The timer callback runs after the synchronous code, so the order is 1, 3, 2."
  },
  {
    id: "nd-easy-10",
    lang: "Node.js",
    level: "easy",
    code: "const os = require(\"os\");\nconsole.log(typeof os.platform());",
    question: "What is the output?",
    options: ["object", "string", "function", "number"],
    answer: 1,
    explain: "os.platform() returns a string such as \"linux\"."
  },
  {
    id: "nd-intermediate-1",
    lang: "Node.js",
    level: "intermediate",
    code: "const { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\nlet n = 0;\ne.on(\"add\", (x) => { n += x; });\ne.emit(\"add\", 5);\ne.emit(\"add\", 7);\nconsole.log(n);",
    question: "What is the output?",
    options: ["5", "7", "12", "0"],
    answer: 2,
    explain: "The listener adds 5 then 7, so n is 12."
  },
  {
    id: "nd-intermediate-2",
    lang: "Node.js",
    level: "intermediate",
    code: "console.log(\"a\");\nprocess.nextTick(() => console.log(\"b\"));\nPromise.resolve().then(() => console.log(\"c\"));\nconsole.log(\"d\");",
    question: "What is the output?",
    options: ["a, b, c, d", "a, d, b, c", "a, d, c, b", "b, c, a, d"],
    answer: 1,
    explain: "Synchronous code prints a then d; then nextTick callbacks run before promise callbacks, so b then c."
  },
  {
    id: "nd-intermediate-3",
    lang: "Node.js",
    level: "intermediate",
    code: "const buf = Buffer.from(\"hello\");\nconsole.log(buf.toString(\"hex\"));",
    question: "What is the output?",
    options: ["hello", "68656c6c6f", "aGVsbG8=", "5"],
    answer: 1,
    explain: "h=0x68, e=0x65, l=0x6c, l=0x6c, o=0x6f, so the hex string is \"68656c6c6f\"."
  },
  {
    id: "nd-intermediate-4",
    lang: "Node.js",
    level: "intermediate",
    code: "const fs = require(\"fs\");\nfs.writeFileSync(\"/tmp/nd-t2.txt\", \"abc\");\nfs.appendFileSync(\"/tmp/nd-t2.txt\", \"def\");\nconsole.log(fs.readFileSync(\"/tmp/nd-t2.txt\", \"utf8\"));",
    question: "What is the output?",
    options: ["abc", "def", "abcdef", "abcdefabc"],
    answer: 2,
    explain: "appendFileSync adds \"def\" after \"abc\", giving \"abcdef\"."
  },
  {
    id: "nd-intermediate-5",
    lang: "Node.js",
    level: "intermediate",
    code: "const { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\ne.once(\"go\", () => console.log(\"once\"));\ne.emit(\"go\");\ne.emit(\"go\");",
    question: "What is the output?",
    options: ["once, once", "once", "Nothing is printed", "Error"],
    answer: 1,
    explain: "once() removes the listener after its first run, so the second emit prints nothing."
  },
  {
    id: "nd-intermediate-6",
    lang: "Node.js",
    level: "intermediate",
    code: "const path = require(\"path\");\nconsole.log(path.extname(\"/a/b/photo.png\"));",
    question: "What is the output?",
    options: [".png", "png", "/a/b/photo.png", "photo"],
    answer: 0,
    explain: "path.extname returns the extension including the dot: \".png\"."
  },
  {
    id: "nd-intermediate-7",
    lang: "Node.js",
    level: "intermediate",
    code: "const fs = require(\"fs\");\nfs.writeFileSync(\"/tmp/nd-t2.txt\", \"abcdef\");\nconsole.log(fs.existsSync(\"/tmp/nd-t2.txt\"));",
    question: "What is the output?",
    options: ["true", "false", "undefined", "Error"],
    answer: 0,
    explain: "The file was just written, so existsSync returns true."
  },
  {
    id: "nd-intermediate-8",
    lang: "Node.js",
    level: "intermediate",
    code: "async function f() {\n  return 10;\n}\nf().then(v => console.log(v + 5));",
    question: "What is the output?",
    options: ["10", "15", "Promise", "undefined"],
    answer: 1,
    explain: "An async function returns a promise resolving to 10, so 10 + 5 is 15."
  },
  {
    id: "nd-intermediate-9",
    lang: "Node.js",
    level: "intermediate",
    code: "const buf = Buffer.alloc(4);\nconsole.log(buf[0], buf[3]);",
    question: "What is the output?",
    options: ["0 0", "undefined undefined", "4 4", "Error"],
    answer: 0,
    explain: "Buffer.alloc fills the buffer with zeroes, so both bytes are 0."
  },
  {
    id: "nd-intermediate-10",
    lang: "Node.js",
    level: "intermediate",
    code: "const { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\ne.on(\"x\", () => console.log(1));\ne.on(\"x\", () => console.log(2));\ne.emit(\"x\");",
    question: "What is the output?",
    options: ["2, 1", "1, 2", "1", "2"],
    answer: 1,
    explain: "Listeners run in the order they were added, so 1 prints before 2."
  },
  {
    id: "nd-hard-1",
    lang: "Node.js",
    level: "hard",
    code: "const fs = require(\"fs\");\nfs.readFile(\"/tmp/nd-t2.txt\", \"utf8\", () => {\n  setTimeout(() => console.log(\"timeout\"), 0);\n  setImmediate(() => console.log(\"immediate\"));\n});",
    question: "What is the output?",
    options: ["timeout, immediate", "immediate, timeout", "timeout only", "immediate only"],
    answer: 1,
    explain: "Inside an I/O callback the check phase (setImmediate) always runs before the next timers phase, so immediate prints first."
  },
  {
    id: "nd-hard-2",
    lang: "Node.js",
    level: "hard",
    code: "console.log(\"a\");\nsetImmediate(() => console.log(\"b\"));\nsetTimeout(() => console.log(\"c\"), 0);\nconsole.log(\"d\");",
    question: "Which order is GUARANTEED in the main module (not inside an I/O callback)?",
    options: ["a, d, b, c always", "a, d, c, b always", "a, d first, then b and c in either order", "b, c, a, d"],
    answer: 2,
    explain: "a and d print synchronously first; in the main module the timer-vs-immediate order is not guaranteed, so b and c may swap."
  },
  {
    id: "nd-hard-3",
    lang: "Node.js",
    level: "hard",
    code: "const { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\nconsole.log(e.listenerCount(\"ping\"));\ne.on(\"ping\", () => {});\ne.on(\"ping\", () => {});\nconsole.log(e.listenerCount(\"ping\"));",
    question: "What is the output?",
    options: ["0, 1", "0, 2", "1, 2", "2, 2"],
    answer: 1,
    explain: "No listeners exist at first (0), then two are added, so the count is 2."
  },
  {
    id: "nd-hard-4",
    lang: "Node.js",
    level: "hard",
    code: "const a = Buffer.from(\"hi\");\nconst b = Buffer.from(\"hi\");\nconsole.log(a === b, a.equals(b));",
    question: "What is the output?",
    options: ["true true", "false true", "true false", "false false"],
    answer: 1,
    explain: "They are two different Buffer objects, so === is false, but equals() compares bytes and returns true."
  },
  {
    id: "nd-hard-5",
    lang: "Node.js",
    level: "hard",
    code: "const fs = require(\"fs\");\nfs.writeFileSync(\"/tmp/nd-t2.txt\", \"abcdef\");\nlet out = \"\";\nfs.readFile(\"/tmp/nd-t2.txt\", \"utf8\", (err, data) => { out = data; console.log(out); });\nconsole.log(\"sync\");",
    question: "What is the output?",
    options: ["abcdef, sync", "sync, abcdef", "sync only", "abcdef only"],
    answer: 1,
    explain: "readFile is async, so \"sync\" prints first and the callback prints \"abcdef\" afterwards."
  },
  {
    id: "nd-hard-6",
    lang: "Node.js",
    level: "hard",
    code: "const { Readable } = require(\"stream\");\nlet chunks = 0;\nconst r = Readable.from([\"a\", \"b\", \"c\"]);\nr.on(\"data\", () => chunks++);\nr.on(\"end\", () => console.log(chunks));",
    question: "What is the output?",
    options: ["0", "1", "3", "undefined"],
    answer: 2,
    explain: "Readable.from emits one data event per item, so three chunks arrive before end."
  },
  {
    id: "nd-hard-7",
    lang: "Node.js",
    level: "hard",
    code: "console.log(process.exitCode);\nprocess.exitCode = 3;\nconsole.log(process.exitCode);",
    question: "What is the output?",
    options: ["undefined, 3", "0, 3", "undefined, undefined", "0, 0"],
    answer: 0,
    explain: "exitCode starts as undefined (not 0) until it is set; after setting it to 3 it reads back as 3."
  },
  {
    id: "nd-hard-8",
    lang: "Node.js",
    level: "hard",
    code: "const path = require(\"path\");\nconsole.log(path.resolve(\"a\", \"..\", \"b\"));",
    question: "What is the output?",
    options: ["a/../b", "b", "The absolute path to b in the current directory", "a/b"],
    answer: 2,
    explain: "resolve() makes an absolute path and normalises \"a/..\" away, giving <cwd>/b."
  },
  {
    id: "nd-hard-9",
    lang: "Node.js",
    level: "hard",
    code: "const fs = require(\"fs\");\nfs.writeFileSync(\"/tmp/nd-t2.txt\", \"abcdef\");\nconst data = fs.readFileSync(\"/tmp/nd-t2.txt\");\nconsole.log(Buffer.isBuffer(data), typeof data);",
    question: "What is the output?",
    options: ["true object", "false object", "true string", "false string"],
    answer: 0,
    explain: "Without an encoding, readFileSync returns a Buffer, and typeof a Buffer is \"object\"."
  },
  {
    id: "nd-hard-10",
    lang: "Node.js",
    level: "hard",
    code: "const { EventEmitter } = require(\"events\");\nconst e = new EventEmitter();\nfunction h() { console.log(\"h\"); }\ne.on(\"x\", h);\ne.removeListener(\"x\", h);\ne.emit(\"x\");\nconsole.log(\"done\");",
    question: "What is the output?",
    options: ["h, done", "done", "h", "Error"],
    answer: 1,
    explain: "removeListener removed h, so emit(\"x\") calls nothing and only \"done\" prints."
  },
  {
    id: "git-easy-1",
    lang: "Git",
    level: "easy",
    code: "git status",
    question: "What does this command show?",
    options: ["The commit history", "Which files are staged, changed or untracked", "The remote URL", "The current branch only"],
    answer: 1,
    explain: "git status shows staged, modified and untracked files."
  },
  {
    id: "git-easy-2",
    lang: "Git",
    level: "easy",
    code: "git log --oneline",
    question: "What does this command show?",
    options: ["One line per commit: short hash and message", "The files changed in the working tree", "The remote branches", "The stash list"],
    answer: 0,
    explain: "git log --oneline lists commits newest first, one short line each."
  },
  {
    id: "git-easy-3",
    lang: "Git",
    level: "easy",
    code: "git init",
    question: "What does this command do?",
    options: ["Clones a remote repository", "Creates a new empty repository in the current folder", "Deletes the .git folder", "Commits all files"],
    answer: 1,
    explain: "git init turns the current folder into a Git repository."
  },
  {
    id: "git-easy-4",
    lang: "Git",
    level: "easy",
    code: "git add notes.txt",
    question: "What does this command do?",
    options: ["Deletes notes.txt", "Stages notes.txt for the next commit", "Commits notes.txt", "Shows the contents of notes.txt"],
    answer: 1,
    explain: "git add moves a file into the staging area."
  },
  {
    id: "git-easy-5",
    lang: "Git",
    level: "easy",
    code: "git commit -m \"Fix typo\"",
    question: "What does this command do?",
    options: ["Saves the staged changes as a new commit", "Stages all files", "Pushes to GitHub", "Creates a new branch"],
    answer: 0,
    explain: "git commit saves everything in the staging area as one commit."
  },
  {
    id: "git-easy-6",
    lang: "Git",
    level: "easy",
    code: "git branch",
    question: "What does this command show?",
    options: ["The remote URL", "Your local branches", "The commit history", "The stash entries"],
    answer: 1,
    explain: "git branch lists your local branches."
  },
  {
    id: "git-easy-7",
    lang: "Git",
    level: "easy",
    code: "git switch main",
    question: "What does this command do?",
    options: ["Creates a branch called main", "Switches to the main branch", "Merges main into the current branch", "Deletes the main branch"],
    answer: 1,
    explain: "git switch moves you to the named branch."
  },
  {
    id: "git-easy-8",
    lang: "Git",
    level: "easy",
    code: "git clone https://github.com/user/repo.git",
    question: "What does this command do?",
    options: ["Creates a new empty repo", "Copies a remote repository to your computer", "Pushes your commits to GitHub", "Deletes the remote repository"],
    answer: 1,
    explain: "git clone downloads a full copy of a remote repository."
  },
  {
    id: "git-easy-9",
    lang: "Git",
    level: "easy",
    code: "git diff",
    question: "What does this command show?",
    options: ["Changes you made but have not staged yet", "The commit history", "Staged changes", "Remote branches"],
    answer: 0,
    explain: "git diff compares the working tree with the staging area."
  },
  {
    id: "git-easy-10",
    lang: "Git",
    level: "easy",
    code: "git push origin main",
    question: "What does this command do?",
    options: ["Downloads commits from origin", "Sends your commits on main to the remote called origin", "Creates a branch on origin", "Deletes the main branch"],
    answer: 1,
    explain: "git push sends your local commits to the remote."
  },
  {
    id: "git-intermediate-1",
    lang: "Git",
    level: "intermediate",
    code: "git pull origin main",
    question: "What does this command do?",
    options: ["Downloads and merges the newest commits from origin's main into your branch", "Only downloads, without merging", "Pushes your commits", "Deletes the remote branch"],
    answer: 0,
    explain: "git pull is git fetch plus a merge into your current branch."
  },
  {
    id: "git-intermediate-2",
    lang: "Git",
    level: "intermediate",
    code: "git restore --staged notes.txt",
    question: "What does this command do?",
    options: ["Deletes notes.txt", "Unstages notes.txt but keeps your edits in the file", "Discards your edits to notes.txt", "Commits notes.txt"],
    answer: 1,
    explain: "git restore --staged removes the file from the staging area; the working-tree edits stay."
  },
  {
    id: "git-intermediate-3",
    lang: "Git",
    level: "intermediate",
    code: "git push -u origin feature",
    question: "What does the -u flag do?",
    options: ["It deletes the branch after pushing", "It sets origin/feature as the upstream, so later git push and pull work with no arguments", "It forces the push", "It uploads only one file"],
    answer: 1,
    explain: "-u sets the upstream tracking branch for future push and pull commands."
  },
  {
    id: "git-intermediate-4",
    lang: "Git",
    level: "intermediate",
    code: "git stash",
    question: "What does this command do?",
    options: ["Deletes all uncommitted changes", "Temporarily shelves your tracked changes so the working tree is clean", "Commits your changes", "Creates a new branch from your changes"],
    answer: 1,
    explain: "git stash saves your tracked changes away and cleans the working tree."
  },
  {
    id: "git-intermediate-5",
    lang: "Git",
    level: "intermediate",
    code: "git stash pop",
    question: "What does this command do?",
    options: ["Deletes the newest stash entry without applying it", "Applies the newest stash entry and removes it from the list", "Shows all stash entries", "Creates a new stash"],
    answer: 1,
    explain: "git stash pop applies the newest stash and drops it from the list."
  },
  {
    id: "git-intermediate-6",
    lang: "Git",
    level: "intermediate",
    code: "git switch -c feature",
    question: "What does this command do?",
    options: ["Switches to a branch called feature", "Creates a new branch called feature and switches to it", "Deletes the feature branch", "Merges feature into the current branch"],
    answer: 1,
    explain: "git switch -c creates the branch and checks it out in one step."
  },
  {
    id: "git-intermediate-7",
    lang: "Git",
    level: "intermediate",
    code: "git merge --abort",
    question: "When do you use this command?",
    options: ["To finish a merge", "To cancel a merge in progress, including one with conflicts, and go back to before the merge", "To delete a branch", "To undo a commit"],
    answer: 1,
    explain: "git merge --abort stops the merge and restores the state from before it started."
  },
  {
    id: "git-intermediate-8",
    lang: "Git",
    level: "intermediate",
    code: "git branch -d feature",
    question: "When does this command fail?",
    options: ["When the branch has unpushed commits", "When the branch is not fully merged", "When the branch is empty", "When the branch name is long"],
    answer: 1,
    explain: "git branch -d refuses to delete a branch whose commits were never merged."
  },
  {
    id: "git-intermediate-9",
    lang: "Git",
    level: "intermediate",
    code: "git rm --cached secrets.txt",
    question: "What happens to secrets.txt?",
    options: ["It is deleted from your computer", "It stays on disk but becomes untracked", "It is deleted from the repository history", "It is added to .gitignore"],
    answer: 1,
    explain: "git rm --cached removes the file from the index only; the file stays on disk."
  },
  {
    id: "git-intermediate-10",
    lang: "Git",
    level: "intermediate",
    code: "git commit --amend -m \"Better message\"",
    question: "What does this command do?",
    options: ["Creates a second commit with the same changes", "Replaces the last commit with a new one that has the new message", "Deletes the last commit", "Merges the last two commits"],
    answer: 1,
    explain: "git commit --amend rewrites the most recent commit instead of adding a new one."
  },
  {
    id: "git-hard-1",
    lang: "Git",
    level: "hard",
    code: "git log --all --oneline --graph",
    question: "What does this command show?",
    options: ["Only the current branch", "All branches and how they connect, in a graph", "The stash list", "Only remote branches"],
    answer: 1,
    explain: "--all includes every branch and --graph draws the branch and merge structure."
  },
  {
    id: "git-hard-2",
    lang: "Git",
    level: "hard",
    code: "git diff --cached",
    question: "What does this command show?",
    options: ["Unstaged changes", "Staged changes, compared with the last commit", "All changes since the first commit", "The stash contents"],
    answer: 1,
    explain: "git diff --cached compares the staging area with the last commit."
  },
  {
    id: "git-hard-3",
    lang: "Git",
    level: "hard",
    code: "git log --oneline --graph",
    question: "What does --graph add to the log?",
    options: ["The full diff of each commit", "A text drawing of how branches and merges connect", "The file names", "The commit dates"],
    answer: 1,
    explain: "--graph draws the lines showing where branches split and merge."
  },
  {
    id: "git-hard-4",
    lang: "Git",
    level: "hard",
    code: "git stash list",
    question: "What does this command show?",
    options: ["All commits", "Your saved stashes, newest first", "All branches", "All remotes"],
    answer: 1,
    explain: "git stash list shows every stash entry, newest first."
  },
  {
    id: "git-hard-5",
    lang: "Git",
    level: "hard",
    code: "git remote -v",
    question: "What does this command show?",
    options: ["Your branches", "The remotes and their URLs", "Your stash entries", "The commit history"],
    answer: 1,
    explain: "git remote -v lists each remote name with its fetch and push URLs."
  },
  {
    id: "git-hard-6",
    lang: "Git",
    level: "hard",
    code: "git log --oneline -3",
    question: "What does this show?",
    options: ["The three oldest commits", "The three newest commits, one line each", "Three random commits", "The last three files changed"],
    answer: 1,
    explain: "-3 limits the log to the three most recent commits."
  },
  {
    id: "git-hard-7",
    lang: "Git",
    level: "hard",
    code: "git show HEAD",
    question: "What does this show?",
    options: ["The stash list", "The last commit: its message, author, date and changes", "All branches", "The remote URL"],
    answer: 1,
    explain: "git show HEAD displays the most recent commit with its full diff."
  },
  {
    id: "git-hard-8",
    lang: "Git",
    level: "hard",
    code: "git branch feature",
    question: "What does this command do?",
    options: ["Switches to feature", "Creates a new branch called feature, staying on your current branch", "Deletes feature", "Merges feature"],
    answer: 1,
    explain: "git branch creates the branch but does not switch to it; use git switch to move."
  },
  {
    id: "git-hard-9",
    lang: "Git",
    level: "hard",
    code: "git init my-project",
    question: "What does this command do?",
    options: ["Creates a folder my-project with a new empty repo inside", "Clones a repo called my-project", "Creates a branch called my-project", "Opens my-project in an editor"],
    answer: 0,
    explain: "git init with a name creates the folder and initialises a repository in it."
  },
  {
    id: "git-hard-10",
    lang: "Git",
    level: "hard",
    code: "git log --oneline",
    question: "In what order are the commits listed?",
    options: ["Oldest first", "Newest first", "Alphabetical by message", "Random order"],
    answer: 1,
    explain: "git log lists commits newest first by default."
  },
  {
    id: "ht-easy-1",
    lang: "HTML",
    level: "easy",
    code: "<h1>Welcome</h1>",
    question: "What does this create?",
    options: ["A paragraph", "The top-level heading", "A link", "An image"],
    answer: 1,
    explain: "h1 is the most important heading on the page."
  },
  {
    id: "ht-easy-2",
    lang: "HTML",
    level: "easy",
    code: "<p>Hello</p>",
    question: "What does this create?",
    options: ["A paragraph", "A heading", "A list", "A button"],
    answer: 0,
    explain: "p marks a paragraph of text."
  },
  {
    id: "ht-easy-3",
    lang: "HTML",
    level: "easy",
    code: "<a href=\"https://example.com\">Visit</a>",
    question: "What does this create?",
    options: ["An image", "A link to example.com", "A form", "A table"],
    answer: 1,
    explain: "a with an href creates a link; the text between the tags is clickable."
  },
  {
    id: "ht-easy-4",
    lang: "HTML",
    level: "easy",
    code: "<img src=\"cat.jpg\" alt=\"A cat\">",
    question: "What does this tag do?",
    options: ["Shows an image of a cat", "Creates a link", "Plays a video", "Creates a list"],
    answer: 0,
    explain: "img shows an image; src is the file and alt describes it."
  },
  {
    id: "ht-easy-5",
    lang: "HTML",
    level: "easy",
    code: "<ul>\n  <li>Tea</li>\n  <li>Coffee</li>\n</ul>",
    question: "What does this create?",
    options: ["A numbered list", "A bulleted list", "A table", "A form"],
    answer: 1,
    explain: "ul is an unordered (bulleted) list and li is each item."
  },
  {
    id: "ht-easy-6",
    lang: "HTML",
    level: "easy",
    code: "<ol>\n  <li>Step one</li>\n  <li>Step two</li>\n</ol>",
    question: "What does this create?",
    options: ["A bulleted list", "A numbered list", "A table", "A heading"],
    answer: 1,
    explain: "ol is an ordered (numbered) list and li is each item."
  },
  {
    id: "ht-easy-7",
    lang: "HTML",
    level: "easy",
    code: "<input type=\"text\" name=\"city\">",
    question: "What does this create?",
    options: ["A text box the user can type in", "A button", "A paragraph", "A checkbox"],
    answer: 0,
    explain: "input type=text creates a single-line text field."
  },
  {
    id: "ht-easy-8",
    lang: "HTML",
    level: "easy",
    code: "<button>Save</button>",
    question: "What does this create?",
    options: ["A clickable button labelled Save", "A text input", "A link", "An image"],
    answer: 0,
    explain: "button creates a clickable button with the text between the tags."
  },
  {
    id: "ht-easy-9",
    lang: "HTML",
    level: "easy",
    code: "<html lang=\"en\">",
    question: "What does lang=\"en\" tell the browser?",
    options: ["The page is in English", "The page uses English CSS", "The page title is English", "The page loads in England"],
    answer: 0,
    explain: "The lang attribute declares the language of the page content."
  },
  {
    id: "ht-easy-10",
    lang: "HTML",
    level: "easy",
    code: "<title>My Page</title>",
    question: "Where does this text appear?",
    options: ["At the top of the page body", "In the browser tab and search results", "Inside the address bar", "Nowhere — it is a comment"],
    answer: 1,
    explain: "title sets the text shown in the browser tab and in search results."
  },
  {
    id: "ht-intermediate-1",
    lang: "HTML",
    level: "intermediate",
    code: "<img src=\"dog.jpg\" alt=\"\">",
    question: "What does the empty alt text mean?",
    options: ["The image failed to load", "The image is decorative, so screen readers should skip it", "The image has no file", "The image is hidden"],
    answer: 1,
    explain: "An empty alt marks the image as decorative, so assistive technology skips it."
  },
  {
    id: "ht-intermediate-2",
    lang: "HTML",
    level: "intermediate",
    code: "<input type=\"password\">",
    question: "What is different about this input?",
    options: ["It validates the password", "The typed characters are hidden (shown as dots)", "It encrypts the value", "It cannot be submitted"],
    answer: 1,
    explain: "type=password masks the typed characters on screen; the value is still plain text."
  },
  {
    id: "ht-intermediate-3",
    lang: "HTML",
    level: "intermediate",
    code: "<input type=\"date\">",
    question: "What does the browser show for this input?",
    options: ["A text box", "A date picker", "A number spinner", "A colour picker"],
    answer: 1,
    explain: "type=date opens the browser's date picker control."
  },
  {
    id: "ht-intermediate-4",
    lang: "HTML",
    level: "intermediate",
    code: "<form method=\"post\">",
    question: "Where does the submitted data go?",
    options: ["Into the URL", "Into the request body", "Into a cookie", "Nowhere"],
    answer: 1,
    explain: "With method=post the form data travels in the request body, not the URL."
  },
  {
    id: "ht-intermediate-5",
    lang: "HTML",
    level: "intermediate",
    code: "<hr>",
    question: "What does this tag create?",
    options: ["A horizontal line across the page", "A heading", "A hidden input", "A table row"],
    answer: 0,
    explain: "hr is a void element that draws a thematic break — a horizontal line."
  },
  {
    id: "ht-intermediate-6",
    lang: "HTML",
    level: "intermediate",
    code: "<details>\n  <summary>More</summary>\n  <p>Hidden text</p>\n</details>",
    question: "What does this create?",
    options: ["A popup window", "An expandable section the user can open and close", "A form", "A table"],
    answer: 1,
    explain: "details with a summary gives a built-in expandable section."
  },
  {
    id: "ht-intermediate-7",
    lang: "HTML",
    level: "intermediate",
    code: "<th>Name</th>",
    question: "What is a th cell?",
    options: ["A data cell", "A header cell for a row or column", "A table row", "A table caption"],
    answer: 1,
    explain: "th marks a header cell; td marks an ordinary data cell."
  },
  {
    id: "ht-intermediate-8",
    lang: "HTML",
    level: "intermediate",
    code: "<video controls>\n  <source src=\"clip.mp4\" type=\"video/mp4\">\n</video>",
    question: "What does the controls attribute do?",
    options: ["The video plays automatically", "The browser shows play, pause and volume controls", "The video loops forever", "The video is muted"],
    answer: 1,
    explain: "controls tells the browser to show its built-in playback controls."
  },
  {
    id: "ht-intermediate-9",
    lang: "HTML",
    level: "intermediate",
    code: "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
    question: "What does this do on a phone?",
    options: ["It sets the page title", "It makes the page render at the phone's real width", "It disables scrolling", "It loads a mobile stylesheet"],
    answer: 1,
    explain: "The viewport meta makes the layout width match the device width."
  },
  {
    id: "ht-intermediate-10",
    lang: "HTML",
    level: "intermediate",
    code: "<input type=\"number\" min=\"1\" max=\"10\">",
    question: "What does this input accept?",
    options: ["Any text", "Numbers only, and the browser checks the 1–10 range", "Only the numbers 1 and 10", "Dates only"],
    answer: 1,
    explain: "type=number accepts numbers, and min and max are checked on submit."
  },
  {
    id: "ht-hard-1",
    lang: "HTML",
    level: "hard",
    code: "<strong>Important</strong>",
    question: "What does strong mean, compared with <b>?",
    options: ["They are identical", "strong means the text is important (semantic); b is only bold with no extra meaning", "strong is bigger", "b is deprecated"],
    answer: 1,
    explain: "strong carries meaning — importance — while b is purely visual bold text."
  },
  {
    id: "ht-hard-2",
    lang: "HTML",
    level: "hard",
    code: "<table>\n  <caption>Marks</caption>\n  <tr><td>82</td></tr>\n</table>",
    question: "What does caption do?",
    options: ["It adds a title for the table", "It adds a row", "It hides the table", "It sorts the table"],
    answer: 0,
    explain: "caption gives the table a title, shown above it and announced by screen readers."
  },
  {
    id: "ht-hard-3",
    lang: "HTML",
    level: "hard",
    code: "<p>Text</p><p>More</p>",
    question: "What does the browser put between two paragraphs?",
    options: ["Nothing", "A blank line — paragraphs have default top and bottom margins", "A horizontal line", "Only a single line break"],
    answer: 1,
    explain: "p elements have default block margins, so paragraphs are separated by a blank line."
  },
  {
    id: "ht-hard-4",
    lang: "HTML",
    level: "hard",
    code: "<input type=\"hidden\" name=\"token\" value=\"abc\">",
    question: "Which of these is true about this input?",
    options: ["It is shown as a greyed-out box", "It is not shown on the page but its value is submitted with the form", "It is never submitted", "It requires a label"],
    answer: 1,
    explain: "type=hidden is invisible on the page, but its name and value are sent with the form."
  },
  {
    id: "ht-hard-5",
    lang: "HTML",
    level: "hard",
    code: "<select name=\"city\">\n  <option>Delhi</option>\n  <option selected>Kolkata</option>\n</select>",
    question: "Which option is shown when the page first loads?",
    options: ["Delhi — the first option always wins", "Kolkata — the selected attribute wins", "Neither — the list starts empty", "Both"],
    answer: 1,
    explain: "The selected attribute marks the option shown first."
  },
  {
    id: "ht-hard-6",
    lang: "HTML",
    level: "hard",
    code: "<a href=\"page.html\"></a>",
    question: "The link has no text inside it. What happens?",
    options: ["The link disappears completely", "The link is still in the page but has no visible text to click", "The browser adds the URL as the text", "It becomes a button"],
    answer: 1,
    explain: "An empty link is still an element in the page, but there is nothing visible to click."
  },
  {
    id: "ht-hard-7",
    lang: "HTML",
    level: "hard",
    code: "<input type=\"range\" min=\"0\" max=\"100\">",
    question: "What does the browser show?",
    options: ["A text box", "A slider the user drags", "A date picker", "A checkbox"],
    answer: 1,
    explain: "type=range renders a slider control between min and max."
  },
  {
    id: "ht-hard-8",
    lang: "HTML",
    level: "hard",
    code: "<em>Really</em>",
    question: "What does em mean?",
    options: ["Italic text with no extra meaning", "Emphasis — the text is stressed, announced with emphasis by screen readers", "It makes text bigger", "It underlines text"],
    answer: 1,
    explain: "em marks emphasis, which screen readers can announce with stress; i is only visual italics."
  },
  {
    id: "ht-hard-9",
    lang: "HTML",
    level: "hard",
    code: "<textarea rows=\"4\">Hello</textarea>",
    question: "How is the text 'Hello' different from an input's value?",
    options: ["It is the textarea's initial value, shown inside the box", "It is a placeholder that disappears when you type", "It is the label", "It is not shown"],
    answer: 0,
    explain: "A textarea's starting text goes between its tags, not in a value attribute."
  },
  {
    id: "ht-hard-10",
    lang: "HTML",
    level: "hard",
    code: "<figure>\n  <img src=\"cat.jpg\" alt=\"A cat\">\n  <figcaption>A cat</figcaption>\n</figure>",
    question: "What does figcaption do?",
    options: ["It replaces the alt text", "It adds a visible caption for the figure", "It hides the image", "It makes the image a link"],
    answer: 1,
    explain: "figcaption is the visible caption for the figure; alt text is separate and only for screen readers."
  },
  {
    id: "cs-easy-1",
    lang: "CSS",
    level: "easy",
    code: "p { color: red; }",
    question: "What does this rule do?",
    options: ["Makes all paragraphs red", "Makes all headings red", "Removes paragraphs", "Makes the page background red"],
    answer: 0,
    explain: "The p selector targets paragraphs and sets their text colour to red."
  },
  {
    id: "cs-easy-2",
    lang: "CSS",
    level: "easy",
    code: "h1 { font-size: 32px; }",
    question: "What does this rule do?",
    options: ["Makes all h1 headings 32px in size", "Makes all paragraphs 32px in size", "Adds 32px of margin to headings", "Makes the page 32px wide"],
    answer: 0,
    explain: "The h1 selector targets top-level headings and font-size: 32px sets their text size."
  },
  {
    id: "cs-easy-3",
    lang: "CSS",
    level: "easy",
    code: ".box { background-color: yellow; }",
    question: "What does this rule do?",
    options: ["Gives every element a yellow background", "Gives elements with class box a yellow background", "Gives the element with id box a yellow background", "Makes the text yellow"],
    answer: 1,
    explain: "A dot before the name targets a class, so .box styles elements with class box."
  },
  {
    id: "cs-easy-4",
    lang: "CSS",
    level: "easy",
    code: "div { margin: 10px; }",
    question: "What does margin: 10px do?",
    options: ["Adds 10px of space inside the div, around its content", "Adds 10px of space outside the div, between it and its neighbours", "Makes the div 10px wide", "Adds a 10px border"],
    answer: 1,
    explain: "Margin is the space outside the border, between the element and its neighbours."
  },
  {
    id: "cs-easy-5",
    lang: "CSS",
    level: "easy",
    code: "h2 { text-align: center; }",
    question: "What does this rule do?",
    options: ["Centres the h2 element on the page", "Centres the text inside the h2", "Makes the h2 bold", "Adds space above the h2"],
    answer: 1,
    explain: "text-align aligns the text inside the element, so center centres the heading text."
  },
  {
    id: "cs-easy-6",
    lang: "CSS",
    level: "easy",
    code: ".card { border: 1px solid black; }",
    question: "What does this rule do?",
    options: ["Removes the card border", "Adds a 1px solid black border around the card", "Makes the card text black", "Adds a black background"],
    answer: 1,
    explain: "border: 1px solid black draws a 1px solid black line around the element."
  },
  {
    id: "cs-easy-7",
    lang: "CSS",
    level: "easy",
    code: ".hidden { display: none; }",
    question: "What does display: none do?",
    options: ["Makes the element invisible but keeps its space", "Removes the element from the page entirely, as if it were not there", "Makes the element transparent", "Moves the element off screen"],
    answer: 1,
    explain: "display: none removes the element from layout completely, so it takes no space."
  },
  {
    id: "cs-easy-8",
    lang: "CSS",
    level: "easy",
    code: "p { font-weight: bold; }",
    question: "What does this rule do?",
    options: ["Makes paragraphs larger", "Makes paragraph text bold", "Makes paragraphs italic", "Underlines paragraphs"],
    answer: 1,
    explain: "font-weight: bold makes the text bold."
  },
  {
    id: "cs-easy-9",
    lang: "CSS",
    level: "easy",
    code: "body { background-color: lightblue; }",
    question: "What does this rule do?",
    options: ["Makes all text light blue", "Makes the page background light blue", "Makes all links light blue", "Adds a light blue border to the page"],
    answer: 1,
    explain: "background-color on body colours the page background."
  },
  {
    id: "cs-easy-10",
    lang: "CSS",
    level: "easy",
    code: ".box { padding: 20px; }",
    question: "What does padding: 20px do?",
    options: ["Adds 20px of space outside the box", "Adds 20px of space inside the box, between its border and its content", "Makes the box 20px wide", "Moves the box 20px down"],
    answer: 1,
    explain: "Padding is the space inside the border, around the content."
  },
  {
    id: "cs-intermediate-1",
    lang: "CSS",
    level: "intermediate",
    code: "#menu { color: red; }\n.item { color: blue; }",
    question: "An element has id menu and class item. Which colour wins?",
    options: ["Red — the ID selector is more specific than the class selector", "Blue — the class rule comes second", "Both apply, so the text is purple", "Neither — the colours cancel out"],
    answer: 0,
    explain: "An ID selector has higher specificity than a class selector, so red wins."
  },
  {
    id: "cs-intermediate-2",
    lang: "CSS",
    level: "intermediate",
    code: ".box { box-sizing: border-box; width: 200px; padding: 20px; border: 5px solid black; }",
    question: "How wide is this element in total on screen?",
    options: ["200px", "230px", "250px", "240px"],
    answer: 0,
    explain: "With border-box the width already includes padding and border, so the total stays 200px."
  },
  {
    id: "cs-intermediate-3",
    lang: "CSS",
    level: "intermediate",
    code: ".row { display: flex; flex-direction: row; justify-content: center; }",
    question: "In this flex row, what does justify-content: center do?",
    options: ["Centres the items vertically", "Centres the items horizontally along the row", "Makes the items wrap to a new line", "Makes the items equal width"],
    answer: 1,
    explain: "In a row the main axis is horizontal, so justify-content centres items horizontally."
  },
  {
    id: "cs-intermediate-4",
    lang: "CSS",
    level: "intermediate",
    code: ".parent { position: relative; }\n.child { position: absolute; top: 10px; left: 10px; }",
    question: "Where is the child placed?",
    options: ["10px from the top-left of the viewport", "10px from the top-left of its parent", "10px from the top-left of the whole page", "In its normal position, unchanged"],
    answer: 1,
    explain: "An absolute element is positioned against its nearest positioned ancestor, here the relative parent."
  },
  {
    id: "cs-intermediate-5",
    lang: "CSS",
    level: "intermediate",
    code: "a:hover { color: red; }",
    question: "When does this rule apply?",
    options: ["When the link is clicked", "When the mouse pointer is over the link", "When the link has been visited", "Always"],
    answer: 1,
    explain: ":hover matches an element while the pointer is over it."
  },
  {
    id: "cs-intermediate-6",
    lang: "CSS",
    level: "intermediate",
    code: "html { font-size: 16px; }\nh1 { font-size: 2rem; }",
    question: "How large is the h1 text?",
    options: ["2px", "16px", "32px", "18px"],
    answer: 2,
    explain: "rem is relative to the root (html) font size, so 2rem is 2 times 16px, which is 32px."
  },
  {
    id: "cs-intermediate-7",
    lang: "CSS",
    level: "intermediate",
    code: "span { display: inline; width: 200px; height: 100px; }",
    question: "What happens to the width and height on this inline span?",
    options: ["They apply normally", "They are ignored — inline elements do not take width or height", "Only the width applies", "Only the height applies"],
    answer: 1,
    explain: "Inline elements ignore width and height; use inline-block if you need to set them."
  },
  {
    id: "cs-intermediate-8",
    lang: "CSS",
    level: "intermediate",
    code: ".btn { transition: background-color 0.3s ease; }\n.btn:hover { background-color: navy; }",
    question: "What happens when the mouse moves over the button?",
    options: ["The colour changes instantly", "The colour fades to navy over 0.3 seconds", "The button disappears for 0.3 seconds", "Nothing — transitions only work on width"],
    answer: 1,
    explain: "The transition animates the background-color change over 0.3 seconds."
  },
  {
    id: "cs-intermediate-9",
    lang: "CSS",
    level: "intermediate",
    code: ".grid { display: grid; grid-template-columns: 1fr 2fr; }",
    question: "How wide are the two columns relative to each other?",
    options: ["Equal width", "The second column is twice as wide as the first", "The first column is twice as wide as the second", "The first is 1px and the second is 2px"],
    answer: 1,
    explain: "fr shares the free space: 1fr and 2fr split it into 3 parts, so the second column gets 2 parts."
  },
  {
    id: "cs-intermediate-10",
    lang: "CSS",
    level: "intermediate",
    code: ".box { overflow: auto; }",
    question: "What does overflow: auto do?",
    options: ["Always shows scrollbars", "Never shows scrollbars", "Shows scrollbars only when the content overflows", "Hides overflowing content with no scrollbar"],
    answer: 2,
    explain: "auto adds scrollbars only when the content is too big for the box."
  },
  {
    id: "cs-hard-1",
    lang: "CSS",
    level: "hard",
    code: "p { color: red; }\np { color: blue; }",
    question: "Two rules have the same specificity. Which colour wins?",
    options: ["Red — the first rule wins", "Blue — the later rule wins when specificity is equal", "Neither — the browser picks at random", "The text becomes purple"],
    answer: 1,
    explain: "When specificity is equal, the cascade uses source order: the later rule wins."
  },
  {
    id: "cs-hard-2",
    lang: "CSS",
    level: "hard",
    code: ".box { z-index: 999; }",
    question: "This element is position: static (the default). What does z-index: 999 do?",
    options: ["It puts the element on top of everything", "Nothing — z-index only works on positioned elements", "It moves the element 999px down", "It makes the element 999px wide"],
    answer: 1,
    explain: "z-index has no effect on statically positioned elements; the element must be relative, absolute, fixed or sticky."
  },
  {
    id: "cs-hard-3",
    lang: "CSS",
    level: "hard",
    code: ".btn { color: red; border: 2px solid currentColor; }",
    question: "What colour is the button border?",
    options: ["Black — the default border colour", "Red — currentColor means the element's own text colour", "Blue — the browser default", "Transparent"],
    answer: 1,
    explain: "currentColor takes the value of the element's color property, here red."
  },
  {
    id: "cs-hard-4",
    lang: "CSS",
    level: "hard",
    code: "p::before { content: \"Note: \"; font-weight: bold; }",
    question: "What does this rule do?",
    options: ["It selects the first paragraph", "It inserts the text Note: before every paragraph", "It makes the first letter bold", "It does nothing — ::before needs JavaScript"],
    answer: 1,
    explain: "::before with a content value inserts generated content before the element's own content."
  },
  {
    id: "cs-hard-5",
    lang: "CSS",
    level: "hard",
    code: "div { color: red; margin: 20px; }\np {  }",
    question: "The paragraph is inside the div. Which property does it inherit from the div?",
    options: ["color — text colour is inherited, margin is not", "margin — spacing is inherited, colour is not", "Both color and margin", "Neither"],
    answer: 0,
    explain: "color is an inherited property, but margin is not; the paragraph gets red text but no margin from the div."
  },
  {
    id: "cs-hard-6",
    lang: "CSS",
    level: "hard",
    code: ".box { --brand: blue; color: var(--missing, green); }",
    question: "What colour is the text?",
    options: ["Blue", "Green — the fallback is used because --missing is not defined", "Black — the declaration is invalid", "No colour is applied"],
    answer: 1,
    explain: "var(--missing, green) uses the fallback green when the custom property --missing is not defined."
  },
  {
    id: "cs-hard-7",
    lang: "CSS",
    level: "hard",
    code: ".header { position: sticky; }",
    question: "Why might this sticky header never stick?",
    options: ["Sticky always works without any other property", "No top, bottom, left or right offset was given, so it has nowhere to stick to", "Sticky only works on div elements", "Sticky needs display: flex"],
    answer: 1,
    explain: "A sticky element needs an offset such as top: 0; without one it never sticks."
  },
  {
    id: "cs-hard-8",
    lang: "CSS",
    level: "hard",
    code: ".fade { opacity: 0; animation: fadein 1s ease; }\n@keyframes fadein { from { opacity: 0; } to { opacity: 1; } }",
    question: "After the 1 second animation finishes, with no animation-fill-mode set, what is the element's opacity?",
    options: ["0 — without a fill mode it returns to its own opacity of 0", "1 — the animation keeps its final value automatically", "0.5 — it settles halfway", "It disappears from the page"],
    answer: 0,
    explain: "Without animation-fill-mode: forwards, the element returns to its own styles after the animation ends, so its opacity goes back to 0."
  },
  {
    id: "cs-hard-9",
    lang: "CSS",
    level: "hard",
    code: "img { width: 200px; height: 200px; object-fit: cover; }",
    question: "What does object-fit: cover do to a wide photo in this square box?",
    options: ["It squashes the photo into a square", "It fills the box, cropping the sides, without distorting the photo", "It shows the whole photo with empty space above and below", "It hides the photo"],
    answer: 1,
    explain: "cover scales the image to fill the box while keeping its aspect ratio, cropping what does not fit."
  },
  {
    id: "cs-hard-10",
    lang: "CSS",
    level: "hard",
    code: "h1 { font-size: clamp(20px, 4vw, 40px); }",
    question: "What does clamp(20px, 4vw, 40px) do?",
    options: ["It always uses 4vw", "It uses 4vw but never smaller than 20px and never larger than 40px", "It picks the largest of the three values", "It picks the smallest of the three values"],
    answer: 1,
    explain: "clamp(min, preferred, max) uses the preferred value but clamps it between the minimum and maximum."
  },
  {
    id: "re-easy-1",
    lang: "React",
    level: "easy",
    code: "function Hello() {\n  return <h1>Hello!</h1>;\n}",
    question: "What does this code define?",
    options: ["A React component called Hello that renders a heading", "A CSS class called Hello", "An HTML page", "A database table"],
    answer: 0,
    explain: "Hello is a function component: it returns JSX, here an h1 heading."
  },
  {
    id: "re-easy-2",
    lang: "React",
    level: "easy",
    code: "const name = \"Aryan\";\nreturn <p>Hello, {name}!</p>;",
    question: "What is the output?",
    options: ["Hello, {name}!", "Hello, name!", "Hello, Aryan!", "Hello, undefined!"],
    answer: 2,
    explain: "Curly braces in JSX insert the JavaScript value, so {name} renders Aryan."
  },
  {
    id: "re-easy-3",
    lang: "React",
    level: "easy",
    code: "function Greeting({ name }) {\n  return <p>Hi, {name}</p>;\n}\n<Greeting name=\"Priya\" />",
    question: "What is the output?",
    options: ["Hi, Priya", "Hi, name", "Hi, Greeting", "Hi, undefined"],
    answer: 0,
    explain: "The prop name is passed as Priya, so the component renders Hi, Priya."
  },
  {
    id: "re-easy-4",
    lang: "React",
    level: "easy",
    code: "const [count, setCount] = useState(0);",
    question: "What is the starting value of count?",
    options: ["1", "0", "undefined", "null"],
    answer: 1,
    explain: "useState(0) sets the initial state to 0."
  },
  {
    id: "re-easy-5",
    lang: "React",
    level: "easy",
    code: "<button onClick={() => alert(\"Hi\")}>Say hi</button>",
    question: "What happens when the button is clicked?",
    options: ["Nothing", "An alert saying Hi appears", "The page reloads", "The button disappears"],
    answer: 1,
    explain: "onClick runs the handler on click, and the handler shows an alert saying Hi."
  },
  {
    id: "re-easy-6",
    lang: "React",
    level: "easy",
    code: "return <div className=\"card\">Hello</div>;",
    question: "Why is className used instead of class?",
    options: ["class is slower in React", "class is a reserved word in JavaScript, so JSX uses className", "class only works on headings", "There is no reason — both work"],
    answer: 1,
    explain: "class is reserved in JavaScript, so JSX uses className for the CSS class attribute."
  },
  {
    id: "re-easy-7",
    lang: "React",
    level: "easy",
    code: "const fruits = [\"apple\", \"banana\"];\nreturn <ul>{fruits.map(f => <li key={f}>{f}</li>)}</ul>;",
    question: "What is the output?",
    options: ["A list with apple and banana", "A list with one item: fruits", "An empty list", "An error — map cannot be used in JSX"],
    answer: 0,
    explain: "map renders one li per fruit, giving a list with apple and banana."
  },
  {
    id: "re-easy-8",
    lang: "React",
    level: "easy",
    code: "const isLoggedIn = true;\nreturn <p>{isLoggedIn ? \"Welcome back\" : \"Please log in\"}</p>;",
    question: "What is the output?",
    options: ["Welcome back", "Please log in", "true", "isLoggedIn"],
    answer: 0,
    explain: "The ternary picks the first branch when isLoggedIn is true, so it renders Welcome back."
  },
  {
    id: "re-easy-9",
    lang: "React",
    level: "easy",
    code: "function App() {\n  return (\n    <>\n      <h1>Title</h1>\n      <p>Text</p>\n    </>\n  );\n}",
    question: "What do the empty <> </> tags do?",
    options: ["They render an empty div", "They are a fragment: they group the two elements without adding a DOM node", "They hide the heading and paragraph", "They are a comment"],
    answer: 1,
    explain: "<> </> is a fragment that groups siblings into one root without adding an extra element to the page."
  },
  {
    id: "re-easy-10",
    lang: "React",
    level: "easy",
    code: "const [text, setText] = useState(\"\");\n<input value={text} onChange={e => setText(e.target.value)} />",
    question: "What happens when the user types in this input?",
    options: ["Nothing — the input is read-only", "The text state updates to what the user typed, and the input shows it", "The page reloads", "The input clears itself"],
    answer: 1,
    explain: "This is a controlled input: onChange updates the state, and value shows the state back in the input."
  },
  {
    id: "re-intermediate-1",
    lang: "React",
    level: "intermediate",
    code: "const [count, setCount] = useState(0);\nfunction add() { setCount(count + 1); setCount(count + 1); setCount(count + 1); }",
    question: "count starts at 0 and add() runs once in a click handler. What is count after the re-render?",
    options: ["3", "1", "0", "2"],
    answer: 1,
    explain: "All three calls use the same count value from this render (0), so each sets count to 1 and the result is 1. Use the functional form to add 3."
  },
  {
    id: "re-intermediate-2",
    lang: "React",
    level: "intermediate",
    code: "const [count, setCount] = useState(0);\nfunction add() { setCount(c => c + 1); setCount(c => c + 1); setCount(c => c + 1); }",
    question: "count starts at 0 and add() runs once. What is count after the re-render?",
    options: ["1", "2", "3", "0"],
    answer: 2,
    explain: "Each functional updater receives the latest queued value, so 0 becomes 1, then 2, then 3."
  },
  {
    id: "re-intermediate-3",
    lang: "React",
    level: "intermediate",
    code: "<button onClick={handleClick}>Click</button>",
    question: "Which version passes the function so React calls it on click?",
    options: ["onClick={handleClick}", "onClick={handleClick()}", "onClick=\"handleClick\"", "onClick={handleClick;}"],
    answer: 0,
    explain: "Pass the function itself, onClick={handleClick}; the parentheses would call it immediately during rendering."
  },
  {
    id: "re-intermediate-4",
    lang: "React",
    level: "intermediate",
    code: "const [user, setUser] = useState({ name: \"Aryan\", age: 18 });\nsetUser({ age: 19 });",
    question: "After this setUser call, what is user.name?",
    options: ["Aryan — setUser merges the new object with the old one", "undefined — useState replaces the whole object, it does not merge", "19", "An error is thrown"],
    answer: 1,
    explain: "Unlike class setState, the useState setter replaces the whole value, so name is lost unless you spread the old object."
  },
  {
    id: "re-intermediate-5",
    lang: "React",
    level: "intermediate",
    code: "const count = 0;\nreturn <div>{count && <p>You have items</p>}</div>;",
    question: "What is the output?",
    options: ["You have items", "Nothing at all", "0", "false"],
    answer: 2,
    explain: "count && ... evaluates to 0, and React renders the number 0. Use count > 0 && ... instead."
  },
  {
    id: "re-intermediate-6",
    lang: "React",
    level: "intermediate",
    code: "useEffect(() => {\n  document.title = \"Hello\";\n}, []);",
    question: "When does this effect run?",
    options: ["After every render", "Once, after the first render", "Before the first render", "Never"],
    answer: 1,
    explain: "An empty dependency array means the effect runs once after the component first renders."
  },
  {
    id: "re-intermediate-7",
    lang: "React",
    level: "intermediate",
    code: "useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);",
    question: "What does the returned function do?",
    options: ["It runs the timer again", "It is the cleanup: React runs it when the component unmounts, clearing the timer", "It starts the effect", "It does nothing — cleanup functions are ignored"],
    answer: 1,
    explain: "The function an effect returns is its cleanup; React runs it on unmount (and before re-running the effect)."
  },
  {
    id: "re-intermediate-8",
    lang: "React",
    level: "intermediate",
    code: "function Item({ name }) { return <li>{name}</li>; }\n// Inside a parent:\n<Item key={5} name=\"Pen\" />",
    question: "Can the Item component read its own key as props.key?",
    options: ["Yes — key is a normal prop", "No — React strips key out; it is not available as a prop", "Yes, but only if the key is a string", "Only in class components"],
    answer: 1,
    explain: "key is special: React uses it for reconciliation and does not pass it into props."
  },
  {
    id: "re-intermediate-9",
    lang: "React",
    level: "intermediate",
    code: "function Form() {\n  function submit(e) { e.preventDefault(); }\n  return <form onSubmit={submit}><button>Save</button></form>;\n}",
    question: "What does e.preventDefault() do here?",
    options: ["It stops the button from rendering", "It stops the form from reloading the page on submit", "It clears the form fields", "It stops React from re-rendering"],
    answer: 1,
    explain: "A form submit reloads the page by default; preventDefault stops that so React can handle the submit."
  },
  {
    id: "re-intermediate-10",
    lang: "React",
    level: "intermediate",
    code: "function Greeting(props) {\n  props.name = \"Changed\";\n  return <p>{props.name}</p>;\n}",
    question: "What is wrong with this component?",
    options: ["Nothing — props can be changed freely", "Props are read-only; a component must never mutate its own props", "The function name must be lowercase", "props.name must be a number"],
    answer: 1,
    explain: "Props are read-only. Mutating them breaks React's data flow; use state for values that change."
  },
  {
    id: "re-hard-1",
    lang: "React",
    level: "hard",
    code: "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
    question: "What happens to count over time?",
    options: ["It increases by 1 every second forever", "It becomes 1 after one second and then stays at 1", "It increases by 2 every second", "It stays at 0"],
    answer: 1,
    explain: "The effect runs once and closes over count = 0, so every tick calls setCount(0 + 1). Use the functional form setCount(c => c + 1) to fix it."
  },
  {
    id: "re-hard-2",
    lang: "React",
    level: "hard",
    code: "const [items, setItems] = useState([{ id: 1, text: \"a\" }, { id: 2, text: \"b\" }]);\n// Rendered with key={index} and an input in each row.\n// A new item is inserted at the start of the list.",
    question: "What goes wrong when keys are array indexes and an item is inserted at the start?",
    options: ["Nothing — index keys are always safe", "React can keep the old input state in the wrong row, because each row's index now points to a different item", "The list fails to render", "The new item is always rendered last"],
    answer: 1,
    explain: "With index keys, inserting at the start shifts every index, so React reuses the wrong row state for each item. Stable ids avoid this."
  },
  {
    id: "re-hard-3",
    lang: "React",
    level: "hard",
    code: "const [show, setShow] = useState(true);\nreturn show ? <Counter /> : null;\n// Counter has its own useState count.",
    question: "show becomes false, then true again. What is Counter's count when it reappears?",
    options: ["It keeps its old count", "It resets to its initial value, because unmounting destroys its state", "It becomes 0 only if the key changed", "It doubles"],
    answer: 1,
    explain: "Removing a component unmounts it and destroys its state; mounting it again starts fresh."
  },
  {
    id: "re-hard-4",
    lang: "React",
    level: "hard",
    code: "const [count, setCount] = useState(0);\n// A button calls setCount(0) when count is already 0.",
    question: "What does React do when setCount is called with the same value the state already has?",
    options: ["It always re-renders", "It bails out and skips the re-render, because the new value is identical by Object.is", "It throws an error", "It resets the component"],
    answer: 1,
    explain: "React compares with Object.is and bails out of rendering when the new state is identical to the current state."
  },
  {
    id: "re-hard-5",
    lang: "React",
    level: "hard",
    code: "function Parent() {\n  function Child() { return <p>Hi</p>; }\n  return <Child />;\n}",
    question: "Child is defined inside Parent. What happens to Child's state on every Parent re-render?",
    options: ["It is preserved normally", "It is lost, because Child is a new component type on every render and React remounts it", "It doubles", "Parent stops re-rendering"],
    answer: 1,
    explain: "A component defined inside another is recreated on every render, so React sees a different component type and remounts it, resetting its state. Define components at the top level."
  },
  {
    id: "re-hard-6",
    lang: "React",
    level: "hard",
    code: "const ref = useRef(0);\nref.current = ref.current + 1;",
    question: "Does changing ref.current trigger a re-render?",
    options: ["Yes, like setState", "No — mutating a ref does not trigger a re-render", "Yes, but only once", "It throws an error"],
    answer: 1,
    explain: "Refs persist across renders but changing .current does not schedule a render; that is what makes them useful for values like timer ids."
  },
  {
    id: "re-hard-7",
    lang: "React",
    level: "hard",
    code: "useEffect(() => {\n  fetch(\"/api/data\").then(r => r.json()).then(setData);\n}, [query]);",
    question: "query changes quickly from A to B. What can go wrong?",
    options: ["Nothing — React cancels the first fetch automatically", "The slower first fetch can finish last and overwrite the newer B results", "The effect runs only once", "fetch throws an error"],
    answer: 1,
    explain: "React does not cancel the fetch. A slow response for A arriving after B's response overwrites the fresh data — a race condition. Guard with an ignore flag or AbortController."
  },
  {
    id: "re-hard-8",
    lang: "React",
    level: "hard",
    code: "const [count, setCount] = useState(0);\nconst doubled = count * 2;\n// doubled is also stored in state and updated in an effect.",
    question: "Why is storing doubled in state a mistake?",
    options: ["It is not a mistake — derived values must be in state", "doubled can be computed from count during rendering, so storing it risks the two getting out of sync", "It makes count read-only", "It breaks the component"],
    answer: 1,
    explain: "Derived values should be computed during rendering. Storing a copy in state creates two sources of truth that can disagree."
  },
  {
    id: "re-hard-9",
    lang: "React",
    level: "hard",
    code: "function App() {\n  const [show, setShow] = useState(false);\n  if (show) {\n    const [extra, setExtra] = useState(0);\n  }\n  return <p>Hi</p>;\n}",
    question: "What is wrong with calling useState inside the if?",
    options: ["Nothing — hooks can be called anywhere", "Hooks must be called in the same order on every render; a conditional hook breaks that order", "useState cannot be used in App", "It only breaks in production"],
    answer: 1,
    explain: "React tracks hooks by call order. A hook inside a condition runs on some renders and not others, breaking the order — so hooks must be called unconditionally at the top level."
  },
  {
    id: "re-hard-10",
    lang: "React",
    level: "hard",
    code: "const [count, setCount] = useState(0);\n// In React 18, a setTimeout callback calls:\nsetCount(count + 1); setCount(count + 1);",
    question: "What is count after the re-render in React 18?",
    options: ["2 — setTimeout callbacks are not batched", "1 — React 18 batches state updates even inside setTimeout", "0 — setTimeout cannot update state", "It throws an error"],
    answer: 1,
    explain: "React 18 automatically batches all updates, including in setTimeout and native event handlers, so both calls use count = 0 and the result is 1."
  },
  {
    id: "db-easy-1",
    lang: "DBMS",
    level: "easy",
    code: "Students (id, name, course)",
    question: "Which column is the best primary key?",
    options: ["name", "course", "id", "All columns together"],
    answer: 2,
    explain: "id is unique for every student, so it identifies each row."
  },
  {
    id: "db-easy-2",
    lang: "DBMS",
    level: "easy",
    code: "Students (id, name, course)\n1, Aryan, BCA\n2, Meera, BCA",
    question: "How many tuples does this table have?",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explain: "A tuple is a row; there are 2 data rows (the header is not a tuple)."
  },
  {
    id: "db-easy-3",
    lang: "DBMS",
    level: "easy",
    code: "Enrolments (student_id, course_id)",
    question: "What does student_id most likely refer to?",
    options: ["A course name", "The primary key of Students", "A marks value", "Nothing — it is a spare column"],
    answer: 1,
    explain: "student_id is a foreign key referring to Students.id."
  },
  {
    id: "db-easy-4",
    lang: "DBMS",
    level: "easy",
    code: "Students (id, name, marks)\nmarks domain: integer 0 to 100",
    question: "Which value violates the domain of marks?",
    options: ["0", "100", "85", "105"],
    answer: 3,
    explain: "105 is outside the allowed range 0 to 100."
  },
  {
    id: "db-easy-5",
    lang: "DBMS",
    level: "easy",
    code: "Student --< Enrols >-- Course",
    question: "In this ER diagram, what is Enrols?",
    options: ["An entity", "An attribute", "A relationship", "A primary key"],
    answer: 2,
    explain: "The diamond is a relationship between Student and Course."
  },
  {
    id: "db-easy-6",
    lang: "DBMS",
    level: "easy",
    code: "BEGIN;\nUPDATE accounts SET balance = balance - 500 WHERE id = 1;\nUPDATE accounts SET balance = balance + 500 WHERE id = 2;\nCOMMIT;",
    question: "What does COMMIT do here?",
    options: ["Undoes both updates", "Makes both updates permanent", "Locks the table forever", "Deletes the accounts"],
    answer: 1,
    explain: "COMMIT ends the transaction and makes its changes permanent."
  },
  {
    id: "db-easy-7",
    lang: "DBMS",
    level: "easy",
    code: "Students (id, name, phone_numbers)\n1, Aryan, \"98765, 91234\"",
    question: "Which normal form does this table violate?",
    options: ["1NF", "2NF", "3NF", "BCNF"],
    answer: 0,
    explain: "One cell holds two phone numbers, so values are not atomic — a 1NF violation."
  },
  {
    id: "db-easy-8",
    lang: "DBMS",
    level: "easy",
    code: "CREATE INDEX idx_students_name ON Students(name);",
    question: "What does this index mainly speed up?",
    options: ["Inserting rows", "Finding a student by name", "Deleting the table", "Backing up the database"],
    answer: 1,
    explain: "An index on name lets the DBMS find rows by name without scanning the table."
  },
  {
    id: "db-easy-9",
    lang: "DBMS",
    level: "easy",
    code: "R(A, B, C)  FD: A -> B",
    question: "What does A -> B mean?",
    options: ["A and B are the same column", "Knowing A fixes exactly one value of B", "B fixes exactly one value of A", "A is always larger than B"],
    answer: 1,
    explain: "A functional dependency means equal A values always have equal B values."
  },
  {
    id: "db-easy-10",
    lang: "DBMS",
    level: "easy",
    code: "Students (id PK, name)",
    question: "Which statement about the primary key id is true?",
    options: ["It may be NULL", "It may repeat", "It is unique and never NULL", "It must be a name"],
    answer: 2,
    explain: "Entity integrity: a primary key is unique and never NULL."
  },
  {
    id: "db-intermediate-1",
    lang: "DBMS",
    level: "intermediate",
    code: "R(A, B, C)  FDs: A -> B, B -> C",
    question: "What is the closure A+?",
    options: ["{A}", "{A, B}", "{A, B, C}", "{B, C}"],
    answer: 2,
    explain: "A gives B, B gives C, so A+ is {A, B, C}; A is a key of R."
  },
  {
    id: "db-intermediate-2",
    lang: "DBMS",
    level: "intermediate",
    code: "Enrol (student_id, course_id, instructor)\nKey: (student_id, course_id)\nFD: course_id -> instructor",
    question: "Which normal form is violated, and why?",
    options: ["1NF, because of a multi-valued cell", "2NF, because instructor depends on part of the key", "3NF, because of a transitive dependency", "BCNF, because instructor is not a key"],
    answer: 1,
    explain: "instructor depends on course_id, only part of the composite key — a partial dependency, so 2NF fails."
  },
  {
    id: "db-intermediate-3",
    lang: "DBMS",
    level: "intermediate",
    code: "Students (id, name)\nEnrolments (student_id, course)",
    question: "If a Students row is deleted while Enrolments still refers to it, with no ON DELETE action, what should the DBMS do?",
    options: ["Delete the Enrolments rows silently", "Allow the dangling reference", "Reject the delete (referential integrity)", "Set student_id to 0"],
    answer: 2,
    explain: "Referential integrity forbids a foreign key pointing at a row that no longer exists."
  },
  {
    id: "db-intermediate-4",
    lang: "DBMS",
    level: "intermediate",
    code: "R(A, B, C, D)  FDs: A -> B, B -> C, C -> D",
    question: "Is R in 3NF?",
    options: ["Yes, it is in 3NF", "No, because C depends transitively on the key A through B", "No, because A is not the only key", "Yes, it is in BCNF"],
    answer: 1,
    explain: "A is the key, and C is a non-key attribute depending transitively on A via B, so 3NF fails (it is in 2NF)."
  },
  {
    id: "db-intermediate-5",
    lang: "DBMS",
    level: "intermediate",
    code: "R(A, B, C, D)  FDs: A -> B, B -> C\nClosure of A: A+ = {A, B, C}",
    question: "Is (A, D) a superkey of R, and is it a candidate key?",
    options: ["No, because A+ does not contain D", "Yes, a superkey, but not a candidate key", "Yes, and it is also a candidate key", "No, because D is not in any FD"],
    answer: 2,
    explain: "(A, D)+ is {A, B, C, D}: A gives B and C, and D is in the set. It is minimal, because A+ is {A, B, C} (missing D) and D+ is just {D}, so (A, D) is a candidate key."
  },
  {
    id: "db-intermediate-6",
    lang: "DBMS",
    level: "intermediate",
    code: "R(A, B, C)  FDs: AB -> C, C -> A",
    question: "What are the candidate keys of R?",
    options: ["AB only", "AB and BC", "C only", "A and B"],
    answer: 1,
    explain: "AB+ is {A, B, C} and BC+ is {A, B, C} via C -> A, so both AB and BC are minimal keys."
  },
  {
    id: "db-intermediate-7",
    lang: "DBMS",
    level: "intermediate",
    code: "Weak entity: Room (room_no, beds)\nOwner: Hotel (hotel_id, name)",
    question: "Why is Room a weak entity?",
    options: ["It has too many attributes", "It cannot exist or be identified without its Hotel", "It has no attributes", "It is a relationship, not an entity"],
    answer: 1,
    explain: "A weak entity depends on its owner for existence and identity; room_no alone is not unique."
  },
  {
    id: "db-intermediate-8",
    lang: "DBMS",
    level: "intermediate",
    code: "Transaction T1 holds a write lock on A until it commits.\nTransaction T2 wants to read A.",
    question: "Which locking rule is T1 following?",
    options: ["Two-phase locking only", "Strict two-phase locking", "No locking at all", "Optimistic concurrency"],
    answer: 1,
    explain: "Strict 2PL holds all locks, especially write locks, until commit or abort."
  },
  {
    id: "db-intermediate-9",
    lang: "DBMS",
    level: "intermediate",
    code: "R(A, B, C)  FDs: A -> B, A -> C",
    question: "Which FD follows from Armstrong's axioms?",
    options: ["B -> A", "A -> BC", "C -> B", "BC -> A"],
    answer: 1,
    explain: "By the union rule, A -> B and A -> C together give A -> BC."
  },
  {
    id: "db-intermediate-10",
    lang: "DBMS",
    level: "intermediate",
    code: "After a crash, a committed transaction's changes were never written to the database file.",
    question: "What must recovery do for this transaction?",
    options: ["Undo it", "Redo it from the log", "Ignore it", "Ask the user to retype it"],
    answer: 1,
    explain: "Durability: committed work is replayed (redo) from the write-ahead log."
  },
  {
    id: "db-hard-1",
    lang: "DBMS",
    level: "hard",
    code: "R(A, B, C)  FDs: AB -> C, C -> A",
    question: "Is R in BCNF?",
    options: ["Yes, because every FD has a superkey on the left", "No, because C -> A has C, which is not a superkey", "Yes, because R is in 3NF", "No, because AB is not a key"],
    answer: 1,
    explain: "C+ is {C, A}, not all attributes, so C is not a superkey and C -> A violates BCNF. R is in 3NF because A is prime."
  },
  {
    id: "db-hard-2",
    lang: "DBMS",
    level: "hard",
    code: "R(A, B, C, D, E)  FDs: A -> BC, CD -> E, B -> D, E -> A",
    question: "Which set is a candidate key?",
    options: ["BD", "CD", "DE", "B"],
    answer: 1,
    explain: "CD+ is {A, B, C, D, E} via CD -> E, E -> A, A -> BC, B -> D, and neither C nor D alone determines all attributes. BD+ is only {B, D} and DE is not minimal because E alone is already a key."
  },
  {
    id: "db-hard-3",
    lang: "DBMS",
    level: "hard",
    code: "Schedule S: r1(A) w2(A) w1(A) r2(A)",
    question: "Is S conflict-serializable?",
    options: ["Yes, equivalent to T1 then T2", "Yes, equivalent to T2 then T1", "No, its precedence graph has a cycle", "Yes, because no transaction reads uncommitted data"],
    answer: 2,
    explain: "r1(A) before w2(A) gives T1 -> T2, and w2(A) before w1(A) gives T2 -> T1, a cycle, so S is not conflict-serializable."
  },
  {
    id: "db-hard-4",
    lang: "DBMS",
    level: "hard",
    code: "R(A, B, C)  FD: A -> B\nDecomposition: R1(A, B), R2(B, C)",
    question: "Is this decomposition lossless?",
    options: ["Yes, because A is common", "No, because the common attribute B determines neither A nor C", "Yes, because B is a key of R2", "No, because R1 has too few attributes"],
    answer: 1,
    explain: "The join attribute B must functionally determine R1 or R2; B determines neither A nor C, so joining can create spurious rows."
  },
  {
    id: "db-hard-5",
    lang: "DBMS",
    level: "hard",
    code: "FDs: A -> B, B -> C\nCanonical cover candidates: {A -> B, B -> C, A -> C}",
    question: "Which FD is redundant in the cover?",
    options: ["A -> B", "B -> C", "A -> C", "None — all are needed"],
    answer: 2,
    explain: "A -> C follows from A -> B and B -> C by transitivity, so it adds nothing to the cover."
  },
  {
    id: "db-hard-6",
    lang: "DBMS",
    level: "hard",
    code: "T1: lock-X(A) read(A) write(A) unlock(A) lock-X(B) ...\nT1 releases a lock, then later requests another lock.",
    question: "Which rule does T1 break?",
    options: ["Strict 2PL", "Two-phase locking", "Timestamp ordering", "The write-ahead log rule"],
    answer: 1,
    explain: "2PL forbids acquiring any lock after the first release; once shrinking starts, no more growing is allowed."
  },
  {
    id: "db-hard-7",
    lang: "DBMS",
    level: "hard",
    code: "Course (course, teacher, book)\nMVDs: course ->-> teacher, course ->-> teacher and book are independent",
    question: "Why is this relation not in 4NF?",
    options: ["It has a partial dependency", "It has a non-trivial multivalued dependency whose left side is not a superkey", "It is not in 1NF", "It has a transitive dependency"],
    answer: 1,
    explain: "4NF forbids non-trivial multivalued dependencies unless the left side is a superkey; course is not a superkey here."
  },
  {
    id: "db-hard-8",
    lang: "DBMS",
    level: "hard",
    code: "B+ tree: all data records live in the leaf nodes, leaves are linked in key order.",
    question: "What does this structure make fast?",
    options: ["Random inserts only", "Range scans in key order", "Deleting the whole table", "Unordered full scans"],
    answer: 1,
    explain: "Linked leaves let a range query walk forward in order without returning to the root for each record."
  },
  {
    id: "db-hard-9",
    lang: "DBMS",
    level: "hard",
    code: "T1 (timestamp 10) reads A. T2 (timestamp 20) writes A. T1 later tries to write A.",
    question: "Under basic timestamp ordering, what happens to T1's write?",
    options: ["It succeeds and overwrites T2", "It is rejected — T1 must abort and restart", "It waits for T2 to commit", "It writes to a new copy of A"],
    answer: 1,
    explain: "A write by an older transaction after a younger one has written the item is too late; timestamp ordering aborts the older transaction."
  },
  {
    id: "db-hard-10",
    lang: "DBMS",
    level: "hard",
    code: "Dense index: one index entry per record.\nSparse index: one entry per block.",
    question: "Which statement is true?",
    options: ["A sparse index can only be built on an unordered file", "A dense index needs fewer entries than a sparse index", "A sparse index requires the file to be ordered on the index key", "A dense index cannot find a record"],
    answer: 2,
    explain: "A sparse index points at blocks, so it only works when records are ordered by the index key and a block can be searched within."
  },
  {
    id: "os-easy-1",
    lang: "Operating Systems",
    level: "easy",
    code: "User program -> system call read() -> kernel -> disk",
    question: "What is a system call?",
    options: ["A phone call to support", "A program asking the kernel to do a privileged job", "A way to restart the computer", "A type of file"],
    answer: 1,
    explain: "System calls are the controlled interface between user programs and the kernel."
  },
  {
    id: "os-easy-2",
    lang: "Operating Systems",
    level: "easy",
    code: "Process: own memory + files + PCB\nThread: own stack, shares process memory",
    question: "What is the main difference between a process and a thread?",
    options: ["Threads have their own memory; processes share memory", "Processes own memory and resources; threads share their process's memory", "Threads are slower than processes", "There is no difference"],
    answer: 1,
    explain: "A process owns its resources; its threads share that memory and only have their own stack and registers."
  },
  {
    id: "os-easy-3",
    lang: "Operating Systems",
    level: "easy",
    code: "P1: arrival 0, burst 8\nP2: arrival 1, burst 4\nFCFS: P1 finishes at 8, P2 at 12",
    question: "What is P2's waiting time under FCFS?",
    options: ["0", "4", "7", "11"],
    answer: 2,
    explain: "P2 arrives at 1 and starts at 8, so it waits 7; its turnaround is 12 - 1 = 11."
  },
  {
    id: "os-easy-4",
    lang: "Operating Systems",
    level: "easy",
    code: "lock(mutex);\ncounter = counter + 1;\nunlock(mutex);",
    question: "What does the mutex protect here?",
    options: ["The counter from being read", "The critical section updating the shared counter", "The CPU from overheating", "The file system"],
    answer: 1,
    explain: "Only one process at a time may be inside the critical section, so the update cannot interleave."
  },
  {
    id: "os-easy-5",
    lang: "Operating Systems",
    level: "easy",
    code: "P1 holds A, waits for B\nP2 holds B, waits for A",
    question: "What is this situation called?",
    options: ["Starvation", "Deadlock", "Thrashing", "Paging"],
    answer: 1,
    explain: "Each process waits for a resource the other holds — a circular wait, so neither can proceed."
  },
  {
    id: "os-easy-6",
    lang: "Operating Systems",
    level: "easy",
    code: "Page size 4 KB, logical address = page 3, offset 100\nPage table: page 3 -> frame 7",
    question: "What is the physical frame for this address?",
    options: ["3", "4", "7", "100"],
    answer: 2,
    explain: "The page table maps page 3 to frame 7; the offset 100 is unchanged."
  },
  {
    id: "os-easy-7",
    lang: "Operating Systems",
    level: "easy",
    code: "Reference string: 7 0 1 2 0 3 0 4\nFrames: 3",
    question: "What is a page fault?",
    options: ["A disk error", "Accessing a page that is not in memory", "A wrong password", "A program crashing on purpose"],
    answer: 1,
    explain: "A page fault happens when the referenced page must be loaded from disk into a frame."
  },
  {
    id: "os-easy-8",
    lang: "Operating Systems",
    level: "easy",
    code: "Requests: 98, 183, 37, 122, 14, 124, 65, 67  Head at 53",
    question: "Under FCFS disk scheduling, which request is served first?",
    options: ["14", "65", "98", "183"],
    answer: 2,
    explain: "FCFS serves requests in arrival order, so 98 is first."
  },
  {
    id: "os-easy-9",
    lang: "Operating Systems",
    level: "easy",
    code: "PCB: pid, state, program counter, registers, memory limits, open files",
    question: "When the OS switches from one process to another, what does it save?",
    options: ["Only the program name", "The process state into its PCB", "The whole disk", "Nothing — it restarts the process"],
    answer: 1,
    explain: "A context switch saves the running process's registers and state in its PCB and loads the next one."
  },
  {
    id: "os-easy-10",
    lang: "Operating Systems",
    level: "easy",
    code: "Round Robin, time quantum = 2\nP1 burst 5, P2 burst 3, P3 burst 8, P4 burst 6 (all arrive at 0)",
    question: "How long does P1 run in its first turn?",
    options: ["5", "2", "3", "1"],
    answer: 1,
    explain: "Round Robin gives each process at most one quantum, 2 units, then moves to the next ready process."
  },
  {
    id: "os-intermediate-1",
    lang: "Operating Systems",
    level: "intermediate",
    code: "P1: arrival 0, burst 8\nP2: arrival 1, burst 4\nP3: arrival 2, burst 9\nP4: arrival 3, burst 5",
    question: "What is the average waiting time under FCFS?",
    options: ["7.75", "8.75", "15.25", "6.50"],
    answer: 1,
    explain: "Waiting times are 0, 7, 10, 18; their average is (0+7+10+18)/4 = 8.75."
  },
  {
    id: "os-intermediate-2",
    lang: "Operating Systems",
    level: "intermediate",
    code: "P1: arrival 0, burst 8\nP2: arrival 1, burst 4\nP3: arrival 2, burst 9\nP4: arrival 3, burst 5",
    question: "What is the average waiting time under non-preemptive SJF?",
    options: ["8.75", "7.75", "6.50", "11.75"],
    answer: 1,
    explain: "Order is P1, P2, P4, P3; waiting times are 0, 7, 9, 15, averaging 7.75."
  },
  {
    id: "os-intermediate-3",
    lang: "Operating Systems",
    level: "intermediate",
    code: "Reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1\nFrames: 3",
    question: "How many page faults does LRU give?",
    options: ["9", "12", "15", "10"],
    answer: 1,
    explain: "Simulating LRU on this classic string gives 12 faults (FIFO gives 15, Optimal 9)."
  },
  {
    id: "os-intermediate-4",
    lang: "Operating Systems",
    level: "intermediate",
    code: "Semaphore S = 1 (binary)\nP1: wait(S) ... signal(S)\nP2: wait(S) ... signal(S)",
    question: "What does this semaphore act as?",
    options: ["A counting pool of many resources", "A mutex — only one process in the critical section", "A message queue", "A disk scheduler"],
    answer: 1,
    explain: "A binary semaphore with initial value 1 allows exactly one process in at a time, like a mutex."
  },
  {
    id: "os-intermediate-5",
    lang: "Operating Systems",
    level: "intermediate",
    code: "Resources: A, B\nP1 holds A, waits for B\nP2 holds B, waits for A",
    question: "Which deadlock condition is shown by this ring of waits?",
    options: ["Mutual exclusion", "Hold and wait", "No preemption", "Circular wait"],
    answer: 3,
    explain: "P1 waits for P2 and P2 waits for P1, forming a circular wait."
  },
  {
    id: "os-intermediate-6",
    lang: "Operating Systems",
    level: "intermediate",
    code: "Available: (3, 3, 2)\nP1 need: (1, 2, 2)\nP3 need: (0, 1, 1)",
    question: "In the Banker's algorithm, why can P1 run first?",
    options: ["It has the largest need", "Its need is less than or equal to the available resources", "It arrived first", "It holds the most resources"],
    answer: 1,
    explain: "A process can run when its remaining need can be met from the available vector; (1,2,2) <= (3,3,2)."
  },
  {
    id: "os-intermediate-7",
    lang: "Operating Systems",
    level: "intermediate",
    code: "Requests: 98, 183, 37, 122, 14, 124, 65, 67  Head at 53",
    question: "What is the total head movement under SSTF?",
    options: ["640", "236", "331", "382"],
    answer: 1,
    explain: "SSTF order 65, 67, 37, 14, 98, 122, 124, 183 moves 12+2+30+23+84+24+2+59 = 236 cylinders."
  },
  {
    id: "os-intermediate-8",
    lang: "Operating Systems",
    level: "intermediate",
    code: "TLB hit ratio 80%, TLB time 20 ns, memory access 100 ns",
    question: "What is the effective access time?",
    options: ["100 ns", "120 ns", "140 ns", "220 ns"],
    answer: 2,
    explain: "Hit: 20+100 = 120 ns; miss: 20+100+100 = 220 ns. EAT = 0.8 x 120 + 0.2 x 220 = 140 ns."
  },
  {
    id: "os-intermediate-9",
    lang: "Operating Systems",
    level: "intermediate",
    code: "Page size 4 KB\nProcess uses 10 KB of data",
    question: "How much internal fragmentation is there in the last page?",
    options: ["0 KB", "2 KB", "4 KB", "10 KB"],
    answer: 1,
    explain: "10 KB needs 3 pages (12 KB); the last page holds 2 KB, so 2 KB is wasted."
  },
  {
    id: "os-intermediate-10",
    lang: "Operating Systems",
    level: "intermediate",
    code: "fork() returns 0 in the child, the child's pid in the parent, -1 on failure.",
    question: "After fork(), how many processes are running this code?",
    options: ["One", "Two — parent and child", "Zero", "As many as there are CPUs"],
    answer: 1,
    explain: "fork() creates one child, so parent and child both continue from the fork."
  },
  {
    id: "os-hard-1",
    lang: "Operating Systems",
    level: "hard",
    code: "P1: arrival 0, burst 8\nP2: arrival 1, burst 4\nP3: arrival 2, burst 9\nP4: arrival 3, burst 5",
    question: "Under SRTF (preemptive SJF), what is P1's turnaround time?",
    options: ["8", "10", "17", "26"],
    answer: 2,
    explain: "P1 runs 0-1, is preempted by P2 (finishes 5) and P4 (finishes 10), then runs 10-17. Turnaround = 17 - 0 = 17."
  },
  {
    id: "os-hard-2",
    lang: "Operating Systems",
    level: "hard",
    code: "Reference string: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5\nFrames: 3 -> 4",
    question: "What happens to FIFO page faults when frames increase from 3 to 4?",
    options: ["They fall from 9 to 8", "They rise from 9 to 10 — Belady's anomaly", "They stay at 9", "They fall to 6"],
    answer: 1,
    explain: "FIFO gives 9 faults with 3 frames and 10 with 4 frames on this string — more frames, more faults (Belady's anomaly)."
  },
  {
    id: "os-hard-3",
    lang: "Operating Systems",
    level: "hard",
    code: "Requests: 98, 183, 37, 122, 14, 124, 65, 67  Head at 53, disk end 199",
    question: "What is the total head movement under SCAN (sweeping up first)?",
    options: ["236", "640", "331", "382"],
    answer: 2,
    explain: "Up: 65, 67, 98, 122, 124, 183, then to 199, then down to 37, 14. Total = 331 cylinders."
  },
  {
    id: "os-hard-4",
    lang: "Operating Systems",
    level: "hard",
    code: "Available: (3, 3, 2)\nNeed: P0 (7,4,3) P1 (1,2,2) P2 (6,0,0) P3 (0,1,1) P4 (4,3,1)",
    question: "Which is a safe sequence?",
    options: ["P0, P1, P2, P3, P4", "P1, P3, P4, P0, P2", "P2, P0, P1, P3, P4", "P4, P2, P0, P1, P3"],
    answer: 1,
    explain: "P1 can run, then P3, then P4, then P0, then P2 — each need is met by the available plus released resources."
  },
  {
    id: "os-hard-5",
    lang: "Operating Systems",
    level: "hard",
    code: "Priority (lower number = higher priority), non-preemptive:\nP1 burst 10 pri 3, P2 burst 1 pri 1, P3 burst 2 pri 4, P4 burst 1 pri 5, P5 burst 5 pri 2 (all arrive at 0)",
    question: "What is the average waiting time?",
    options: ["6.50", "8.20", "7.75", "11.75"],
    answer: 1,
    explain: "Order P2, P5, P1, P3, P4; waiting times 0, 1, 6, 16, 18; average = 41/5 = 8.2."
  },
  {
    id: "os-hard-6",
    lang: "Operating Systems",
    level: "hard",
    code: "Peterson's solution: flag[i] = true; turn = j; while (flag[j] && turn == j) wait; // critical section",
    question: "What does Peterson's solution guarantee for two processes?",
    options: ["Mutual exclusion, but only with hardware help", "Mutual exclusion, progress and bounded waiting, in software alone", "No mutual exclusion at all", "Deadlock freedom only if both processes cooperate perfectly"],
    answer: 1,
    explain: "Peterson's algorithm is a pure software solution giving mutual exclusion, progress and bounded waiting for two processes."
  },
  {
    id: "os-hard-7",
    lang: "Operating Systems",
    level: "hard",
    code: "P1 burst 5, P2 burst 3, P3 burst 8, P4 burst 6 (all arrive at 0), Round Robin quantum 2",
    question: "When does P3 finish?",
    options: ["16", "20", "22", "11"],
    answer: 2,
    explain: "Timeline: P1 0-2, P2 2-4, P3 4-6, P4 6-8, P1 8-10, P2 10-11, P3 11-13, P4 13-15, P1 15-16, P3 16-18, P4 18-20, P3 20-22. P3 finishes at 22."
  },
  {
    id: "os-hard-8",
    lang: "Operating Systems",
    level: "hard",
    code: "Single instance of resource R.\nResource-allocation graph has a cycle: P1 -> R -> P2 -> R -> P1",
    question: "What does the cycle mean?",
    options: ["No deadlock — a cycle is harmless", "Deadlock is certain, because there is one instance per resource", "Starvation is certain", "The system is in a safe state"],
    answer: 1,
    explain: "With one instance of each resource, a cycle in the allocation graph means deadlock; with multiple instances a cycle only means deadlock may exist."
  },
  {
    id: "os-hard-9",
    lang: "Operating Systems",
    level: "hard",
    code: "Counting semaphore S = 3 (three identical printers)\nFour processes each do wait(S) to print.",
    question: "What happens to the fourth process?",
    options: ["It prints at once", "It blocks until a printer is freed", "It crashes", "It takes a printer from another process"],
    answer: 1,
    explain: "S falls to 0 after three waits; the fourth wait blocks until some process signals (releases) a printer."
  },
  {
    id: "os-hard-10",
    lang: "Operating Systems",
    level: "hard",
    code: "Two-level page table: outer table has 1024 entries, each inner table has 1024 entries, page size 4 KB.",
    question: "What is the size of the virtual address space?",
    options: ["4 MB", "4 GB", "1 GB", "1024 KB"],
    answer: 1,
    explain: "1024 x 1024 pages x 4 KB per page = 4 GB of virtual address space."
  },
];
