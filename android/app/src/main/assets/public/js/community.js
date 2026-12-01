/* js/community.js — community page.
   (a) Curated list of real, practical coding tips.
   (b) Leaderboard from the backend only: ACM.api.get('/api/leaderboard').
       If the backend is offline, an honest empty state is shown — no fake
       users, no seeded names, no invented scores.
   (c) The user's own local stats (level, streak, paths done). */
(function () {
  "use strict";

  var TIPS = [
    "Write code every day, even 20 minutes — consistency beats long occasional sessions.",
    "Read error messages fully before googling. The message usually tells you the file and line number.",
    "When you are stuck, explain the problem out loud as if teaching someone else. This is called rubber-duck debugging and it works.",
    "Build small projects, not just tutorials. A finished to-do app teaches more than ten half-watched videos.",
    "Learn one language properly before jumping to the next. Depth first, breadth later.",
    "Use version control from day one. Commit small, working changes with clear messages.",
    "Break every big problem into the smallest step you can test. If a step works, move on; if not, you know exactly where the bug is.",
    "Test your code with edge cases: empty input, zero, negative numbers and very long text.",
    "Read other people's code on GitHub. Notice how they name things and organise files.",
    "Keep a notebook of errors you fixed and how you fixed them. You will meet the same errors again.",
    "Don't copy code you don't understand. Type it yourself, run it, change one thing, and see what happens.",
    "Practice data structures and algorithms a little every week — they are the foundation of technical interviews.",
    "Write clean, readable code: clear variable names, small functions, and comments only where the why is not obvious.",
    "Learn to use the debugger instead of only adding print statements. Stepping through code shows you exactly what happens.",
    "Finish what you start. An unfinished project teaches less than a small finished one.",
    "Ask questions early, but arrive with what you already tried. A specific question gets a useful answer.",
    "Revisit old code after a month and rewrite it better. That is how you measure real progress.",
    "Take breaks. A 10-minute walk often solves a bug that an hour of staring did not."
  ];

  function renderTips() {
    var list = document.getElementById("tips-list");
    list.innerHTML = "";
    TIPS.forEach(function (tip, index) {
      var item = document.createElement("li");
      item.className = "card";
      item.innerHTML = "<strong>Tip " + (index + 1) + ":</strong> " + ACM.esc(tip);
      list.appendChild(item);
    });
    document.getElementById("tips-count").textContent = TIPS.length + " practical coding tips";
  }

  function renderLocalStats() {
    var progress = ACM.progress.get();
    var pathsDone = 0;
    if (progress.paths) {
      Object.keys(progress.paths).forEach(function (pid) {
        var entry = progress.paths[pid];
        if (entry && entry.lessons && entry.lessons.length > 0) pathsDone += 1;
      });
    }
    var projectsDone = 0;
    if (progress.projects) {
      Object.keys(progress.projects).forEach(function (pid) {
        if (progress.projects[pid] && progress.projects[pid].done) projectsDone += 1;
      });
    }
    document.getElementById("local-level").textContent = progress.level || "Beginner";
    document.getElementById("local-streak").textContent = String(ACM.progress.getStreak());
    document.getElementById("local-paths").textContent = String(pathsDone);
    document.getElementById("local-projects").textContent = String(projectsDone);
    document.getElementById("local-mocks").textContent = String((progress.mocks || []).length);
  }

  function renderLeaderboard() {
    var box = document.getElementById("leaderboard");
    box.innerHTML = "";
    var loading = document.createElement("p");
    loading.textContent = "Loading leaderboard…";
    box.appendChild(loading);

    ACM.api.get("/api/leaderboard").then(function (res) {
      box.innerHTML = "";
      if (!res || res.offline === true || res.ok === false) {
        var empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "The leaderboard needs the platform backend — it will appear once the backend is reachable.";
        box.appendChild(empty);
        return;
      }
      var learners = null;
      if (Array.isArray(res)) learners = res;
      else if (Array.isArray(res.learners)) learners = res.learners;
      else if (res.data && Array.isArray(res.data.learners)) learners = res.data.learners;
      else if (res.data && Array.isArray(res.data)) learners = res.data;
      if (!learners || learners.length === 0) {
        var none = document.createElement("p");
        none.className = "empty-state";
        none.textContent = "The leaderboard is empty — no learners have appeared on it yet.";
        box.appendChild(none);
        return;
      }
      var table = document.createElement("table");
      var thead = document.createElement("thead");
      thead.innerHTML = "<tr><th>Rank</th><th>Learner</th><th>Points</th></tr>";
      table.appendChild(thead);
      var tbody = document.createElement("tbody");
      learners.forEach(function (learner, index) {
        var row = document.createElement("tr");
        var name = learner.name || learner.username || "Learner";
        var points = (learner.points !== undefined && learner.points !== null) ? learner.points : "—";
        row.innerHTML =
          "<td>" + (index + 1) + "</td>" +
          "<td>" + ACM.esc(String(name)) + "</td>" +
          "<td>" + ACM.esc(String(points)) + "</td>";
        tbody.appendChild(row);
      });
      table.appendChild(tbody);
      box.appendChild(table);
    }).catch(function () {
      box.innerHTML = "";
      var empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "The leaderboard needs the platform backend — it will appear once the backend is reachable.";
      box.appendChild(empty);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    ACM.nav.render();
    renderTips();
    renderLocalStats();
    renderLeaderboard();
  });
})();
