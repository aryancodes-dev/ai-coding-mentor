/* AI Coding Mentor — AI Mentor + Doubt Solver page logic.
   Uses the shared ACM contract from js/app.js (never redefined here).
   Live AI first (Groq, then Gemini, via ACM.ai.callAI); if that returns
   nothing, answers come only from the curated offline KB in
   data/mentor-kb.js. The mentor never invents an offline answer.
   Chat history is session-only. Saved doubts live in ACM.store 'notes'. */
(function () {
  'use strict';

  if (typeof ACM === 'undefined') {
    return;
  }

  var KB = (typeof ACM_DATA_MENTOR_KB !== 'undefined' && Array.isArray(ACM_DATA_MENTOR_KB))
    ? ACM_DATA_MENTOR_KB
    : [];

  var NO_MATCH_TEXT = "I don't have an offline answer for this — add a free Groq or Gemini key in Settings → Developer Only for live answers.";

  var lang = 'en'; // 'en' = English, 'hi' = Hinglish
  var history = []; // AI conversation history, session-only: [{ role, content }]
  var busy = false;

  var chatList = document.getElementById('chat-list');
  var chatEmpty = document.getElementById('chat-empty');
  var form = document.getElementById('mentor-form');
  var input = document.getElementById('mentor-input');
  var sendBtn = document.getElementById('send-btn');
  var clearBtn = document.getElementById('clear-chat');
  var langEnBtn = document.getElementById('lang-en');
  var langHiBtn = document.getElementById('lang-hi');
  var savedList = document.getElementById('saved-list');
  var savedEmpty = document.getElementById('saved-empty');

  function esc(s) {
    if (ACM.esc) {
      return ACM.esc(String(s));
    }
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Escaped text with line breaks kept, so step-by-step KB answers stay readable.
  function formatText(text) {
    return esc(String(text)).replace(/\n/g, '<br>');
  }

  function hideChatEmpty() {
    if (chatEmpty) {
      chatEmpty.style.display = 'none';
    }
  }

  function showChatEmptyIfNeeded() {
    if (chatEmpty && chatList && chatList.children.length === 0) {
      chatEmpty.style.display = '';
    }
  }

  function addUserMessage(question) {
    hideChatEmpty();
    var wrap = document.createElement('div');
    wrap.className = 'card';
    var label = document.createElement('strong');
    label.textContent = 'You';
    var body = document.createElement('p');
    body.textContent = question;
    wrap.appendChild(label);
    wrap.appendChild(body);
    chatList.appendChild(wrap);
    wrap.scrollIntoView({ block: 'nearest' });
  }

  // Every mentor answer carries an honest source badge. `suggestions` is an
  // optional array of { label, question } shown as clickable chips.
  function addMentorMessage(question, answer, sourceLabel, suggestions) {
    hideChatEmpty();
    var wrap = document.createElement('div');
    wrap.className = 'card';

    var label = document.createElement('strong');
    label.textContent = 'Mentor';
    wrap.appendChild(label);

    var badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = sourceLabel;
    wrap.appendChild(badge);

    var body = document.createElement('p');
    body.innerHTML = formatText(answer);
    wrap.appendChild(body);

    if (Array.isArray(suggestions) && suggestions.length > 0) {
      var hint = document.createElement('p');
      hint.textContent = 'Closest topics you can ask about:';
      wrap.appendChild(hint);
      suggestions.forEach(function (item) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'btn btn-ghost';
        chip.textContent = item.label;
        chip.addEventListener('click', function () {
          ask(item.question);
        });
        wrap.appendChild(chip);
      });
    }

    var saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'btn btn-ghost';
    saveBtn.textContent = 'Save to my notes';
    saveBtn.setAttribute('aria-label', 'Save this answer to my notes');
    saveBtn.addEventListener('click', function () {
      saveNote(question, answer);
    });
    wrap.appendChild(saveBtn);

    chatList.appendChild(wrap);
    wrap.scrollIntoView({ block: 'nearest' });
  }

  function showThinking() {
    var el = document.createElement('p');
    el.className = 'empty-state';
    el.textContent = 'Mentor is thinking...';
    chatList.appendChild(el);
    return el;
  }

  // --- Offline KB matching -------------------------------------------------
  // Score an entry by keyword overlap with the question. Multi-word
  // keywords score more than single words; single shared words count too,
  // so near-misses can still be ranked for the "closest topics" chips.
  function scoreEntry(entry, qLower, qWords) {
    var score = 0;
    var keywords = entry.keywords || [];
    keywords.forEach(function (kw) {
      var k = String(kw).toLowerCase();
      if (qLower.indexOf(k) !== -1) {
        score += k.indexOf(' ') !== -1 ? 3 : 2;
      }
    });
    qWords.forEach(function (w) {
      if (w.length < 3) {
        return;
      }
      keywords.forEach(function (kw) {
        if (String(kw).toLowerCase().indexOf(w) !== -1) {
          score += 1;
        }
      });
    });
    var titleWords = String(entry.title || '').toLowerCase().split(/[^a-z]+/);
    titleWords.forEach(function (w) {
      if (w.length > 2 && qWords.indexOf(w) !== -1) {
        score += 1;
      }
    });
    return score;
  }

  function rankedEntries(question) {
    var qLower = String(question).toLowerCase();
    var qWords = qLower.split(/[^a-z]+/).filter(function (w) { return w.length > 0; });
    return KB.map(function (entry) {
      return { entry: entry, score: scoreEntry(entry, qLower, qWords) };
    }).sort(function (a, b) {
      return b.score - a.score;
    });
  }

  function offlineAnswer(question) {
    var ranked = rankedEntries(question);
    if (ranked.length === 0 || ranked[0].score === 0) {
      var closest = ranked.slice(0, 3).map(function (item) {
        return { label: item.entry.title, question: 'Explain ' + item.entry.title };
      });
      return { answer: NO_MATCH_TEXT, suggestions: closest };
    }
    var best = ranked[0].entry;
    var text = (lang === 'hi' ? best.hi : best.en) || best.en || best.hi || '';
    return { answer: best.title + '\n\n' + text, suggestions: [] };
  }

  // --- Ask flow: live AI first, curated offline KB second -----------------
  async function ask(question) {
    var q = String(question || '').trim();
    if (!q || busy) {
      return;
    }
    busy = true;
    if (sendBtn) {
      sendBtn.disabled = true;
    }
    addUserMessage(q);
    var thinking = showThinking();
    history.push({ role: 'user', content: q });

    var result = null;
    try {
      if (ACM.ai && typeof ACM.ai.callAI === 'function') {
        var langName = lang === 'hi'
          ? 'Hinglish (Hindi written in Roman letters)'
          : 'English';
        // history already ends with this user question (pushed above),
        // so it must not be appended a second time.
        var messages = [
          {
            role: 'system',
            content: 'You are a friendly coding mentor for beginners. Explain simply, with a short example. Answer in ' + langName + '.'
          }
        ].concat(history);
        // callAI may be sync or async; await handles both.
        result = await ACM.ai.callAI(messages);
      }
    } catch (e) {
      result = null;
    }

    if (thinking && thinking.parentNode) {
      thinking.parentNode.removeChild(thinking);
    }

    if (result && result.text) {
      var sourceLabel = result.source === 'gemini' ? 'Live AI — Gemini' : 'Live AI — Groq';
      history.push({ role: 'assistant', content: result.text });
      if (history.length > 10) {
        history = history.slice(-10);
      }
      addMentorMessage(q, result.text, sourceLabel, []);
    } else {
      var offline = offlineAnswer(q);
      addMentorMessage(q, offline.answer, 'Offline mentor — no AI key set', offline.suggestions);
    }

    busy = false;
    if (sendBtn) {
      sendBtn.disabled = false;
    }
    if (input) {
      input.focus();
    }
  }

  // --- Saved doubts (ACM.store 'notes') ------------------------------------
  function getNotes() {
    try {
      var notes = ACM.store.get('notes', []);
      return Array.isArray(notes) ? notes : [];
    } catch (e) {
      return [];
    }
  }

  function saveNote(question, answer) {
    var notes = getNotes();
    var note = {
      id: 'note-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8),
      title: String(question).slice(0, 60),
      body: 'Question: ' + question + '\n\nAnswer:\n' + answer,
      date: new Date().toISOString()
    };
    notes.unshift(note);
    ACM.store.set('notes', notes);
    if (ACM.toast) {
      ACM.toast('Saved to your notes');
    }
    renderSaved();
  }

  function formatDate(value) {
    var d = new Date(value);
    if (isNaN(d.getTime())) {
      return String(value || '').slice(0, 10);
    }
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  }

  function renderSaved() {
    if (!savedList) {
      return;
    }
    savedList.innerHTML = '';
    var notes = getNotes();
    if (savedEmpty) {
      savedEmpty.style.display = notes.length === 0 ? '' : 'none';
    }
    notes.forEach(function (note) {
      var wrap = document.createElement('div');
      wrap.className = 'card';

      var toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'btn btn-ghost';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = (note.title || 'Untitled note') + ' — ' + formatDate(note.date);
      toggle.setAttribute('aria-label', 'Show saved doubt: ' + (note.title || 'Untitled note'));

      var body = document.createElement('p');
      body.hidden = true;
      body.innerHTML = formatText(note.body || '');

      toggle.addEventListener('click', function () {
        body.hidden = !body.hidden;
        toggle.setAttribute('aria-expanded', String(!body.hidden));
      });

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'btn btn-ghost';
      del.textContent = 'Delete';
      del.setAttribute('aria-label', 'Delete saved doubt: ' + (note.title || 'Untitled note'));
      del.addEventListener('click', function () {
        var remaining = getNotes().filter(function (n) { return n.id !== note.id; });
        ACM.store.set('notes', remaining);
        if (ACM.toast) {
          ACM.toast('Deleted from your notes');
        }
        renderSaved();
      });

      wrap.appendChild(toggle);
      wrap.appendChild(body);
      wrap.appendChild(del);
      savedList.appendChild(wrap);
    });
  }

  // --- Language toggle ------------------------------------------------------
  function setLang(next) {
    lang = next === 'hi' ? 'hi' : 'en';
    if (langEnBtn) {
      langEnBtn.setAttribute('aria-pressed', String(lang === 'en'));
      langEnBtn.className = 'btn ' + (lang === 'en' ? 'btn-primary' : 'btn-ghost');
    }
    if (langHiBtn) {
      langHiBtn.setAttribute('aria-pressed', String(lang === 'hi'));
      langHiBtn.className = 'btn ' + (lang === 'hi' ? 'btn-primary' : 'btn-ghost');
    }
  }

  // --- Wire up --------------------------------------------------------------
  if (ACM.nav && typeof ACM.nav.render === 'function') {
    ACM.nav.render();
  }

  if (langEnBtn) {
    langEnBtn.addEventListener('click', function () { setLang('en'); });
  }
  if (langHiBtn) {
    langHiBtn.addEventListener('click', function () { setLang('hi'); });
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var q = input ? input.value.trim() : '';
      if (!q) {
        return;
      }
      input.value = '';
      ask(q);
    });
  }

  document.querySelectorAll('[data-question]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      ask(chip.getAttribute('data-question'));
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      if (chatList) {
        chatList.innerHTML = '';
      }
      history = [];
      showChatEmptyIfNeeded();
      if (input) {
        input.focus();
      }
    });
  }

  renderSaved();
  showChatEmptyIfNeeded();
})();
