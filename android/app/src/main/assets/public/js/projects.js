/* js/projects.js — guided projects page.
   Renders the 6 projects from ACM_DATA_PROJECTS with checkable steps.
   Step state is saved to progress.projects[pid].steps; when every step of a
   project is checked, the project is marked done via ACM.progress.markProjectDone. */
(function () {
  "use strict";

  var listEl = document.getElementById("project-list");
  var doneBanner = document.getElementById("done-banner");

  function headHTML(project, state) {
    var doneSteps = state.steps.filter(Boolean).length;
    return "<h2>" + ACM.esc(project.title) + "</h2>" +
      "<p><span class=\"badge\">" + ACM.esc(project.lang) + "</span> " +
      "<span class=\"badge\">" + ACM.esc(project.difficulty) + "</span>" +
      (state.done ? " <span class=\"badge\">Completed</span>" : "") + "</p>" +
      "<p>" + ACM.esc(project.overview) + "</p>" +
      "<p><strong>" + doneSteps + " of " + project.steps.length + " steps done</strong></p>";
  }

  function getProgress() {
    return ACM.progress.get();
  }

  function projectState(progress, projectId) {
    var entry = (progress.projects && progress.projects[projectId]) || {};
    return { steps: entry.steps || [], done: !!entry.done };
  }

  function saveStep(progress, projectId, stepIndex, checked) {
    if (!progress.projects) progress.projects = {};
    var entry = progress.projects[projectId] || { steps: [], done: false };
    entry.steps[stepIndex] = checked;
    progress.projects[projectId] = entry;
    ACM.progress.save(progress);
    return entry;
  }

  function renderDoneBanner(progress) {
    var total = ACM_DATA_PROJECTS.length;
    var doneCount = ACM_DATA_PROJECTS.filter(function (p) {
      return projectState(progress, p.id).done;
    }).length;
    if (doneCount === total) {
      doneBanner.hidden = false;
      doneBanner.textContent = "All " + total + " projects completed — great work. Your progress is saved on this device.";
    } else if (doneCount > 0) {
      doneBanner.hidden = false;
      doneBanner.textContent = "You have completed " + doneCount + " of " + total + " projects. Keep going.";
    } else {
      doneBanner.hidden = true;
    }
  }

  function renderProjects() {
    var progress = getProgress();
    listEl.innerHTML = "";

    ACM_DATA_PROJECTS.forEach(function (project) {
      var state = projectState(progress, project.id);

      var card = document.createElement("article");
      card.className = "card";
      card.id = "project-" + project.id;

      var head = document.createElement("div");
      head.innerHTML = headHTML(project, state);
      card.appendChild(head);

      var toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "btn btn-primary";
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.textContent = "Open project steps";
      card.appendChild(toggleBtn);

      var stepsWrap = document.createElement("div");
      stepsWrap.hidden = true;
      card.appendChild(stepsWrap);

      toggleBtn.addEventListener("click", function () {
        var open = stepsWrap.hidden;
        stepsWrap.hidden = !open;
        toggleBtn.setAttribute("aria-expanded", String(open));
        toggleBtn.textContent = open ? "Hide project steps" : "Open project steps";
      });

      project.steps.forEach(function (step, index) {
        var stepEl = document.createElement("section");
        stepEl.className = "card";

        var label = document.createElement("label");
        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = !!state.steps[index];
        checkbox.setAttribute("aria-label", "Mark step " + (index + 1) + " of " + project.title + " as done");
        label.appendChild(checkbox);
        var titleSpan = document.createElement("span");
        titleSpan.innerHTML = " <strong>Step " + (index + 1) + ": " + ACM.esc(step.title) + "</strong>";
        label.appendChild(titleSpan);
        stepEl.appendChild(label);

        var detail = document.createElement("p");
        detail.textContent = step.detail;
        stepEl.appendChild(detail);

        if (step.code) {
          var pre = document.createElement("pre");
          pre.className = "code-block";
          var code = document.createElement("code");
          code.textContent = step.code;
          pre.appendChild(code);
          stepEl.appendChild(pre);

          var copyBtn = document.createElement("button");
          copyBtn.type = "button";
          copyBtn.className = "btn btn-ghost";
          copyBtn.textContent = "Copy code";
          copyBtn.addEventListener("click", function () {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(step.code).then(function () {
                ACM.toast("Code copied.");
              }, function () {
                ACM.toast("Copy failed — select the code manually.");
              });
            } else {
              ACM.toast("Copy is not supported in this browser — select the code manually.");
            }
          });
          stepEl.appendChild(copyBtn);
        }

        checkbox.addEventListener("change", function () {
          var fresh = getProgress();
          var entry = saveStep(fresh, project.id, index, checkbox.checked);
          var allDone = project.steps.every(function (_s, i) {
            return !!entry.steps[i];
          });
          if (allDone && !entry.done) {
            ACM.progress.markProjectDone(project.id);
            ACM.toast("Project completed: " + project.title);
          }
          // Update this card in place (no full re-render, so the open
          // project stays open and focus is not lost).
          head.innerHTML = headHTML(project, projectState(ACM.progress.get(), project.id));
          renderDoneBanner(ACM.progress.get());
        });

        stepsWrap.appendChild(stepEl);
      });

      listEl.appendChild(card);
    });

    renderDoneBanner(getProgress());
  }

  document.addEventListener("DOMContentLoaded", function () {
    ACM.nav.render();
    renderProjects();
  });
})();
