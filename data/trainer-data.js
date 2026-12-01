/* AI Coding Mentor — Predict the Output Trainer data.
   Every answer was verified by actually running the code
   (node / python3 / gcc) or, for Java only, by careful hand-tracing.
   See /tmp/acm-trainer-verification.md for the full log. */
const ACM_DATA_TRAINER = [
  // ---------- Python (8) ----------
  {
    id: "py-1",
    lang: "Python",
    code: "print(2**3 + 1)",
    question: "What is the output?",
    options: ["9", "8", "7", "10"],
    answer: 0,
    explain: "** has higher precedence than +, so 2**3 is 8, and 8 + 1 is 9."
  },
  {
    id: "py-2",
    lang: "Python",
    code: "x = [1, 2, 3]\nx.append(4)\nprint(len(x) * x[0])",
    question: "What is the output?",
    options: ["4", "12", "3", "16"],
    answer: 0,
    explain: "After append, the list has 4 items and x[0] is 1, so len(x) * x[0] is 4 * 1 = 4."
  },
  {
    id: "py-3",
    lang: "Python",
    code: "print(\"py\" * 2)",
    question: "What is the output?",
    options: ["pypy", "py2", "py py", "Error"],
    answer: 0,
    explain: "Multiplying a string by an integer repeats it, so \"py\" * 2 gives \"pypy\"."
  },
  {
    id: "py-4",
    lang: "Python",
    code: "a = 5\nb = 2\nprint(a // b, a % b)",
    question: "What is the output?",
    options: ["2 1", "2.5 1", "2 0", "3 1"],
    answer: 0,
    explain: "// is floor division (5 // 2 = 2) and % is the remainder (5 % 2 = 1), printed with a space between them."
  },
  {
    id: "py-5",
    lang: "Python",
    code: "for i in range(3):\n    print(i, end=\" \")",
    question: "What is the output?",
    options: ["0 1 2", "1 2 3", "0 1 2 3", "3 2 1"],
    answer: 0,
    explain: "range(3) gives 0, 1, 2, and end=\" \" prints each number followed by a space on one line."
  },
  {
    id: "py-6",
    lang: "Python",
    code: "s = \"hello\"\nprint(s[1:4])",
    question: "What is the output?",
    options: ["ell", "hel", "llo", "hell"],
    answer: 0,
    explain: "Slicing s[1:4] takes characters at index 1, 2 and 3 (the end index 4 is excluded), giving \"ell\"."
  },
  {
    id: "py-7",
    lang: "Python",
    code: "print(bool([]))",
    question: "What is the output?",
    options: ["False", "True", "0", "None"],
    answer: 0,
    explain: "An empty list is falsy in Python, so bool([]) is False."
  },
  {
    id: "py-8",
    lang: "Python",
    code: "def f(n):\n    return n * n\n\nprint(f(3) + f(2))",
    question: "What is the output?",
    options: ["13", "25", "10", "5"],
    answer: 0,
    explain: "f(3) returns 9 and f(2) returns 4, so the sum printed is 13."
  },

  // ---------- C (6) ----------
  {
    id: "c-1",
    lang: "C",
    code: "#include <stdio.h>\nint main() {\n    int a = 5, b = 2;\n    printf(\"%d\", a / b);\n    return 0;\n}",
    question: "What is the output?",
    options: ["2", "2.5", "2.0", "3"],
    answer: 0,
    explain: "Both operands are int, so / is integer division and 5 / 2 truncates to 2."
  },
  {
    id: "c-2",
    lang: "C",
    code: "#include <stdio.h>\nint main() {\n    int x = 5;\n    x += 3;\n    printf(\"%d\", x);\n    return 0;\n}",
    question: "What is the output?",
    options: ["8", "5", "3", "53"],
    answer: 0,
    explain: "x += 3 adds 3 to x, so x becomes 8 before it is printed."
  },
  {
    id: "c-3",
    lang: "C",
    code: "#include <stdio.h>\nint main() {\n    for (int i = 0; i < 3; i++)\n        printf(\"%d \", i);\n    return 0;\n}",
    question: "What is the output?",
    options: ["0 1 2", "1 2 3", "0 1 2 3", "1 2"],
    answer: 0,
    explain: "The loop runs with i = 0, 1, 2 and stops when i reaches 3, printing each value followed by a space."
  },
  {
    id: "c-4",
    lang: "C",
    code: "#include <stdio.h>\nint main() {\n    char s[] = \"code\";\n    printf(\"%c\", s[1]);\n    return 0;\n}",
    question: "What is the output?",
    options: ["o", "c", "d", "e"],
    answer: 0,
    explain: "Array indexing starts at 0, so s[1] is the second character of \"code\", which is 'o'."
  },
  {
    id: "c-5",
    lang: "C",
    code: "#include <stdio.h>\nint main() {\n    int a = 10;\n    if (a % 3 == 0) printf(\"yes\");\n    else printf(\"no\");\n    return 0;\n}",
    question: "What is the output?",
    options: ["no", "yes", "1", "0"],
    answer: 0,
    explain: "10 % 3 is 1, not 0, so the condition is false and the else branch prints \"no\"."
  },
  {
    id: "c-6",
    lang: "C",
    code: "#include <stdio.h>\nint main() {\n    int arr[3] = {1, 2, 3};\n    printf(\"%d\", arr[1] + arr[2]);\n    return 0;\n}",
    question: "What is the output?",
    options: ["5", "3", "6", "4"],
    answer: 0,
    explain: "arr[1] is 2 and arr[2] is 3, so their sum is 5."
  },

  // ---------- Java (6) — verified by hand-trace (no javac available) ----------
  {
    id: "java-1",
    lang: "Java",
    code: "public class Main {\n    public static void main(String[] args) {\n        int a = 7, b = 2;\n        System.out.println(a / b);\n    }\n}",
    question: "What is the output?",
    options: ["3", "3.5", "4", "2"],
    answer: 0,
    explain: "Both operands are int, so Java does integer division and 7 / 2 truncates to 3."
  },
  {
    id: "java-2",
    lang: "Java",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        System.out.println(s.length() + s.charAt(0));\n    }\n}",
    question: "What is the output?",
    options: ["78", "4J", "74", "5"],
    answer: 0,
    explain: "s.length() is 4 and s.charAt(0) is the char 'J', which is 74 as a number. Since neither side is a String, Java adds the numbers: 4 + 74 = 78."
  },
  {
    id: "java-3",
    lang: "Java",
    code: "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++)\n            System.out.print(i * 2 + \" \");\n    }\n}",
    question: "What is the output?",
    options: ["2 4 6", "1 2 3", "2 4 6 8", "1 3 5"],
    answer: 0,
    explain: "i runs 1, 2, 3, and each value is doubled before printing, giving 2, 4, 6."
  },
  {
    id: "java-4",
    lang: "Java",
    code: "public class Main {\n    public static void main(String[] args) {\n        int[] a = {2, 4, 6};\n        System.out.println(a[0] + a[2]);\n    }\n}",
    question: "What is the output?",
    options: ["8", "6", "10", "12"],
    answer: 0,
    explain: "a[0] is 2 and a[2] is 6, so the sum printed is 8."
  },
  {
    id: "java-5",
    lang: "Java",
    code: "public class Main {\n    public static void main(String[] args) {\n        boolean b = 5 > 3 && 2 > 4;\n        System.out.println(b);\n    }\n}",
    question: "What is the output?",
    options: ["false", "true", "1", "0"],
    answer: 0,
    explain: "5 > 3 is true but 2 > 4 is false, and true && false is false."
  },
  {
    id: "java-6",
    lang: "Java",
    code: "public class Main {\n    public static void main(String[] args) {\n        String s = \"hello\";\n        System.out.println(s.substring(1, 3));\n    }\n}",
    question: "What is the output?",
    options: ["el", "he", "ell", "lo"],
    answer: 0,
    explain: "substring(1, 3) takes characters at index 1 and 2 (the end index is excluded), giving \"el\"."
  },

  // ---------- JavaScript (6) ----------
  {
    id: "js-1",
    lang: "JavaScript",
    code: "console.log(2 + \"2\");",
    question: "What is the output?",
    options: ["22", "4", "NaN", "Error"],
    answer: 0,
    explain: "The + with a string triggers string concatenation, so the number 2 becomes \"2\" and the result is \"22\"."
  },
  {
    id: "js-2",
    lang: "JavaScript",
    code: "console.log(typeof []);",
    question: "What is the output?",
    options: ["object", "array", "list", "undefined"],
    answer: 0,
    explain: "In JavaScript, arrays are objects, so typeof [] is \"object\" — there is no separate \"array\" type."
  },
  {
    id: "js-3",
    lang: "JavaScript",
    code: "let a = [1, 2, 3];\nconsole.log(a.length + a[1]);",
    question: "What is the output?",
    options: ["5", "4", "6", "3"],
    answer: 0,
    explain: "a.length is 3 and a[1] is 2, so 3 + 2 = 5."
  },
  {
    id: "js-4",
    lang: "JavaScript",
    code: "console.log(0.1 + 0.2 === 0.3);",
    question: "What is the output?",
    options: ["false", "true", "0.30000000000000004", "NaN"],
    answer: 0,
    explain: "0.1 + 0.2 is 0.30000000000000004 in binary floating point, not exactly 0.3, so the strict equality is false."
  },
  {
    id: "js-5",
    lang: "JavaScript",
    code: "for (let i = 0; i < 3; i++) {\n    console.log(i);\n}",
    question: "What is the output?",
    options: ["0\n1\n2", "1\n2\n3", "0 1 2", "0\n1\n2\n3"],
    answer: 0,
    explain: "The loop prints i on its own line for i = 0, 1, 2, then stops when i reaches 3."
  },
  {
    id: "js-6",
    lang: "JavaScript",
    code: "console.log(\"5\" - 2);",
    question: "What is the output?",
    options: ["3", "52", "NaN", "Error"],
    answer: 0,
    explain: "Unlike +, the - operator always converts its operands to numbers, so \"5\" becomes 5 and 5 - 2 is 3."
  },

  // ---------- DSA / logic (4) — Python code, verified by running with python3 ----------
  {
    id: "dsa-1",
    lang: "DSA",
    code: "a = [1, 3, 5, 7, 9]\nprint(a[len(a) // 2])",
    question: "Binary search starts at the middle element. What is the middle element of this sorted list?",
    options: ["5", "3", "7", "1"],
    answer: 0,
    explain: "The list has 5 items, so len(a) // 2 is 2, and a[2] is 5 — the middle element binary search checks first."
  },
  {
    id: "dsa-2",
    lang: "DSA",
    code: "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)",
    question: "What is the output? (Sum of the first 5 natural numbers.)",
    options: ["15", "10", "21", "5"],
    answer: 0,
    explain: "The loop adds 1 + 2 + 3 + 4 + 5, which is 15."
  },
  {
    id: "dsa-3",
    lang: "DSA",
    code: "s = []\ns.append(1)\ns.append(2)\nprint(s.pop())",
    question: "A stack is last-in, first-out. What is printed?",
    options: ["2", "1", "[1, 2]", "None"],
    answer: 0,
    explain: "pop() removes and returns the last item pushed, which is 2 — that is the LIFO rule of a stack."
  },
  {
    id: "dsa-4",
    lang: "DSA",
    code: "s = \"abc\"\nprint(s[::-1])",
    question: "What is the output? (Reversing a string.)",
    options: ["cba", "abc", "bca", "acb"],
    answer: 0,
    explain: "The slice [::-1] steps backwards through the string, so \"abc\" becomes \"cba\"."
  }
];
