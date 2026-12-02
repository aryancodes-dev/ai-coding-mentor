/* js/dashboard.js — dashboard page.
   Greeting, streak, level, per-path progress bars, mock test history,
   projects completed and certificates earned, with honest empty states
   when there is no data yet. Path titles and lesson totals come from
   ACM_DATA_PATHS when it is loaded; otherwise paths recorded in progress
   are shown by id with the lesson count completed so far. */
(function () {
  "use strict";

  var FALLBACK_TITLES = {
    python: "Python",
    c: "C Programming",
    java: "Java",
    javascript: "JavaScript",
    dsa: "Data Structures & Algorithms",
    projects: "Projects"
  };

  function getLearnerName() {
    var saved = ACM.store.get("profile_name");
    if (saved) return saved;
    if (ACM.auth && ACM.auth.currentUser) {
      var user = ACM.auth.currentUser();
      if (user && user.name) return user.name;
    }
    return "Guest";
  }

  // paths-data.js declares ACM_DATA_PATHS with const, so it lives in the
  // global lexical scope, not as a property of window. typeof-guard it.
  function getPathsData() {
    try {
      return (typeof ACM_DATA_PATHS !== "undefined") ? ACM_DATA_PATHS : [];
    } catch (e) {
      return [];
    }
  }

  function pathList(progress) {
    var list = [];
    var pathsData = getPathsData();
    pathsData.forEach(function (path) {
      list.push({
        id: path.id,
        title: path.title || path.id,
        total: (path.lessons || []).length
      });
    });
    if (list.length === 0) {
      var ids = Object.keys(FALLBACK_TITLES);
      if (progress.paths) {
        Object.keys(progress.paths).forEach(function (pid) {
          if (ids.indexOf(pid) === -1) ids.push(pid);
        });
      }
      ids.forEach(function (pid) {
        list.push({ id: pid, title: FALLBACK_TITLES[pid] || pid, total: null });
      });
    }
    return list;
  }

  function renderGreeting(progress) {
    document.getElementById("greeting").textContent = "Welcome back, " + getLearnerName() + ".";
    document.getElementById("stat-streak").textContent = String(ACM.progress.getStreak());
    document.getElementById("stat-level").textContent = progress.level || "Beginner";
    /* v2.4.2: say plainly whether this progress is synced or only on
       this device, so the two are never confused. */
    var syncEl = document.getElementById("sync-status");
    if (syncEl) {
      var user = (ACM.auth && ACM.auth.currentUser) ? ACM.auth.currentUser() : null;
      if (user && !user.guest) {
        syncEl.textContent = "Synced: you are signed in as " + (user.name || user.email || "learner") + " — your progress is saved to your account and follows you to any device.";
      } else {
        syncEl.textContent = "Not synced: you are using a guest account on this device only. Sign in to keep your progress on every device.";
      }
    }

    var projectsDone = 0;
    if (progress.projects) {
      Object.keys(progress.projects).forEach(function (pid) {
        if (progress.projects[pid] && progress.projects[pid].done) projectsDone += 1;
      });
    }
    document.getElementById("stat-projects").textContent = String(projectsDone);
    document.getElementById("stat-certs").textContent = String((progress.certs || []).length);
  }

  function renderPaths(progress) {
    var wrap = document.getElementById("path-progress");
    wrap.innerHTML = "";
    var paths = pathList(progress);
    var anyProgress = false;

    paths.forEach(function (path) {
      var entry = (progress.paths && progress.paths[path.id]) || {};
      var done = (entry.lessons || []).length;
      if (done > 0) anyProgress = true;

      var card = document.createElement("article");
      card.className = "card";
      var pct = path.total ? Math.round((done / path.total) * 100) : null;
      var label = path.total
        ? done + " of " + path.total + " lessons done (" + pct + "%)"
        : done + " lesson" + (done === 1 ? "" : "s") + " done";
      card.innerHTML =
        "<h3>" + ACM.esc(path.title) + "</h3>" +
        "<p>" + ACM.esc(label) + "</p>";
      if (pct !== null) {
        var bar = document.createElement("div");
        bar.className = "progress-bar";
        var fill = document.createElement("div");
        fill.style.width = pct + "%";
        fill.setAttribute("role", "progressbar");
        fill.setAttribute("aria-valuenow", String(pct));
        fill.setAttribute("aria-valuemin", "0");
        fill.setAttribute("aria-valuemax", "100");
        fill.setAttribute("aria-label", path.title + " progress");
        bar.appendChild(fill);
        card.appendChild(bar);
      }
      wrap.appendChild(card);
    });

    var empty = document.getElementById("paths-empty");
    empty.hidden = anyProgress;
    if (!anyProgress) {
      empty.textContent = "No lessons completed yet. Start your first lesson on the Paths page.";
    }
  }

  function renderMocks(progress) {
    var wrap = document.getElementById("mock-history");
    wrap.innerHTML = "";
    var mocks = progress.mocks || [];
    if (mocks.length === 0) {
      var empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No mock tests taken yet. Take your first test on the Mock Tests page.";
      wrap.appendChild(empty);
      return;
    }
    var table = document.createElement("table");
    var thead = document.createElement("thead");
    thead.innerHTML = "<tr><th>Test</th><th>Score</th><th>Date</th></tr>";
    table.appendChild(thead);
    var tbody = document.createElement("tbody");
    mocks.slice().reverse().forEach(function (mock) {
      var row = document.createElement("tr");
      var date = mock.date ? String(mock.date).slice(0, 10) : "—";
      row.innerHTML =
        "<td>" + ACM.esc(String(mock.test || "Mock test")) + "</td>" +
        "<td>" + ACM.esc(String(mock.score)) + " / " + ACM.esc(String(mock.total)) + "</td>" +
        "<td>" + ACM.esc(date) + "</td>";
      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
  }

  document.addEventListener("DOMContentLoaded", function () {
    ACM.nav.render();
    var progress = ACM.progress.get();
    renderGreeting(progress);
    renderPaths(progress);
    renderMocks(progress);
  });
})();
