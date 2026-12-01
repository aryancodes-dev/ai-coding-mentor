/* AI Coding Mentor — Offline Mentor Knowledge Base
   Curated teaching content only. No credentials, keys or personal data.
   Global: ACM_DATA_MENTOR_KB — an array of { keywords, title, en, hi }.
   "en" is the English explanation, "hi" is the same explanation in Hinglish
   (Hindi written in Roman letters, as Aryan's learners use it).
   Each entry has 3-6 short steps and a small code example where relevant.
   The mentor only answers from these entries when no live AI key is set;
   it never invents an answer for a question with no matching entry. */
const ACM_DATA_MENTOR_KB = [
  {
    keywords: ["how to start learning", "how do i start learning", "how do i start", "how to start", "start learning", "how to learn", "how to learn programming", "how to learn python", "learn to code", "learn programming", "start coding", "start programming", "begin learning", "beginner", "new to programming", "where to start", "where do i start", "first steps"],
    title: "How to start learning",
    en: `1. Start with Python — it is the easiest first language, and the Python path in this app teaches it step by step.
2. First take the Level Test on this site, so you know whether to start at Easy, Intermediate or Hard.
3. Learn one small idea at a time, in this order: variables, input and output, if-else, loops, then functions.
4. After each idea, type the example yourself in the Playground and run it — only reading it is not enough.
5. Practise every day in the Predict-the-Output trainer. Even 15 minutes a day is enough.
6. When you get stuck, ask the AI Mentor here, or search the exact error message.
Example:
print("Hello, world!")`,
    hi: `1. Python se shuru karo — ye pehli language ke liye sabse aasan hai, aur is app ka Python path isko step by step sikhata hai.
2. Pehle is site par Level Test do, taaki pata chale Easy, Intermediate ya Hard — kahan se shuru karna hai.
3. Ek baar mein ek chhota idea seekho, is order mein: variables, input aur output, if-else, loops, phir functions.
4. Har idea ke baad example ko Playground mein khud type karke run karo — sirf padhna kaafi nahi hai.
5. Har din Predict-the-Output trainer mein practise karo. Roz 15 minute bhi kaafi hai.
6. Kahin atak jao to yahin AI Mentor se poochho, ya exact error message search karo.
Example:
print("Hello, world!")`
  },
  {
    keywords: ["variable", "variables", "declare variable", "what is a variable", "var", "let", "assign value"],
    title: "Variables",
    en: `1. A variable is a named box in memory that stores one value.
2. Give it a clear name, then assign a value with =.
3. The value can change later in the program.
4. The name should say what the value means, for example marks, not m.
Example:
age = 18
name = "Aryan"
print(age)`,
    hi: `1. Variable memory mein ek naam wala box hota hai, jisme ek value store hoti hai.
2. Pehle usko clear naam do, phir = se value assign karo.
3. Program mein baad mein uski value badli ja sakti hai.
4. Naam aisa rakho jisse pata chale value kya hai, jaise marks, sirf m nahi.
Example:
age = 18
name = "Aryan"
print(age)`
  },
  {
    keywords: ["data type", "data types", "int", "float", "string", "boolean", "bool", "char", "type of data", "types of variables"],
    title: "Data types",
    en: `1. A data type tells the computer what kind of value it is.
2. int is a whole number, for example 18. float is a decimal number, for example 9.5.
3. str (string) is text in quotes, for example "Aryan". bool is True or False.
4. In C, int, float, char and double are common types, and the type is declared first.
5. Using the wrong type causes errors, for example adding text to a number.
Example:
age = 18
price = 99.5
name = "Aryan"
passed = True`,
    hi: `1. Data type computer ko batata hai ki value kis type ki hai.
2. int poora number hota hai, jaise 18. float decimal number hota hai, jaise 9.5.
3. str (string) quotes mein likha text hota hai, jaise "Aryan". bool True ya False hota hai.
4. C mein int, float, char aur double common types hain, aur type pehle declare karna padta hai.
5. Galat type use karne se error aata hai, jaise text mein number add karna.
Example:
age = 18
price = 99.5
name = "Aryan"
passed = True`
  },
  {
    keywords: ["if else", "if-else", "if statement", "else if", "elif", "condition", "conditional", "if condition"],
    title: "If-else",
    en: `1. if-else lets the program choose one path based on a condition.
2. If the condition is True, the if block runs. Otherwise the else block runs.
3. Use elif (Python) or else if (C / Java / JavaScript) to check more conditions.
4. The condition must give True or False, for example marks >= 40.
Example:
marks = 75
if marks >= 40:
    print("Pass")
else:
    print("Fail")`,
    hi: `1. if-else se program condition ke hisaab se ek raasta chunta hai.
2. Condition True ho to if wala block chalta hai. Nahi to else wala block chalta hai.
3. Zyada conditions check karne ke liye elif (Python) ya else if (C / Java / JavaScript) use karo.
4. Condition ka answer True ya False hona chahiye, jaise marks >= 40.
Example:
marks = 75
if marks >= 40:
    print("Pass")
else:
    print("Fail")`
  },
  {
    keywords: ["for loop", "for-loop", "for", "loop", "loops", "iterate", "iteration", "repeat"],
    title: "For loop",
    en: `1. A for loop repeats a block of code a known number of times.
2. In Python it goes through each item of a list or a range, one by one.
3. In C and Java it has three parts: start, condition, and step.
4. Use it when you know how many times to repeat, for example 1 to 10.
Example:
for i in range(1, 6):
    print(i)`,
    hi: `1. For loop code ke ek block ko fixed baar repeat karta hai.
2. Python mein ye list ya range ke har item par ek-ek karke chalta hai.
3. C aur Java mein iske teen parts hote hain: start, condition aur step.
4. Jab pata ho kitni baar repeat karna hai, jaise 1 se 10 tak, tab isko use karo.
Example:
for i in range(1, 6):
    print(i)`
  },
  {
    keywords: ["while loop", "while-loop", "while", "do while", "do-while"],
    title: "While loop",
    en: `1. A while loop repeats while its condition stays True.
2. Check the condition before every round of the loop.
3. Something inside the loop must change the condition, or it will run forever.
4. Use it when you do not know in advance how many rounds are needed.
Example:
count = 1
while count <= 3:
    print(count)
    count = count + 1`,
    hi: `1. While loop tab tak repeat hota hai jab tak uski condition True rehti hai.
2. Loop ke har round se pehle condition check hoti hai.
3. Loop ke andar kuch aisa hona chahiye jo condition ko badle, warna loop kabhi rukega nahi.
4. Jab pehle se pata na ho kitne round chahiye, tab isko use karo.
Example:
count = 1
while count <= 3:
    print(count)
    count = count + 1`
  },
  {
    keywords: ["function", "functions", "define function", "def", "what is a function", "method", "call function"],
    title: "Functions",
    en: `1. A function is a named block of code that does one job.
2. Define it once with def (Python) or a return type (C / Java), then call it by name.
3. It can take inputs called parameters and give back a result with return.
4. Functions remove repeated code and make a program easy to read and fix.
Example:
def greet(name):
    return "Hello, " + name
print(greet("Aryan"))`,
    hi: `1. Function code ka ek naam wala block hota hai jo ek kaam karta hai.
2. Isko ek baar def (Python) ya return type (C / Java) se define karo, phir naam se call karo.
3. Ye inputs le sakta hai, jinhe parameters kehte hain, aur return se result de sakta hai.
4. Function se repeated code khatam hota hai aur program padhna aur fix karna aasan hota hai.
Example:
def greet(name):
    return "Hello, " + name
print(greet("Aryan"))`
  },
  {
    keywords: ["array", "arrays", "list", "lists", "list vs tuple", "difference between list and tuple", "tuple"],
    title: "Arrays and lists",
    en: `1. An array or list stores many values in one variable, in order.
2. Each value has an index number starting from 0. The first item is at index 0.
3. A Python list can change (add, remove, change items). A tuple cannot change.
4. In C, an array has a fixed size and one data type for all items.
Example:
marks = [80, 90, 75]
print(marks[0])
print(marks[1])`,
    hi: `1. Array ya list ek variable mein order mein bahut si values store karta hai.
2. Har value ka ek index number hota hai jo 0 se shuru hota hai. Pehla item index 0 par hota hai.
3. Python list badli ja sakti hai (add, remove, change). Tuple badla nahi ja sakta.
4. C mein array ka size fixed hota hai aur saare items ka ek hi data type hota hai.
Example:
marks = [80, 90, 75]
print(marks[0])
print(marks[1])`
  },
  {
    keywords: ["string", "strings", "text", "str", "string methods", "concatenate string"],
    title: "Strings",
    en: `1. A string is text written inside quotes, for example "Aryan".
2. You can join two strings with +, and repeat a string with * in Python.
3. len() gives the number of characters. Indexing gives one character, for example name[0].
4. Strings are usually immutable: changing one makes a new string instead of changing the old one.
Example:
name = "Aryan"
print(len(name))
print(name[0])
print("Hi " + name)`,
    hi: `1. String quotes ke andar likha text hota hai, jaise "Aryan".
2. Do strings ko + se jod sakte ho, aur Python mein * se repeat kar sakte ho.
3. len() se characters ki count milti hai. Indexing se ek character milta hai, jaise name[0].
4. String aam taur par immutable hoti hai: badalne par purani ke bajay nayi string banti hai.
Example:
name = "Aryan"
print(len(name))
print(name[0])
print("Hi " + name)`
  },
  {
    keywords: ["dictionary", "dictionaries", "dict", "object", "objects", "key value", "key-value", "hash map", "map"],
    title: "Dictionaries and objects",
    en: `1. A dictionary (Python) or object (JavaScript) stores pairs of key and value.
2. Look up a value by its key, for example student["name"].
3. Keys must be unique. Adding a key that already exists replaces its value.
4. Use it when each piece of data has a name, like name, age and course.
Example:
student = {"name": "Aryan", "age": 18, "course": "BCA"}
print(student["name"])`,
    hi: `1. Dictionary (Python) ya object (JavaScript) key aur value ke pairs store karta hai.
2. Value ko uski key se nikalo, jaise student["name"].
3. Keys unique honi chahiye. Jo key pehle se hai usko add karne par uski value replace ho jati hai.
4. Jab har data ka ek naam ho, jaise name, age aur course, tab isko use karo.
Example:
student = {"name": "Aryan", "age": 18, "course": "BCA"}
print(student["name"])`
  },
  {
    keywords: ["pointer", "pointers", "pointer in c", "address", "dereference", "asterisk", "& operator", "malloc"],
    title: "Pointers (C)",
    en: `1. A pointer is a variable that stores the memory address of another variable.
2. Declare it with *, for example int *p. Get an address with &, for example p = &x.
3. *p reads or changes the value stored at that address. This is called dereferencing.
4. Pointers are used for arrays, strings, functions and dynamic memory (malloc).
Example:
int x = 10;
int *p = &x;
printf("%d", *p);`,
    hi: `1. Pointer ek aisa variable hota hai jo doosre variable ka memory address store karta hai.
2. Isko * se declare karo, jaise int *p. Address & se lo, jaise p = &x.
3. *p us address par rakhi value ko padhta ya badalta hai. Ise dereferencing kehte hain.
4. Pointer arrays, strings, functions aur dynamic memory (malloc) mein use hote hain.
Example:
int x = 10;
int *p = &x;
printf("%d", *p);`
  },
  {
    keywords: ["recursion", "recursive", "recursive function", "recursion example", "base case", "factorial recursion"],
    title: "Recursion",
    en: `1. Recursion is when a function calls itself to solve a smaller part of the same problem.
2. Every recursive function needs a base case that stops the calls, or it will run forever.
3. Each call waits until the smaller call returns, then finishes its own work.
4. Use it for problems that repeat in smaller form, like factorial or tree traversal.
Example:
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)
print(factorial(5))`,
    hi: `1. Recursion mein function khud ko call karta hai, taaki same problem ka chhota part solve ho.
2. Har recursive function mein ek base case hona chahiye jo calls ko roke, warna ye kabhi rukega nahi.
3. Har call tab tak wait karti hai jab tak chhoti call return na kare, phir apna kaam poora karti hai.
4. Aise problems mein isko use karo jo chhote form mein repeat hote hain, jaise factorial ya tree traversal.
Example:
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)
print(factorial(5))`
  },
  {
    keywords: ["class", "classes", "object oriented", "oop", "class and object", "what is a class", "constructor"],
    title: "Classes and objects",
    en: `1. A class is a blueprint. An object is one real thing made from that blueprint.
2. The class holds data (attributes) and actions (methods) that belong together.
3. A constructor (Python __init__, Java / C++ class name) sets up a new object.
4. Many objects can be made from one class, each with its own values.
Example:
class Student:
    def __init__(self, name):
        self.name = name
s1 = Student("Aryan")
print(s1.name)`,
    hi: `1. Class ek blueprint hoti hai. Object us blueprint se bana ek real cheez hota hai.
2. Class mein data (attributes) aur actions (methods) ek saath rehte hain.
3. Constructor (Python __init__, Java / C++ mein class ka naam) naye object ko setup karta hai.
4. Ek class se bahut se objects ban sakte hain, har ek ki apni values hoti hain.
Example:
class Student:
    def __init__(self, name):
        self.name = name
s1 = Student("Aryan")
print(s1.name)`
  },
  {
    keywords: ["inheritance", "inherit", "parent class", "child class", "superclass", "subclass", "extends"],
    title: "Inheritance",
    en: `1. Inheritance lets a child class reuse the code of a parent class.
2. The child gets all the parent's attributes and methods, and can add its own.
3. It can also override a parent method, which means writing its own version.
4. Use it for an "is a" relationship, for example a Dog is an Animal.
Example:
class Animal:
    def sound(self):
        return "sound"
class Dog(Animal):
    def sound(self):
        return "bark"`,
    hi: `1. Inheritance se child class parent class ka code reuse kar sakti hai.
2. Child ko parent ke saare attributes aur methods milte hain, aur wo apne bhi add kar sakta hai.
3. Child parent ke method ko override bhi kar sakta hai, matlab uska apna version likh sakta hai.
4. Isko "is a" relationship ke liye use karo, jaise Dog ek Animal hai.
Example:
class Animal:
    def sound(self):
        return "sound"
class Dog(Animal):
    def sound(self):
        return "bark"`
  },
  {
    keywords: ["sorting", "sort", "bubble sort", "selection sort", "insertion sort", "sort array", "sort list"],
    title: "Sorting",
    en: `1. Sorting arranges values in order, usually smallest to largest.
2. Bubble sort compares neighbours and swaps them if they are in the wrong order.
3. Selection sort picks the smallest remaining value and puts it in place.
4. Built-in sort (Python sorted(), Java Arrays.sort) is faster, so use it in real code.
Example:
marks = [75, 90, 60]
marks.sort()
print(marks)`,
    hi: `1. Sorting values ko order mein lagata hai, aam taur par chhote se bade.
2. Bubble sort neighbours ko compare karta hai aur galat order ho to swap karta hai.
3. Selection sort bachi hui values mein se sabse chhoti ko chun kar sahi jagah rakhta hai.
4. Built-in sort (Python sorted(), Java Arrays.sort) zyada fast hota hai, isliye real code mein wahi use karo.
Example:
marks = [75, 90, 60]
marks.sort()
print(marks)`
  },
  {
    keywords: ["searching", "search", "linear search", "binary search", "find element", "find in array", "find in list"],
    title: "Searching",
    en: `1. Searching finds where a value is, or tells you it is not there.
2. Linear search checks items one by one. It works on any list but is slow for big lists.
3. Binary search needs a sorted list. It cuts the list in half at each step, so it is much faster.
4. Binary search only works if the list is sorted first.
Example:
marks = [10, 20, 30, 40]
print(30 in marks)`,
    hi: `1. Searching se pata chalta hai ki value kahan hai, ya hai hi nahi.
2. Linear search items ko ek-ek karke check karta hai. Ye kisi bhi list par chalta hai, par badi list mein slow hota hai.
3. Binary search ke liye sorted list chahiye. Ye har step mein list ko aadha karta hai, isliye bahut fast hota hai.
4. Binary search sirf tab kaam karta hai jab list pehle se sorted ho.
Example:
marks = [10, 20, 30, 40]
print(30 in marks)`
  },
  {
    keywords: ["time complexity", "big o", "big-o", "complexity", "o(n)", "o(1)", "o(log n)", "algorithm complexity", "how fast"],
    title: "Time complexity",
    en: `1. Time complexity says how the running time grows when the input grows.
2. O(1) means constant time: one step, whatever the size. O(n) means time grows with n.
3. O(n squared) grows fast, so it is slow for large inputs. O(log n), like binary search, grows very slowly.
4. Compare algorithms by their Big-O, not by one small test run.
Example:
Reading one item from a list by index is O(1).
Checking every item once is O(n).`,
    hi: `1. Time complexity batati hai ki input badhne par running time kaise badhta hai.
2. O(1) matlab constant time: size kuch bhi ho, ek step. O(n) matlab time n ke saath badhta hai.
3. O(n squared) bahut fast badhta hai, isliye bade input mein slow hota hai. O(log n), jaise binary search, bahut dheere badhta hai.
4. Algorithms ko ek chhote test se nahi, unke Big-O se compare karo.
Example:
List se index se ek item padhna O(1) hai.
Har item ko ek baar check karna O(n) hai.`
  },
  {
    keywords: ["stack", "stack data structure", "push", "pop", "lifo", "what is a stack"],
    title: "Stack",
    en: `1. A stack is a list where you add and remove from the same end, the top.
2. It follows LIFO: Last In, First Out. The last item added is the first one removed.
3. push adds an item on top. pop removes the top item.
4. Stacks are used for undo, browser back, and function calls.
Example:
stack = []
stack.append(10)
stack.append(20)
print(stack.pop())`,
    hi: `1. Stack ek aisi list hoti hai jisme add aur remove ek hi end, matlab top, se hota hai.
2. Ye LIFO follow karta hai: Last In, First Out. Jo item sabse baad mein add hua, wo pehle niklega.
3. push item ko top par add karta hai. pop top wale item ko hata deta hai.
4. Stack undo, browser back aur function calls mein use hota hai.
Example:
stack = []
stack.append(10)
stack.append(20)
print(stack.pop())`
  },
  {
    keywords: ["queue", "queue data structure", "fifo", "enqueue", "dequeue", "what is a queue"],
    title: "Queue",
    en: `1. A queue is a list where you add at the back and remove from the front.
2. It follows FIFO: First In, First Out. The first item added is the first one removed.
3. enqueue adds an item at the back. dequeue removes the item at the front.
4. Queues are used for print jobs, waiting lines, and tasks handled in order.
Example:
from collections import deque
q = deque([10, 20])
q.append(30)
print(q.popleft())`,
    hi: `1. Queue ek aisi list hoti hai jisme peeche add karte hain aur aage se remove karte hain.
2. Ye FIFO follow karti hai: First In, First Out. Jo item pehle add hua, wo pehle niklega.
3. enqueue item ko peeche add karta hai. dequeue aage wale item ko hata deta hai.
4. Queue print jobs, waiting lines aur order mein handle hone wale tasks mein use hoti hai.
Example:
from collections import deque
q = deque([10, 20])
q.append(30)
print(q.popleft())`
  },
  {
    keywords: ["linked list", "linkedlist", "node", "nodes", "singly linked list", "linked list vs array"],
    title: "Linked list",
    en: `1. A linked list is a chain of nodes. Each node holds a value and the address of the next node.
2. Unlike an array, its items do not sit together in memory, so it can grow easily.
3. Adding or removing in the middle is easy once you reach that node, but reaching it takes time.
4. The first node is called the head. The last node points to nothing (NULL / None).
Example:
A node holds data 10 and next, which points to the node with data 20.`,
    hi: `1. Linked list nodes ki chain hoti hai. Har node mein ek value aur agle node ka address hota hai.
2. Array se alag, iske items memory mein ek saath nahi hote, isliye ye aasani se badh sakti hai.
3. Beech mein add ya remove karna aasan hota hai jab us node tak pahunch jao, par wahan tak pahunchne mein time lagta hai.
4. Pehle node ko head kehte hain. Aakhri node kisi taraf point nahi karta (NULL / None).
Example:
Ek node mein data 10 aur next hota hai, jo data 20 wale node ki taraf point karta hai.`
  },
  {
    keywords: ["debug", "debugging", "error", "errors", "bug", "fix error", "syntax error", "runtime error", "logic error", "traceback", "exception"],
    title: "Debugging errors",
    en: `1. Read the error message first. It usually gives the line number and the error type.
2. Syntax error: the code is written wrong, for example a missing colon or bracket. Fix the spelling and punctuation.
3. Runtime error: the code runs, then crashes, for example dividing by zero or using a missing key. Check the values at that line.
4. Logic error: the code runs but gives the wrong answer. Test with small inputs and print values to find it.
5. Fix one error at a time, then run the code again.
Example:
print("hi")  -- missing closing bracket is a syntax error.`,
    hi: `1. Pehle error message padho. Usme aam taur par line number aur error ka type hota hai.
2. Syntax error: code galat likha hai, jaise colon ya bracket missing hai. Spelling aur punctuation fix karo.
3. Runtime error: code chalta hai, phir crash hota hai, jaise zero se divide karna ya missing key use karna. Us line ki values check karo.
4. Logic error: code chalta hai par galat answer deta hai. Chhote inputs se test karo aur values print karke dhoondho.
5. Ek baar mein ek error fix karo, phir code dobara run karo.
Example:
print("hi")  -- closing bracket missing ho to ye syntax error hai.`
  },
  {
    keywords: ["input", "output", "input output", "print", "scanf", "printf", "read input", "user input", "take input"],
    title: "Input and output",
    en: `1. Input is data the user gives to the program. Output is what the program shows back.
2. In Python use input() to read text and print() to show it. input() always gives a string.
3. To do maths on input, convert it first, for example int(input()).
4. In C use scanf() to read and printf() to show output.
Example:
name = input("Your name: ")
print("Hello, " + name)`,
    hi: `1. Input wo data hai jo user program ko deta hai. Output wo hai jo program wapas dikhata hai.
2. Python mein input() se text padho aur print() se dikhao. input() hamesha string deta hai.
3. Input par maths karne ke liye pehle usko convert karo, jaise int(input()).
4. C mein scanf() se padho aur printf() se output dikhao.
Example:
name = input("Your name: ")
print("Hello, " + name)`
  },
  {
    keywords: ["operator", "operators", "arithmetic", "comparison", "logical operator", "modulo", "modulus", "%", "and or not", "assignment operator"],
    title: "Operators",
    en: `1. An operator does one job on values: arithmetic (+ - * /), comparison (== != > <), or logic (and or not).
2. = assigns a value. == checks if two values are equal. Do not mix them up.
3. % (modulo) gives the remainder, for example 7 % 3 is 1. // gives whole division in Python.
4. and needs both sides True. or needs one side True. not flips True to False.
Example:
print(7 % 3)
print(5 > 3 and 2 < 4)`,
    hi: `1. Operator values par ek kaam karta hai: arithmetic (+ - * /), comparison (== != > <), ya logic (and or not).
2. = value assign karta hai. == check karta hai ki do values barabar hain ya nahi. Inko mix mat karo.
3. % (modulo) remainder deta hai, jaise 7 % 3 ka answer 1 hai. // Python mein poori division deta hai.
4. and mein dono taraf True chahiye. or mein ek taraf True kaafi hai. not True ko False bana deta hai.
Example:
print(7 % 3)
print(5 > 3 and 2 < 4)`
  },
  {
    keywords: ["scope", "local variable", "global variable", "local scope", "global scope", "variable scope"],
    title: "Scope",
    en: `1. Scope is the part of the program where a variable can be used.
2. A local variable is made inside a function and can only be used inside that function.
3. A global variable is made outside all functions and can be read anywhere in the file.
4. If a local and a global have the same name, the local one wins inside its function.
Example:
x = 10
def show():
    x = 5
    print(x)
show()
print(x)`,
    hi: `1. Scope program ka wo part hai jahan ek variable use ho sakta hai.
2. Local variable function ke andar banta hai aur sirf usi function ke andar use ho sakta hai.
3. Global variable saare functions ke bahar banta hai aur file mein kahin bhi padha ja sakta hai.
4. Agar local aur global ka naam same ho, to function ke andar local wala jeet ta hai.
Example:
x = 10
def show():
    x = 5
    print(x)
show()
print(x)`
  },
  {
    keywords: ["return vs print", "return", "print vs return", "difference return print", "return value", "what does return do"],
    title: "Return vs print",
    en: `1. print() shows a value on the screen. It does not give the value back to the program.
2. return gives a value back to the caller, so the program can store it or use it in maths.
3. A function that only prints cannot be used in a calculation. A function that returns can.
4. After return runs, the function stops at once.
Example:
def add(a, b):
    return a + b
total = add(2, 3)
print(total)`,
    hi: `1. print() value ko screen par dikhata hai. Ye value ko program ko wapas nahi deta.
2. return value ko caller ko wapas deta hai, taaki program usko store kar sake ya maths mein use kar sake.
3. Jo function sirf print karta hai, usko calculation mein use nahi kar sakte. Jo return karta hai, usko kar sakte ho.
4. return chalte hi function turant ruk jata hai.
Example:
def add(a, b):
    return a + b
total = add(2, 3)
print(total)`
  },
  {
    keywords: ["break vs continue", "break", "continue", "break and continue", "difference break continue", "stop loop", "skip loop"],
    title: "Break vs continue",
    en: `1. break stops the whole loop at once and jumps to the code after the loop.
2. continue skips only the current round and starts the next round of the loop.
3. Use break when you have found what you wanted, for example the number you were searching for.
4. Use continue when one item should be skipped but the loop must keep going.
Example:
for i in range(1, 6):
    if i == 3:
        continue
    print(i)`,
    hi: `1. break poora loop ek hi baar mein rok deta hai aur loop ke baad wale code par chala jata hai.
2. continue sirf current round ko skip karta hai aur loop ka agla round shuru karta hai.
3. break tab use karo jab jo chahiye tha wo mil gaya ho, jaise wo number jo dhoondh rahe the.
4. continue tab use karo jab ek item skip karna ho par loop chalta rehna chahiye.
Example:
for i in range(1, 6):
    if i == 3:
        continue
    print(i)`
  },
  {
    keywords: ["comment", "comments", "comment in code", "comment out", "# comment", "// comment"],
    title: "Comments",
    en: `1. A comment is a note in the code that the computer ignores.
2. In Python use # for one line. In C, Java and JavaScript use // for one line and /* */ for many lines.
3. Write comments to explain why the code does something, not to repeat what it does.
4. Keep comments short and update them when the code changes.
Example:
# add 10 marks as a bonus
marks = marks + 10`,
    hi: `1. Comment code mein ek note hota hai jise computer ignore karta hai.
2. Python mein ek line ke liye # use karo. C, Java aur JavaScript mein ek line ke liye // aur kai lines ke liye /* */ use karo.
3. Comment mein ye likho ki code aisa kyun kar raha hai, ye nahi ki code kya kar raha hai.
4. Comments chhote rakho aur code badle to unko bhi update karo.
Example:
# add 10 marks as a bonus
marks = marks + 10`
  },
  {
    keywords: ["type conversion", "convert type", "int to string", "str to int", "casting", "type casting", "parse int"],
    title: "Type conversion",
    en: `1. Type conversion changes a value from one type to another.
2. In Python use int(), float() and str(), for example int("42") gives 42.
3. input() gives a string, so convert it to int or float before doing maths.
4. Converting text that is not a number, for example int("abc"), gives an error.
Example:
age_text = input("Age: ")
age = int(age_text)
print(age + 1)`,
    hi: `1. Type conversion ek value ko ek type se doosre type mein badalta hai.
2. Python mein int(), float() aur str() use karo, jaise int("42") se 42 milta hai.
3. input() string deta hai, isliye maths karne se pehle usko int ya float mein convert karo.
4. Aise text ko convert karne par error aata hai jo number nahi hai, jaise int("abc").
Example:
age_text = input("Age: ")
age = int(age_text)
print(age + 1)`
  },
  {
    keywords: ["nested loop", "nested loops", "loop inside loop", "nested for loop", "pattern printing", "two loops"],
    title: "Nested loops",
    en: `1. A nested loop is a loop inside another loop.
2. The outer loop runs once, then the inner loop runs fully, then the outer loop moves on.
3. Use nested loops for tables, grids and patterns, for example a multiplication table.
4. Keep the inner work small, because the total rounds multiply: 10 outer times 10 inner is 100 rounds.
Example:
for row in range(1, 4):
    for col in range(1, 4):
        print(row, col)`,
    hi: `1. Nested loop ek loop ke andar doosra loop hota hai.
2. Outer loop ek baar chalta hai, phir inner loop poora chalta hai, phir outer loop aage badhta hai.
3. Nested loops tables, grids aur patterns ke liye use karo, jaise multiplication table.
4. Inner kaam chhota rakho, kyunki total rounds multiply hote hain: 10 outer baar 10 inner matlab 100 rounds.
Example:
for row in range(1, 4):
    for col in range(1, 4):
        print(row, col)`
  }
];

// Node export (guarded so the browser <script> load is unaffected):
// the backend also requires this file directly, so both copies of the
// knowledge base stay in sync. Keep the 29 entries identical in
// backend/src/data/mentor-kb.js, which is the backend's fallback copy.
if (typeof module !== 'undefined' && module.exports) { module.exports = ACM_DATA_MENTOR_KB; }
