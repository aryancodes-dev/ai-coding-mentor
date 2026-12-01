/* AI Coding Mentor — Code Playground.
   JavaScript runs natively in the browser. Python runs in the browser
   through Skulpt (CDN). C and Java do NOT run in the browser: those tabs
   are an editor with sample programs and syntax highlighting only.
   Nothing here claims execution that does not happen. */
(function () {
  "use strict";

  var SAMPLES = {
    JavaScript: {
      hello: 'console.log("Hello, world!");',
      loop: "for (let i = 1; i <= 5; i++) {\n    console.log(i);\n}",
      func: "function greet(name) {\n    return \"Hello, \" + name + \"!\";\n}\n\nconsole.log(greet(\"Aryan\"));"
    },
    Python: {
      hello: 'print("Hello, world!")',
      loop: "for i in range(1, 6):\n    print(i)",
      func: "def greet(name):\n    return \"Hello, \" + name + \"!\"\n\nprint(greet(\"Aryan\"))"
    },
    C: {
      hello: "#include <stdio.h>\n\nint main() {\n    printf(\"Hello, world!\\n\");\n    return 0;\n}",
      loop: "#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}",
      func: "#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    printf(\"%d\\n\", add(3, 4));\n    return 0;\n}"
    },
    Java: {
      hello: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, world!\");\n    }\n}",
      loop: "public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            System.out.println(i);\n        }\n    }\n}",
      func: "public class Main {\n    static int add(int a, int b) {\n        return a + b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(add(3, 4));\n    }\n}"
    }
  };

  var SAMPLE_LABELS = [
    { value: "hello", label: "Hello world" },
    { value: "loop", label: "Loop example" },
    { value: "func", label: "Function example" }
  ];

  var NOTES = {
    JavaScript: "JavaScript runs in your browser.",
    Python: "Python runs in your browser via Skulpt (needs internet to load).",
    C: "C — view only, does not run here. Editor and samples only.",
    Java: "Java — view only, does not run here. Editor and samples only."
  };

  var editor = document.getElementById("code-editor");
  var outputPane = document.getElementById("output-pane");
  var runBtn = document.getElementById("run-btn");
  var clearBtn = document.getElementById("clear-btn");
  var sampleSelect = document.getElementById("sample-select");
  var runNote = document.getElementById("run-note");
  var highlightPreview = document.getElementById("highlight-preview");

  var lang = "JavaScript";
  var currentSample = "hello";

  var KEYWORDS = {
    C: ["int", "char", "float", "double", "void", "return", "for", "while", "if", "else", "include", "printf", "scanf", "struct", "const", "break", "continue"],
    Java: ["public", "private", "static", "class", "void", "int", "return", "for", "while", "if", "else", "new", "String", "System", "out", "println", "print", "boolean", "double"]
  };

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* Simple regex-based highlighting: strings, comments, numbers, keywords. */
  function highlight(code, language) {
    var keywords = KEYWORDS[language] || [];
    var tokens = [];
    var re = /("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_][A-Za-z0-9_]*)\b/g;
    var out = "";
    var last = 0;
    var m;
    while ((m = re.exec(code)) !== null) {
      out += escapeHtml(code.slice(last, m.index));
      if (m[1]) out += '<span style="color:#7ee787">' + escapeHtml(m[1]) + "</span>";
      else if (m[2]) out += '<span style="color:#8b949e">' + escapeHtml(m[2]) + "</span>";
      else if (m[3]) out += '<span style="color:#79c0ff">' + escapeHtml(m[3]) + "</span>";
      else if (m[4] && keywords.indexOf(m[4]) !== -1) out += '<strong style="color:#ff7b72">' + escapeHtml(m[4]) + "</strong>";
      else out += escapeHtml(m[4]);
      last = m.index + m[0].length;
    }
    out += escapeHtml(code.slice(last));
    return out;
  }

  function autoSizeEditor() {
    /* Grow/shrink the editor to fit the code instead of a fixed ~350px
       box that is mostly empty for short samples. */
    editor.style.height = "auto";
    editor.style.height = Math.max(120, editor.scrollHeight + 4) + "px";
  }

  function refreshPreview() {
    if (lang === "C" || lang === "Java") {
      highlightPreview.hidden = false;
      highlightPreview.innerHTML = highlight(editor.value, lang);
    } else {
      highlightPreview.hidden = true;
      highlightPreview.innerHTML = "";
    }
  }

  function loadSample() {
    editor.value = SAMPLES[lang][currentSample];
    autoSizeEditor();
    refreshPreview();
  }

  function buildSampleOptions() {
    sampleSelect.innerHTML = "";
    SAMPLE_LABELS.forEach(function (s) {
      var opt = document.createElement("option");
      opt.value = s.value;
      opt.textContent = s.label;
      sampleSelect.appendChild(opt);
    });
    sampleSelect.value = currentSample;
  }

  function setLang(next) {
    lang = next;
    document.querySelectorAll("#lang-tabs [data-lang]").forEach(function (t) {
      t.setAttribute("aria-selected", t.getAttribute("data-lang") === lang ? "true" : "false");
    });
    runNote.textContent = NOTES[lang];
    runBtn.disabled = (lang === "C" || lang === "Java");
    loadSample();
    outputPane.textContent = (lang === "C" || lang === "Java")
      ? lang + " does not run in the browser — edit the code above or copy it into a compiler to run it."
      : "Press Run to see the output here.";
  }

  function runJS(code) {
    var lines = [];
    var fakeConsole = {
      log: function () {
        lines.push(Array.prototype.map.call(arguments, function (v) {
          if (typeof v === "object" && v !== null) { try { return JSON.stringify(v); } catch (e) { return String(v); } }
          return String(v);
        }).join(" "));
      }
    };
    try {
      var fn = new Function("console", code);
      fn(fakeConsole);
      return lines.length ? lines.join("\n") : "(no output — the code ran without printing anything.)";
    } catch (e) {
      return "Error: " + e.message;
    }
  }

  function runPython(code) {
    if (typeof Sk === "undefined") {
      outputPane.textContent = "Python runner needs internet to load Skulpt — check your connection and retry.";
      return;
    }
    var lines = [];
    function builtinRead(x) {
      if (Sk.builtinFiles === undefined || Sk.builtinFiles.files[x] === undefined) {
        throw new Error("File not found: " + x);
      }
      return Sk.builtinFiles.files[x];
    }
    Sk.configure({ output: function (text) { lines.push(text); }, read: builtinRead });
    outputPane.textContent = "Running…";
    Sk.misceval.asyncToPromise(function () {
      return Sk.importMainWithBody("<stdin>", false, code, true);
    }).then(function () {
      outputPane.textContent = lines.length ? lines.join("") : "(no output — the code ran without printing anything.)";
    }, function (err) {
      outputPane.textContent = "Error: " + err.toString();
    });
  }

  function run() {
    var code = editor.value;
    if (lang === "JavaScript") {
      outputPane.textContent = runJS(code);
    } else if (lang === "Python") {
      runPython(code);
    } else {
      outputPane.textContent = lang + " does not run in the browser — editor and samples only. Copy the code into a compiler to run it.";
    }
  }

  document.querySelectorAll("#lang-tabs [data-lang]").forEach(function (tab) {
    tab.addEventListener("click", function () { setLang(tab.getAttribute("data-lang")); });
  });
  sampleSelect.addEventListener("change", function () {
    currentSample = sampleSelect.value;
    loadSample();
  });
  editor.addEventListener("input", function () { autoSizeEditor(); refreshPreview(); });
  runBtn.addEventListener("click", run);
  clearBtn.addEventListener("click", function () {
    editor.value = "";
    outputPane.textContent = "Press Run to see the output here.";
    autoSizeEditor();
    refreshPreview();
    editor.focus();
  });

  buildSampleOptions();
  setLang("JavaScript");
})();
