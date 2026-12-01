/* js/certificate.js — certificates page.
   Lists finished paths only: a path counts as finished when every lesson in
   ACM_DATA_PATHS for that path is present in progress.paths[pid].lessons.
   NEVER issues a certificate for an unfinished path. For each finished path
   the learner can download a PNG certificate rendered on a <canvas>.
   Certificate ID: 'ACM-' + an 8-character hash of name + path + date. */
(function () {
  "use strict";

  var listEl = document.getElementById("certificate-list");
  var emptyEl = document.getElementById("certificate-empty");
  var nameInput = document.getElementById("learner-name");
  var saveNameBtn = document.getElementById("save-name-btn");

  function getLearnerName() {
    var saved = ACM.store.get("profile_name");
    if (saved) return saved;
    if (ACM.auth && ACM.auth.currentUser) {
      var user = ACM.auth.currentUser();
      if (user && user.name) return user.name;
    }
    return "Guest";
  }

  function hash8(text) {
    var hash = 5381;
    for (var i = 0; i < text.length; i++) {
      hash = ((hash << 5) + hash + text.charCodeAt(i)) >>> 0;
    }
    return ("0000000" + hash.toString(16)).slice(-8).toUpperCase();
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

  function finishedPaths(progress) {
    var pathsData = getPathsData();
    var finished = [];
    pathsData.forEach(function (path) {
      var lessonIds = (path.lessons || []).map(function (lesson) {
        return typeof lesson === "string" ? lesson : lesson.id;
      });
      if (lessonIds.length === 0) return;
      var entry = (progress.paths && progress.paths[path.id]) || {};
      var done = entry.lessons || [];
      var allDone = lessonIds.every(function (id) { return done.indexOf(id) !== -1; });
      if (allDone) finished.push(path);
    });
    return finished;
  }

  function findIssuedCert(progress, pathId) {
    var certs = progress.certs || [];
    for (var i = 0; i < certs.length; i++) {
      if (certs[i].pathId === pathId) return certs[i];
    }
    return null;
  }

  function issueCert(progress, pathId, name, date) {
    var cert = {
      pathId: pathId,
      date: date,
      id: "ACM-" + hash8(name + "|" + pathId + "|" + date)
    };
    if (!progress.certs) progress.certs = [];
    progress.certs.push(cert);
    ACM.progress.save(progress);
    return cert;
  }

  function drawCertificate(canvas, name, pathTitle, date, certId) {
    var ctx = canvas.getContext("2d");
    canvas.width = 1200;
    canvas.height = 850;
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 1200, 850);
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 6;
    ctx.strokeRect(30, 30, 1140, 790);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, 1104, 754);
    ctx.fillStyle = "#f8fafc";
    ctx.textAlign = "center";
    ctx.font = "bold 54px Georgia, serif";
    ctx.fillText("Certificate of Completion", 600, 170);
    ctx.font = "28px Georgia, serif";
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText("This certifies that", 600, 260);
    ctx.font = "bold 56px Georgia, serif";
    ctx.fillStyle = "#f59e0b";
    ctx.fillText(name, 600, 350);
    ctx.font = "28px Georgia, serif";
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText("has successfully completed the learning path", 600, 430);
    ctx.font = "bold 40px Georgia, serif";
    ctx.fillStyle = "#f8fafc";
    ctx.fillText(pathTitle, 600, 500);
    ctx.font = "24px Georgia, serif";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("AI Coding Mentor Platform", 600, 590);
    ctx.fillText("Completed on " + date, 600, 640);
    ctx.font = "22px monospace";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("Certificate ID: " + certId, 600, 700);
  }

  function downloadCert(name, pathTitle, date, certId) {
    var canvas = document.createElement("canvas");
    drawCertificate(canvas, name, pathTitle, date, certId);
    if (canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (!blob) {
          ACM.toast("Could not generate the certificate image.");
          return;
        }
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = certId + ".png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        ACM.toast("Certificate downloaded as " + certId + ".png");
      }, "image/png");
    } else {
      ACM.toast("Your browser does not support downloading the certificate image.");
    }
  }

  function renderCertificates() {
    var progress = ACM.progress.get();
    var finished = finishedPaths(progress);
    listEl.innerHTML = "";

    if (finished.length === 0) {
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    var name = getLearnerName();

    finished.forEach(function (path) {
      var issued = findIssuedCert(progress, path.id);
      var date = issued ? issued.date : new Date().toISOString().slice(0, 10);
      var cert = issued || issueCert(progress, path.id, name, date);

      var card = document.createElement("article");
      card.className = "card";
      var pathTitle = path.title || path.id;
      card.innerHTML =
        "<h2>" + ACM.esc(pathTitle) + "</h2>" +
        "<p><strong>Learner:</strong> " + ACM.esc(name) + "</p>" +
        "<p><strong>Completed on:</strong> " + ACM.esc(cert.date) + "</p>" +
        "<p><strong>Certificate ID:</strong> " + ACM.esc(cert.id) + "</p>";

      var preview = document.createElement("canvas");
      preview.setAttribute("aria-label", "Certificate preview for " + pathTitle);
      preview.style.width = "100%";
      preview.style.height = "auto";
      drawCertificate(preview, name, pathTitle, cert.date, cert.id);
      card.appendChild(preview);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-primary";
      btn.textContent = "Download certificate (PNG)";
      btn.addEventListener("click", function () {
        downloadCert(name, pathTitle, cert.date, cert.id);
      });
      card.appendChild(btn);
      listEl.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    ACM.nav.render();
    nameInput.value = getLearnerName() === "Guest" ? "" : getLearnerName();
    nameInput.placeholder = "Enter your name for the certificate";

    saveNameBtn.addEventListener("click", function () {
      var name = nameInput.value.trim();
      if (!name) {
        ACM.toast("Enter a name first, or leave it blank to use Guest.");
        return;
      }
      ACM.store.set("profile_name", name);
      ACM.toast("Name saved. Your certificates will use this name.");
      renderCertificates();
    });

    if (!getPathsData().length) {
      var note = document.createElement("p");
      note.className = "empty-state";
      note.textContent = "Learning-path data is not loaded yet, so completion cannot be verified right now. Finish lessons on the Paths page and come back — certificates are only issued for fully completed paths.";
      listEl.appendChild(note);
    }
    renderCertificates();
  });
})();
