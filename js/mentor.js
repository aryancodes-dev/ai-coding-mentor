/* AI Coding Mentor — AI Mentor + Doubt Solver page logic (v2.0.0).
   Server-side AI (Coursera model): the mentor answers live from the
   platform's own AI via POST /api/ai (ACM.ai.ask). The user NEVER
   provides a key — there is no key input anywhere in the app. If the
   live AI is unreachable, answers come only from the curated offline
   KB in data/mentor-kb.js, labelled honestly. The mentor never
   invents an offline answer. Chat history is session-only; saved
   doubts live in ACM.store 'notes'. */
(function () {
  'use strict';

  if (typeof ACM === 'undefined') {
    return;
  }

  var KB = (typeof ACM_DATA_MENTOR_KB !== 'undefined' && Array.isArray(ACM_DATA_MENTOR_KB))
    ? ACM_DATA_MENTOR_KB
    : [];

  var NO_MATCH_TEXT = "I don't have an offline answer for this — the live AI is resting right now. Try asking about a topic from the lessons (variables, loops, functions, arrays, recursion, sorting, binary search) or try again in a little while.";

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
  // Whole words only, stopwords never score. The old scorer matched
  // substrings, so the word "how" in "How do I start learning Python?"
  // matched the keyword phrase "how fast" and the answer came back as
  // Time complexity (the live site showed a for-loop answer the same
  // way: the bare keyword "for" matched inside other words). Now a
  // keyword only matches as whole words in order, question words like
  // how/what/do/is/a never score, and a weak best match (below
  // MIN_MATCH_SCORE) falls back to the getting-started guide, never to
  // a wrong topic. Same rules as backend/src/ai.js — keep them in sync.
  var STOPWORDS = {
    how: 1, what: 1, why: 1, when: 1, where: 1, who: 1, whom: 1, whose: 1, which: 1,
    'do': 1, does: 1, did: 1, is: 1, are: 1, am: 1, was: 1, were: 1, be: 1, been: 1, being: 1,
    can: 1, could: 1, should: 1, would: 1, will: 1, shall: 1, may: 1, might: 1, must: 1,
    i: 1, me: 1, my: 1, mine: 1, we: 1, us: 1, our: 1, you: 1, your: 1, yours: 1,
    he: 1, she: 1, it: 1, its: 1, they: 1, them: 1, their: 1, theirs: 1, this: 1, that: 1,
    the: 1, a: 1, an: 1, to: 1, in: 1, on: 1, of: 1, 'for': 1, and: 1, or: 1, with: 1, by: 1,
    about: 1, as: 1, at: 1, from: 1, into: 1, please: 1, explain: 1, tell: 1, show: 1,
    give: 1, know: 1, means: 1, mean: 1, define: 1, describe: 1, help: 1
  };

  // hasOwnProperty on purpose: a plain-object lookup would treat
  // words like "constructor" (a real KB keyword) as stopwords, because
  // they exist on Object.prototype.
  function isStopword(w) {
    return Object.prototype.hasOwnProperty.call(STOPWORDS, w);
  }

  var MIN_MATCH_SCORE = 4;

  function stem(w) {
    if (w.length > 3 && w.slice(-3) === 'ies') return w.slice(0, -3) + 'y';
    if (w.length > 3 && w.slice(-1) === 's' && w.slice(-2) !== 'ss' && w.slice(-3) !== 'ses') return w.slice(0, -1);
    return w;
  }

  function tokenize(text) {
    return String(text || '').toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return w.length > 0; });
  }

  // An exact multi-word phrase weighs most (+10), a shared content word
  // +4, and a shared word with the entry title +2 so the most specific
  // entry wins a tie.
  function scoreEntry(entry, qStems, qPadded) {
    var score = 0;
    var phrases = [];
    var words = [];
    (entry.keywords || []).forEach(function (kw) {
      var kTokens = tokenize(kw);
      if (kTokens.length === 0) return;
      var phrase = kTokens.join(' ');
      if (phrases.indexOf(phrase) === -1) phrases.push(phrase);
      kTokens.forEach(function (w) {
        if (!isStopword(w)) {
          var s = stem(w);
          if (words.indexOf(s) === -1) words.push(s);
        }
      });
    });
    phrases.forEach(function (phrase) {
      if (phrase.indexOf(' ') !== -1 && qPadded.indexOf(' ' + phrase + ' ') !== -1) score += 10;
    });
    words.forEach(function (w) {
      if (qStems.indexOf(w) !== -1) score += 4;
    });
    tokenize(entry.title || '').forEach(function (w) {
      if (!isStopword(w) && qStems.indexOf(stem(w)) !== -1) score += 2;
    });
    return score;
  }

  function rankedEntries(question) {
    var qTokens = tokenize(question);
    var qStems = qTokens.map(stem);
    var qPadded = ' ' + qTokens.join(' ') + ' ';
    return KB.map(function (entry) {
      return { entry: entry, score: scoreEntry(entry, qStems, qPadded) };
    }).sort(function (a, b) {
      return b.score - a.score;
    });
  }

  function gettingStartedEntry() {
    for (var i = 0; i < KB.length; i++) {
      if (KB[i].title === 'How to start learning') return KB[i];
    }
    return null;
  }

  function offlineAnswer(question) {
    var ranked = rankedEntries(question);
    if (ranked.length > 0 && ranked[0].score >= MIN_MATCH_SCORE) {
      var best = ranked[0].entry;
      var text = (lang === 'hi' ? best.hi : best.en) || best.en || best.hi || '';
      return { answer: best.title + '\n\n' + text, suggestions: [] };
    }
    // Weak or no match: never serve a wrong topic. The getting-started
    // guide is the safe answer for "how do I start" questions and for
    // anything the KB does not cover yet.
    var guide = gettingStartedEntry();
    if (guide) {
      var guideText = (lang === 'hi' ? guide.hi : guide.en) || guide.en || guide.hi || '';
      return { answer: guide.title + '\n\n' + guideText, suggestions: [] };
    }
    if (ranked.length === 0) {
      return { answer: NO_MATCH_TEXT, suggestions: [] };
    }
    var closest = ranked.slice(0, 3).map(function (item) {
      return { label: item.entry.title, question: 'Explain ' + item.entry.title };
    });
    return { answer: NO_MATCH_TEXT, suggestions: closest };
  }

  // --- Ask flow: live server AI first, curated offline KB second ----------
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
      if (ACM.ai && typeof ACM.ai.ask === 'function') {
        var langName = lang === 'hi'
          ? 'Hinglish (Hindi written in Roman letters)'
          : 'English';
        var prompt = 'You are a friendly coding mentor for beginners. Explain simply, with a short example. Answer in ' + langName + '.\n\nQuestion: ' + q;
        // v2.1: send the conversation so far (without this question, which
        // is already in `prompt`) so the mentor remembers the context.
        var prior = history.slice(0, -1).slice(-6);
        result = await ACM.ai.ask(prompt, prior);
      }
    } catch (e) {
      result = null;
    }

    if (thinking && thinking.parentNode) {
      thinking.parentNode.removeChild(thinking);
    }

    // The badge follows the response's own source field: "Live AI" only
    // when the backend really answered live. A backend offline answer
    // arrives as { text, source: 'offline' } (not { offline: true }),
    // so checking only `!result.offline` used to label offline answers
    // as "Live AI" — the 1 Dec 2026 audit finding.
    if (result && result.text && result.source === 'live') {
      history.push({ role: 'assistant', content: result.text });
      if (history.length > 10) {
        history = history.slice(-10);
      }
      addMentorMessage(q, result.text, 'Live AI', []);
    } else if (result && result.text) {
      history.push({ role: 'assistant', content: result.text });
      if (history.length > 10) {
        history = history.slice(-10);
      }
      addMentorMessage(q, result.text, 'Offline guide', []);
    } else {
      var offline = offlineAnswer(q);
      addMentorMessage(q, offline.answer, 'Offline guide', offline.suggestions);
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
