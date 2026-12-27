(function () {
  "use strict";

  var SAMPLE_TITLE_IS = "Sýnishorn: Bréf frá húsfélaginu";
  var SAMPLE_TITLE_EN = "Sample: Letter from the housing association";
  var SAMPLE_TEXT = [
    "Kæri íbúi.",
    "Húsfélagið Birkilundur boðar til íbúafundar.",
    "Fundurinn verður haldinn þriðjudaginn 12. janúar 2027.",
    "Hann hefst klukkan 18:00 í félagsheimilinu.",
    "Á dagskrá eru þrjú mál.",
    "Fyrst verður farið yfir fjárhagsáætlun ársins.",
    "Síðan verður rætt um viðgerð á þaki hússins.",
    "Að lokum fer fram kosning í stjórn.",
    "Áætlaður kostnaður við þakviðgerðina er 2.458.666 krónur.",
    "Kostnaðinum verður skipt jafnt á allar íbúðir.",
    "Fyrsta greiðsla fellur í gjalddaga 1. mars 2027.",
    "Vinsamlegast staðfestu mætingu fyrir 8. janúar.",
    "Ef þú hefur spurningar máttu senda tölvupóst á husfelag@example.is.",
    "Bestu kveðjur.",
    "Stjórn húsfélagsins."
  ].join("\n");

  var I18N = {
    is: {
      tagline: "Láttu tölvuna lesa bréf, tölvupóst og skjöl upphátt.",
      welcomeEyebrow: "Sýnishorn",
      welcomeTitle: "Góðan daginn",
      welcomeText: "Ýttu á stóra takkann til að heyra sýnishornið. Þú getur líka sett inn þitt eigið skjal.",
      readAloud: "Lesa upphátt",
      fixPron: "Bæta við framburð",
      pronTitle: "Bæta við framburð",
      pronFrom: "Orð eða setning",
      pronTo: "Segðu það svona",
      pronReadout: "Leiðréttur lestur þessarar setningar",
      pronSaved: "Vistaðar reglur",
      pronDelete: "Eyða",
      pronEmpty: "Engar vistaðar reglur enn.",
      pronPreview: "Prófalesa",
      pronSave: "Vista og halda áfram",
      pronCancel: "Hætta við",
      comfortTitle: "Þægindarammi",
      comfortHelp: "Fyrir þægindin þín: hafðu hvern lestur á sjálfvirku áhersluflæði — með vali um inngrip ef á við.",
      styleLabel: "Stíll",
      styleFriendly: "Vingjarnlegra",
      styleInformal: "Óformlegra",
      styleFormal: "Formlegra",
      autoPrefix: "Sjálfvalið",
      softness: "Mýkt",
      softnessDown: "Minnka mýkt",
      softnessUp: "Auka mýkt",
      emphasis: "Áhersla",
      emphasisDown: "Minnka áherslu",
      emphasisUp: "Auka áherslu",
      energy: "Orka",
      energyDown: "Orkuminna",
      energyUp: "Auka orku",
      exportTraining: "Sækja þjálfunargögn (JSON)",
      loadingVoice: "Sæki rödd...",
      pause: "Pása",
      resume: "Halda áfram",
      stop: "Stöðva",
      summarize: "Draga saman lykilatriði",
      readScreen: "Lesa skjá",
      readScreenNow: "Lesa það sem er á skjánum",
      stopShare: "Hætta skjádeilingu",
      mobileTip: "Á síma: Taktu skjáskot (á iPhone ýtirðu samtímis á hliðarhnappinn og hnappinn til að hækka hljóðstyrk), ýttu svo á Lesa skjá og veldu skjáskotið. Lestramenni les það upphátt.",
      tapHint: "Ýttu á setningu til að byrja að lesa þar.",
      prev: "Fyrri setning",
      next: "Næsta setning",
      restart: "Byrja aftur",
      speed: "Hraði",
      slow: "Hægt 0.8x",
      normal: "Venjulegt 1.0x",
      fast: "Hratt 1.2x",
      voice: "Rödd",
      summaryTitle: "Lykilatriði",
      pasteTitle: "Líma texta / tölvupóst",
      pasteHint: "Límdu bréf, tölvupóst eða texta af skjánum.",
      pasteClip: "Líma úr klemmuspjaldi",
      pastePlaceholder: "Límdu textann hér…",
      useText: "Nota þennan texta",
      uploadTitle: "Hlaða upp skjali",
      uploadHint: "PDF, Word eða textaskjal. Dragðu skjalið hingað eða ýttu til að velja.",
      dropDoc: "Ýttu hér til að velja skrá",
      photoTitle: "Skjáskot / mynd af bréfi",
      photoHint: "Hladdu upp mynd eða skjáskoti. Forritið les textann af myndinni.",
      dropPhoto: "Ýttu hér til að velja mynd",
      docsTitle: "Mín skjöl",
      docsHint: "Skjölin vistast í þessum síma eða tölvu. Þú heldur staðnum þar sem þú varst.",
      footer: "Lestramenni · Rekstrarlausnir",
      studioLink: "Voice Studio",
      studioLink: "Raddstúdíó",
      open: "Opna",
      read: "Lesa upphátt",
      remove: "Eyða",
      continueReading: "Halda áfram",
      sentenceOf: "Setning {n} af {total}",
      sampleName: SAMPLE_TITLE_IS,
      emptyDocs: "Engin vistuð skjöl enn.",
      noText: "Enginn texti fannst.",
      readingImage: "Les texta af mynd…",
      readingFile: "Opna skjal…",
      ocrDone: "Textinn er kominn inn og lestur hefst.",
      shareStarting: "Veldu skjáinn sem á að deila.",
      shareReady: "Skjádeiling er í gangi. Farðu á skjáinn sem þú vilt láta lesa og ýttu svo á Lesa það sem er á skjánum.",
      shareStopped: "Skjádeilingu er hætt.",
      shareDenied: "Skjádeiling var ekki leyfð. Þú getur líka tekið skjáskot og valið það hér.",
      voiceMissing: "Engin íslensk rödd fannst á þessu tæki. Á iPhone: opnaðu Stillingar → Aðgengi → Talað efni → Raddir → Íslenska og sæktu rödd. Síðan opnarðu Lestramenni aftur.",
      voiceOk: "Íslensk rödd er tilbúin.",
      neuralWaiting: "Raddirnar Hún og Hann eru tilbúnar um leið og SI-raddvélin tengist. Á meðan les Lestramenni með innbyggðu rödd tækisins.",
      neuralDown: "Ekki náðist samband við raddirnar Hún og Hann í augnablikinu. Lestramenni les á meðan með innbyggðu rödd tækisins.",
      neuralReady: "Hún og Hann lesa núna með sjálfstæðri íslenskri SI-rödd.",
      dates: "Dagsetningar",
      amounts: "Upphæðir",
      contacts: "Símar, netföng og tenglar",
      actions: "Það sem þarf að gera",
      noneFound: "Ekkert fannst í þessum flokki.",
      saved: "Vistað",
      positionSaved: "Síðast lesið",
      unsupported: "Þessi skráartegund er ekki studd. Prófaðu PDF, Word, textaskjal eða mynd.",
      libMissing: "Ekki tókst að hlaða lestrarhjálpinni. Athugaðu nettenginguna og reyndu aftur.",
      pastedEmpty: "Enginn texti til að nota.",
      confirmDelete: "Eyða þessu skjali?",
      untitled: "Skjal"
    },
    en: {
      tagline: "Let the computer read letters, email and documents aloud.",
      welcomeEyebrow: "Sample",
      welcomeTitle: "Good day",
      welcomeText: "Tap the big button to hear the sample. You can also add your own document.",
      readAloud: "Read aloud",
      fixPron: "Add pronunciation",
      pronTitle: "Add pronunciation",
      pronFrom: "Word or phrase",
      pronTo: "Say it like this",
      pronReadout: "Corrected reading of this sentence",
      pronSaved: "Saved rules",
      pronDelete: "Delete",
      pronEmpty: "No saved rules yet.",
      pronPreview: "Preview",
      pronSave: "Save & resume",
      pronCancel: "Cancel",
      comfortTitle: "Comfort Frame",
      comfortHelp: "For your comfort: keep every read on automatic emphasis flow — with the option to step in whenever needed.",
      styleLabel: "Style",
      styleFriendly: "Friendly",
      styleInformal: "Informal",
      styleFormal: "Formal",
      autoPrefix: "Auto",
      softness: "Softness",
      softnessDown: "Less softness",
      softnessUp: "More softness",
      emphasis: "Emphasis",
      emphasisDown: "Less emphasis",
      emphasisUp: "More emphasis",
      energy: "Energy",
      energyDown: "Less energy",
      energyUp: "More energy",
      exportTraining: "Export training data (JSON)",
      loadingVoice: "Loading voice...",
      pause: "Pause",
      resume: "Continue",
      stop: "Stop",
      summarize: "Summarise key points",
      readScreen: "Read screen",
      readScreenNow: "Read what is on the screen",
      stopShare: "Stop sharing",
      mobileTip: "On a phone: take a screenshot (on iPhone press the side button and the volume-up button together), then tap Read screen and choose the screenshot. Lestramenni reads it aloud.",
      tapHint: "Tap a sentence to start reading from there.",
      prev: "Previous sentence",
      next: "Next sentence",
      restart: "Start again",
      speed: "Speed",
      slow: "Slow 0.8x",
      normal: "Normal 1.0x",
      fast: "Fast 1.2x",
      voice: "Voice",
      summaryTitle: "Key points",
      pasteTitle: "Paste text / email",
      pasteHint: "Paste a letter, an email, or text from the screen.",
      pasteClip: "Paste from clipboard",
      pastePlaceholder: "Paste the text here…",
      useText: "Use this text",
      uploadTitle: "Upload a document",
      uploadHint: "PDF, Word or text file. Drop the file here or tap to choose.",
      dropDoc: "Tap here to choose a file",
      photoTitle: "Screenshot / photo of a letter",
      photoHint: "Upload a photo or screenshot. The text is read from the image.",
      dropPhoto: "Tap here to choose a photo",
      docsTitle: "My documents",
      docsHint: "Documents are saved on this phone or computer, including where you stopped.",
      footer: "Lestramenni · Rekstrarlausnir",
      open: "Open",
      read: "Read aloud",
      remove: "Delete",
      continueReading: "Continue",
      sentenceOf: "Sentence {n} of {total}",
      sampleName: SAMPLE_TITLE_EN,
      emptyDocs: "No saved documents yet.",
      noText: "No text was found.",
      readingImage: "Reading text from the image…",
      readingFile: "Opening document…",
      ocrDone: "The text is ready and reading will start.",
      shareStarting: "Choose the screen to share.",
      shareReady: "Screen sharing is on. Go to the screen you want read, then tap Read what is on the screen.",
      shareStopped: "Screen sharing stopped.",
      shareDenied: "Screen sharing was not allowed. You can take a screenshot and choose it here instead.",
      voiceMissing: "No Icelandic voice was found on this device. On iPhone: open Settings → Accessibility → Spoken Content → Voices → Icelandic and download a voice. Then open Lestramenni again.",
      voiceOk: "An Icelandic voice is ready.",
      neuralWaiting: "Her and Him are ready once the SI voice server is connected. Until then Lestramenni reads with the device's built-in voice.",
      neuralDown: "Her and Him could not be reached right now. Lestramenni is reading with the device's built-in voice for now.",
      neuralReady: "Her and Him are reading with our sovereign SI voice now.",
      dates: "Dates",
      amounts: "Amounts",
      contacts: "Phones, emails and links",
      actions: "What to do",
      noneFound: "Nothing found in this group.",
      saved: "Saved",
      positionSaved: "Last read",
      unsupported: "This file type is not supported. Try PDF, Word, a text file or a photo.",
      libMissing: "The reading helper could not load. Check the internet connection and try again.",
      pastedEmpty: "There is no text to use.",
      confirmDelete: "Delete this document?",
      untitled: "Document"
    }
  };

  var STORE = {
    lang: "lestramenni.lang",
    scale: "lestramenni.scale",
    speed: "lestramenni.speed",
    voice: "lestramenni.voice",
    neuralIs: "lestramenni.neural.is",
    neuralEn: "lestramenni.neural.en",
    docs: "lestramenni.docs",
    current: "lestramenni.current"
  };

  var state = {
    lang: "is",
    scale: 1,
    speed: 1,
    docs: [],
    currentId: null,
    sentences: [],
    index: 0,
    speaking: false,
    paused: false,
    speakToken: 0,
    stream: null,
    neural: { is: "is_IS-salka-medium", en: "en_US-amy-medium" },
    ttsDown: false,
    usingAudio: false,
    loadingVoice: false
  };

  var NEURAL_VOICES = {
    is: [
      { id: "is_IS-salka-medium", name: "Hún" },
      { id: "is_IS-steinn-medium", name: "Hann" }
    ],
    en: [
      { id: "en_US-amy-medium", name: "Her" },
      { id: "en_US-ryan-medium", name: "Him" }
    ]
  };

  var ttsCache = {};
  var ttsOrder = [];
  var audioEl = null;
  var audioUnlocked = false;
  var SILENT_WAV = "data:audio/wav;base64,UklGRiQAAABXQVZFZmF0dHMgAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=";

  function prewarmTts() {
    var base = ttsBase();
    if (!base || typeof fetch !== "function") return;
    try {
      fetch(base + "/health", { method: "GET" }).catch(function () {});
    } catch (e) {}
  }

  function ttsBase() {
    var u = window.LESTRAMENNI_TTS_URL;
    if (typeof u !== "string") return "";
    u = u.trim().replace(/\/+$/, "");
    return /^https?:\/\//i.test(u) ? u : "";
  }

  function neuralChoices() { return NEURAL_VOICES[state.lang === "en" ? "en" : "is"]; }

  function currentNeuralVoice() {
    var lang = state.lang === "en" ? "en" : "is";
    var id = state.neural[lang];
    var ok = neuralChoices().some(function (v) { return v.id === id; });
    return ok ? id : neuralChoices()[0].id;
  }

  function neuralActive() { return !!ttsBase() && !state.ttsDown; }

  function renderVoiceButtons() {
    var list = neuralChoices();
    var current = currentNeuralVoice();
    [$("voiceBtnA"), $("voiceBtnB")].forEach(function (btn, i) {
      var v = list[i];
      btn.textContent = v.name;
      btn.setAttribute("data-voice", v.id);
      var on = v.id === current;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("active", on);
    });
  }

  function chooseNeural(id) {
    var lang = state.lang === "en" ? "en" : "is";
    state.neural[lang] = id;
    save(lang === "en" ? STORE.neuralEn : STORE.neuralIs, id);
    renderVoiceButtons();
    updateVoiceNote();
    if (state.speaking || state.paused) speakFrom(state.index);
  }

  function getAudio() {
    if (!audioEl) audioEl = $("ttsAudio") || new Audio();
    return audioEl;
  }

  // iOS only lets audio start later if playback began inside a tap. Play a silent clip on the first tap.
  function unlockAudio() {
    if (audioUnlocked || !ttsBase()) return;
    var a = getAudio();
    try {
      a.src = SILENT_WAV;
      var pr = a.play();
      if (pr && pr.then) pr.then(function () { audioUnlocked = true; }).catch(function () {});
      else audioUnlocked = true;
    } catch (e) {}
  }

  function splitForTts(text) {
    var max = 1400;
    var out = [];
    var rest = String(text || "").trim();
    while (rest.length > max) {
      var cut = rest.lastIndexOf(" ", max);
      if (cut < max / 2) cut = max;
      out.push(rest.slice(0, cut).trim());
      rest = rest.slice(cut).trim();
    }
    if (rest) out.push(rest);
    return out;
  }

  function fetchChunk(text, voice, rate) {
    var key = voice + "|" + rate + "|" + toneKey() + "|" + text;
    if (ttsCache[key]) return ttsCache[key];
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 45000);
    var pr = fetch(ttsBase() + "/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: text,
        voice: voice,
        rate: rate,
        style: currentTone().style,
        softness: currentTone().softness,
        emphasis: currentTone().emphasis,
        energy: currentTone().energy
      }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      if (!res.ok) throw new Error("tts " + res.status);
      return res.blob();
    }).then(function (blob) {
      clearTimeout(timer);
      if (!blob || !blob.size) throw new Error("tts empty");
      return URL.createObjectURL(blob);
    }).catch(function (err) {
      clearTimeout(timer);
      delete ttsCache[key];
      throw err;
    });
    ttsCache[key] = pr;
    ttsOrder.push(key);
    while (ttsOrder.length > 12) {
      var old = ttsOrder.shift();
      var oldPr = ttsCache[old];
      delete ttsCache[old];
      if (oldPr) oldPr.then(function (url) { URL.revokeObjectURL(url); }).catch(function () {});
    }
    return pr;
  }

  function fetchSentence(index) {
    if (index < 0 || index >= state.sentences.length) return Promise.resolve([]);
    var voice = currentNeuralVoice();
    var rate = Math.max(0.7, Math.min(1.4, Number(state.speed) || 1));
    var chunks = splitForTts(applyPronunciations(state.sentences[index]));
    return Promise.all(chunks.map(function (c) { return fetchChunk(c, voice, rate); }));
  }

  function prefetch(index) {
    if (!neuralActive()) return;
    fetchSentence(index).catch(function () {});
  }

  function stopAudio() {
    var a = getAudio();
    try { a.pause(); } catch (e) {}
    a.onended = null;
    a.onerror = null;
  }

  function playUrl(url, token, done) {
    if (token !== state.speakToken) return;
    if (state.loadingVoice) {
      state.loadingVoice = false;
      updatePlayLabels();
    }
    var a = getAudio();
    a.onended = function () { if (token === state.speakToken) done(); };
    a.onerror = function () { if (token === state.speakToken) neuralFailed(token); };
    a.src = url;
    var pr = a.play();
    if (pr && pr.catch) pr.catch(function () { if (token === state.speakToken) neuralFailed(token); });
  }

  function neuralFailed(token) {
    if (token !== state.speakToken) return;
    state.loadingVoice = false;
    state.ttsDown = true;
    state.usingAudio = false;
    stopAudio();
    updateVoiceNote();
    speakDevice(token);
  }

  function speakNeural(token) {
    if (token !== state.speakToken) return;
    if (state.index >= state.sentences.length) {
      state.speaking = false;
      state.paused = false;
      state.usingAudio = false;
      updatePlayLabels();
      return;
    }
    state.usingAudio = true;
    var index = state.index;
    fetchSentence(index).then(function (urls) {
      if (token !== state.speakToken) return;
      prefetch(index + 1);
      var i = 0;
      function nextChunk() {
        if (token !== state.speakToken) return;
        if (i < urls.length) {
          playUrl(urls[i++], token, nextChunk);
          return;
        }
        if (state.index < state.sentences.length - 1) {
          state.index++;
          highlight();
          rememberIndex();
          speakNeural(token);
        } else {
          state.speaking = false;
          state.paused = false;
          state.usingAudio = false;
          state.loadingVoice = false;
          rememberIndex();
          updatePlayLabels();
        }
      }
      nextChunk();
    }).catch(function () {
      neuralFailed(token);
    });
  }

  function $(id) { return document.getElementById(id); }
  function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || I18N.is[key] || key; }
  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (raw == null) return fallback;
      return JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function uid() { return "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  function splitSentences(text) {
    var clean = String(text || "").replace(/\r/g, "").replace(/[ \t]+\n/g, "\n").trim();
    if (!clean) return [];
    var parts = [];
    var buf = "";
    for (var i = 0; i < clean.length; i++) {
      var ch = clean[i];
      buf += ch;
      if (ch === "\n") {
        var line = buf.trim();
        if (line) parts.push(line);
        buf = "";
        continue;
      }
      if (ch === "." || ch === "!" || ch === "?") {
        var j = i + 1;
        while (j < clean.length && (clean[j] === "." || clean[j] === "!" || clean[j] === "?" || clean[j] === "”" || clean[j] === "\"" || clean[j] === ")")) {
          buf += clean[j];
          j++;
        }
        var k = j;
        while (k < clean.length && (clean[k] === " " || clean[k] === "\t")) k++;
        var next = clean[k] || "";
        var atEnd = k >= clean.length || next === "\n";
        var nextUpper = next && next === next.toUpperCase() && next !== next.toLowerCase();
        if (atEnd || nextUpper) {
          var sentence = buf.trim();
          if (sentence) parts.push(sentence);
          buf = "";
          i = k - 1;
        } else {
          i = j - 1;
        }
      }
    }
    var tail = buf.trim();
    if (tail) parts.push(tail);
    return parts;
  }

  function currentDoc() {
    for (var i = 0; i < state.docs.length; i++) if (state.docs[i].id === state.currentId) return state.docs[i];
    return null;
  }

  function persistDocs() {
    save(STORE.docs, state.docs);
    save(STORE.current, state.currentId);
  }

  function ensureSample() {
    var hasSample = state.docs.some(function (d) { return d.sample; });
    if (!hasSample) {
      state.docs.unshift({
        id: "sample",
        sample: true,
        title: SAMPLE_TITLE_IS,
        text: SAMPLE_TEXT,
        index: 0,
        updated: Date.now()
      });
    }
    if (!state.currentId || !currentDoc()) state.currentId = state.docs[0].id;
  }

  function titleFor(doc) {
    if (doc && doc.sample) return t("sampleName");
    return (doc && doc.title) || t("untitled");
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang === "en" ? "en" : "is";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key === "readAloud" && (el.id === "playBtn" || el.id === "readAloudTop")) return;
      el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    $("langIs").setAttribute("aria-pressed", state.lang === "is" ? "true" : "false");
    $("langEn").setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
    $("langIs").classList.toggle("active", state.lang === "is");
    $("langEn").classList.toggle("active", state.lang === "en");
    updatePlayLabels();
    renderReader();
    renderDocs();
    renderTonePanel();
    renderVoiceButtons();
    updateVoiceNote();
    if (!$("summaryCard").hidden) renderSummary();
    if (isMobile()) $("mobileTip").hidden = false;
  }

  function applyScale() {
    document.documentElement.style.setProperty("--scale", String(state.scale));
  }

  function applySpeedButtons() {
    document.querySelectorAll(".speed-btn").forEach(function (btn) {
      var on = Number(btn.getAttribute("data-speed")) === Number(state.speed);
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function renderReader() {
    var doc = currentDoc();
    if (!doc) return;
    state.sentences = splitSentences(doc.text);
    if (state.index >= state.sentences.length) state.index = Math.max(0, state.sentences.length - 1);
    $("docTitle").textContent = titleFor(doc);
    var box = $("sentences");
    box.innerHTML = "";
    state.sentences.forEach(function (sentence, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sentence" + (i === state.index ? " current" : "");
      b.textContent = sentence;
      b.setAttribute("data-index", String(i));
      bindSentenceHold(b, i);
      box.appendChild(b);
    });
    updatePosition();
    var current = box.querySelector(".sentence.current");
    if (current && state.speaking) current.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function updatePosition() {
    var total = state.sentences.length;
    var n = total ? state.index + 1 : 0;
    $("positionMeta").textContent = t("sentenceOf").replace("{n}", String(n)).replace("{total}", String(total));
  }

  function highlight() {
    var nodes = $("sentences").querySelectorAll(".sentence");
    nodes.forEach(function (node, i) { node.classList.toggle("current", i === state.index); });
    updatePosition();
    var current = $("sentences").querySelector(".sentence.current");
    if (current) current.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function rememberIndex() {
    var doc = currentDoc();
    if (!doc) return;
    doc.index = state.index;
    doc.updated = Date.now();
    persistDocs();
  }

  function updatePlayLabels() {
    var label = t("readAloud");
    if (state.loadingVoice && state.speaking && !state.paused) label = t("loadingVoice");
    else if (state.speaking && !state.paused) label = t("pause");
    else if (state.paused) label = t("resume");
    $("playBtn").textContent = label;
    if (state.loadingVoice && state.speaking && !state.paused) $("readAloudTop").textContent = t("loadingVoice");
    else $("readAloudTop").textContent = state.speaking && !state.paused ? t("pause") : t("readAloud");
  }

  function voices() {
    if (!window.speechSynthesis) return [];
    return window.speechSynthesis.getVoices() || [];
  }

  function isIcelandicVoice(v) {
    var lang = (v.lang || "").toLowerCase().replace("_", "-");
    var name = (v.name || "").toLowerCase();
    return lang.indexOf("is") === 0 || name.indexOf("iceland") !== -1 || name.indexOf("íslensk") !== -1 || name.indexOf("dóra") !== -1 || name.indexOf("dora") !== -1;
  }

  function fillVoices() {
    // Kept so the device voice list can load in the background for the silent fallback.
    updateVoiceNote();
  }

  function deviceVoice() {
    var list = voices();
    if (!list.length) return null;
    var want = state.lang === "en" ? "en" : "is";
    var match = list.find(function (v) {
      var lang = (v.lang || "").toLowerCase().replace("_", "-");
      return want === "is" ? isIcelandicVoice(v) : lang.indexOf("en") === 0;
    });
    return match || null;
  }

  function updateVoiceNote() {
    var note = $("voiceNote");
    if (!note) return;
    note.hidden = false;
    if (!ttsBase()) note.textContent = t("neuralWaiting");
    else if (state.ttsDown) note.textContent = t("neuralDown");
    else note.textContent = t("neuralReady");
  }

  function stopSpeech(resetPause) {
    state.speakToken++;
    state.speaking = false;
    if (resetPause !== false) state.paused = false;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    stopAudio();
    state.usingAudio = false;
    state.loadingVoice = false;
    updatePlayLabels();
  }

  function speakFrom(index) {
    if (!state.sentences.length) return;
    if (!neuralActive() && !window.speechSynthesis) return;
    state.index = Math.max(0, Math.min(index, state.sentences.length - 1));
    state.speaking = true;
    state.paused = false;
    state.loadingVoice = neuralActive();
    var token = ++state.speakToken;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    stopAudio();
    updatePlayLabels();
    highlight();
    rememberIndex();
    if (neuralActive()) speakNeural(token);
    else speakDevice(token);
  }

  function speakCurrent(token) {
    if (neuralActive()) speakNeural(token);
    else speakDevice(token);
  }

  function speakDevice(token) {
    if (token !== state.speakToken) return;
    if (state.index >= state.sentences.length) {
      state.speaking = false;
      state.paused = false;
      updatePlayLabels();
      return;
    }
    var utter = new SpeechSynthesisUtterance(applyPronunciations(state.sentences[state.index]));
    var voice = deviceVoice();
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang || (state.lang === "en" ? "en-US" : "is-IS");
    } else {
      utter.lang = state.lang === "en" ? "en-US" : "is-IS";
    }
    utter.rate = Number(state.speed) || 1;
    utter.onend = function () {
      if (token !== state.speakToken || state.paused) return;
      if (state.index < state.sentences.length - 1) {
        state.index++;
        highlight();
        rememberIndex();
        speakCurrent(token);
      } else {
        state.speaking = false;
        state.paused = false;
        rememberIndex();
        updatePlayLabels();
      }
    };
    utter.onerror = function () {
      if (token !== state.speakToken) return;
      state.speaking = false;
      updatePlayLabels();
    };
    if (!window.speechSynthesis) {
      state.speaking = false;
      updatePlayLabels();
      return;
    }
    window.speechSynthesis.speak(utter);
  }

  function togglePlay() {
    unlockAudio();
    if (state.speaking && !state.paused && state.usingAudio) {
      var a = getAudio();
      // If the sentence audio is already playing, pause it in place; otherwise (still loading) stop and restart the sentence on resume.
      if (!a.paused && a.currentTime > 0 && !a.ended) {
        state.paused = true;
        state.speaking = false;
        state.audioPausedInPlace = true;
        try { a.pause(); } catch (e) {}
      } else {
        state.audioPausedInPlace = false;
        state.paused = true;
        state.speaking = false;
        state.speakToken++;
        stopAudio();
      }
      rememberIndex();
      updatePlayLabels();
      return;
    }
    if (state.paused && state.usingAudio && state.audioPausedInPlace && neuralActive()) {
      state.paused = false;
      state.speaking = true;
      state.audioPausedInPlace = false;
      updatePlayLabels();
      var pr = getAudio().play();
      if (pr && pr.catch) pr.catch(function () { speakFrom(state.index); });
      return;
    }
    if (state.speaking && !state.paused) {
      state.paused = true;
      state.speaking = false;
      state.speakToken++;
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      rememberIndex();
      updatePlayLabels();
      return;
    }
    speakFrom(state.index);
  }

  function jumpTo(i, andSpeak) {
    state.index = i;
    highlight();
    rememberIndex();
    if (andSpeak) speakFrom(i);
  }

  function setDocument(title, text, opts) {
    opts = opts || {};
    var doc = {
      id: uid(),
      title: title || t("untitled"),
      text: String(text || "").trim(),
      index: 0,
      updated: Date.now()
    };
    state.docs.unshift(doc);
    state.currentId = doc.id;
    state.index = 0;
    persistDocs();
    stopSpeech();
    renderReader();
    renderDocs();
    $("readerCard").scrollIntoView({ behavior: "smooth", block: "start" });
    renderTonePanel();
    if (opts.speak) speakFrom(0);
  }

  function openDoc(id, speak) {
    var doc = state.docs.find(function (d) { return d.id === id; });
    if (!doc) return;
    stopSpeech();
    state.currentId = id;
    state.index = doc.index || 0;
    persistDocs();
    renderReader();
    renderDocs();
    $("readerCard").scrollIntoView({ behavior: "smooth", block: "start" });
    renderTonePanel();
    if (speak) speakFrom(state.index);
  }

  function renderDocs() {
    var list = $("docList");
    list.innerHTML = "";
    if (!state.docs.length) {
      list.textContent = t("emptyDocs");
      return;
    }
    state.docs.forEach(function (doc) {
      var item = document.createElement("article");
      item.className = "doc-item";
      var info = document.createElement("div");
      var h = document.createElement("h3");
      h.textContent = titleFor(doc);
      var meta = document.createElement("p");
      meta.className = "meta";
      var count = splitSentences(doc.text).length;
      var at = Math.min((doc.index || 0) + 1, Math.max(count, 1));
      meta.textContent = t("sentenceOf").replace("{n}", String(at)).replace("{total}", String(count));
      var preview = document.createElement("p");
      preview.textContent = (doc.text || "").replace(/\s+/g, " ").slice(0, 140);
      info.appendChild(h);
      info.appendChild(meta);
      info.appendChild(preview);
      var actions = document.createElement("div");
      actions.className = "doc-actions";
      var open = document.createElement("button");
      open.type = "button";
      open.className = "btn soft";
      open.textContent = (doc.index || 0) > 0 ? t("continueReading") : t("open");
      open.addEventListener("click", function () { openDoc(doc.id, false); });
      var read = document.createElement("button");
      read.type = "button";
      read.className = "btn primary";
      read.textContent = t("read");
      read.addEventListener("click", function () { openDoc(doc.id, true); });
      actions.appendChild(open);
      actions.appendChild(read);
      if (!doc.sample) {
        var del = document.createElement("button");
        del.type = "button";
        del.className = "btn ghost";
        del.textContent = t("remove");
        del.addEventListener("click", function () {
          if (!window.confirm(t("confirmDelete"))) return;
          state.docs = state.docs.filter(function (d) { return d.id !== doc.id; });
          if (state.currentId === doc.id) {
            state.currentId = state.docs[0] ? state.docs[0].id : null;
            state.index = currentDoc() ? (currentDoc().index || 0) : 0;
          }
          persistDocs();
          renderReader();
          renderDocs();
        });
        actions.appendChild(del);
      }
      item.appendChild(info);
      item.appendChild(actions);
      list.appendChild(item);
    });
  }

  function unique(arr) {
    var seen = {};
    var out = [];
    arr.forEach(function (x) {
      var key = x.toLowerCase();
      if (!seen[key]) { seen[key] = true; out.push(x); }
    });
    return out;
  }

  function extractSummary(text) {
    var dates = [];
    var months = "janúar|febrúar|mars|apríl|maí|júní|júlí|ágúst|september|október|nóvember|desember|january|february|march|april|may|june|july|august|september|october|november|december";
    var dateRe = new RegExp("\\b\\d{1,2}\\.\\s*(?:" + months + ")(?:\\s+\\d{4})?\\b", "gi");
    var numDate = /\b\d{1,2}[.\/]\d{1,2}[.\/]\d{2,4}\b/g;
    var weekday = /\b(?:mánudaginn|þriðjudaginn|miðvikudaginn|fimmtudaginn|föstudaginn|laugardaginn|sunnudaginn|mánudagur|þriðjudagur)\b[^.\n]{0,40}/gi;
    var m;
    while ((m = dateRe.exec(text))) dates.push(m[0].trim());
    while ((m = numDate.exec(text))) dates.push(m[0].trim());
    var times = text.match(/\bkl(?:ukkan)?\.?\s*\d{1,2}[:.]\d{2}\b/gi) || [];
    dates = dates.concat(times);

    var amounts = [];
    var amountRe = /\b\d{1,3}(?:\.\d{3})+(?:,\d+)?\s*(?:krónur|kr\.|ISK)?\b|\b\d+(?:,\d+)?\s*(?:krónur|kr\.|ISK)\b/gi;
    while ((m = amountRe.exec(text))) amounts.push(m[0].trim());

    var contacts = [];
    var emailRe = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
    var linkRe = /https?:\/\/[^\s)]+/gi;
    var phoneRe = /(?:\+354[\s-]?)?\b\d{3}[\s-]?\d{4}\b/g;
    while ((m = emailRe.exec(text))) contacts.push(m[0]);
    while ((m = linkRe.exec(text))) contacts.push(m[0]);
    while ((m = phoneRe.exec(text))) contacts.push(m[0]);

    var actionWords = /(vinsamlegast|staðfest|greið|gjalddag|frestur|fyrir\s+\d|mæting|skrái|skráð|skráning|sendu|sendið|hafið samband|mundu|þarf að|þarft að|deadline|please|confirm|\bpay\b|\bdue\b)/i;
    var actions = splitSentences(text).filter(function (s) { return actionWords.test(s); });

    return {
      dates: unique(dates),
      amounts: unique(amounts),
      contacts: unique(contacts),
      actions: unique(actions)
    };
  }

  function renderSummary() {
    var doc = currentDoc();
    var body = $("summaryBody");
    body.innerHTML = "";
    if (!doc) return;
    var sum = extractSummary(doc.text);
    [["dates", sum.dates], ["amounts", sum.amounts], ["contacts", sum.contacts], ["actions", sum.actions]].forEach(function (pair) {
      var group = document.createElement("div");
      group.className = "summary-group";
      var h = document.createElement("h3");
      h.textContent = t(pair[0]);
      group.appendChild(h);
      var ul = document.createElement("ul");
      if (!pair[1].length) {
        var li = document.createElement("li");
        li.textContent = t("noneFound");
        ul.appendChild(li);
      } else {
        pair[1].forEach(function (item) {
          var li = document.createElement("li");
          li.textContent = item;
          ul.appendChild(li);
        });
      }
      group.appendChild(ul);
      body.appendChild(group);
    });
    $("summaryCard").hidden = false;
    $("summaryCard").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function setProgress(show, text, ratio) {
    $("progressWrap").hidden = !show;
    $("progressText").textContent = text || "";
    $("progressBar").style.width = Math.round(Math.max(0, Math.min(1, ratio || 0)) * 100) + "%";
  }

  function isMobile() {
    var ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod|Android/i.test(ua)) return true;
    if (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) return true;
    return false;
  }

  function canShareScreen() {
    return !isMobile() && navigator.mediaDevices && typeof navigator.mediaDevices.getDisplayMedia === "function";
  }

  async function ocrImage(source) {
    if (!window.Tesseract) throw new Error("lib");
    setProgress(true, t("readingImage"), 0.05);
    var result = await window.Tesseract.recognize(source, "isl+eng", {
      logger: function (m) {
        if (m && m.status === "recognizing text") setProgress(true, t("readingImage") + " " + Math.round((m.progress || 0) * 100) + "%", m.progress || 0);
        else if (m && m.progress != null) setProgress(true, t("readingImage"), m.progress);
      }
    });
    var text = (result && result.data && result.data.text) ? result.data.text.trim() : "";
    setProgress(false);
    return text;
  }

  async function readPdf(file) {
    if (!window.pdfjsLib) throw new Error("lib");
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    var data = await file.arrayBuffer();
    var pdf = await window.pdfjsLib.getDocument({ data: data }).promise;
    var chunks = [];
    for (var p = 1; p <= pdf.numPages; p++) {
      var page = await pdf.getPage(p);
      var content = await page.getTextContent();
      var line = content.items.map(function (it) { return it.str; }).join(" ");
      chunks.push(line);
    }
    var text = chunks.join("\n").replace(/[ \t]+/g, " ").trim();
    if (text.replace(/\s/g, "").length > 20) return text;
    var ocrParts = [];
    for (var n = 1; n <= pdf.numPages; n++) {
      var pg = await pdf.getPage(n);
      var viewport = pg.getViewport({ scale: 2 });
      var canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await pg.render({ canvasContext: canvas.getContext("2d"), viewport: viewport }).promise;
      ocrParts.push(await ocrImage(canvas));
    }
    return ocrParts.join("\n").trim();
  }

  async function readDocx(file) {
    if (!window.mammoth) throw new Error("lib");
    var buf = await file.arrayBuffer();
    var result = await window.mammoth.extractRawText({ arrayBuffer: buf });
    return (result.value || "").trim();
  }

  async function handleDocumentFile(file) {
    if (!file) return;
    var name = file.name || t("untitled");
    var lower = name.toLowerCase();
    setProgress(true, t("readingFile"), 0.15);
    try {
      var text = "";
      if (file.type.indexOf("image/") === 0 || /\.(png|jpe?g|webp|gif|heic|bmp)$/i.test(lower)) {
        text = await ocrImage(file);
      } else if (lower.endsWith(".pdf") || file.type === "application/pdf") {
        text = await readPdf(file);
      } else if (lower.endsWith(".docx")) {
        text = await readDocx(file);
      } else if (lower.endsWith(".txt") || file.type.indexOf("text/") === 0) {
        text = await file.text();
      } else {
        setProgress(false);
        alert(t("unsupported"));
        return;
      }
      setProgress(false);
      if (!text || !text.trim()) { alert(t("noText")); return; }
      setDocument(name.replace(/\.[^.]+$/, ""), text, { speak: true });
    } catch (err) {
      setProgress(false);
      alert(err && err.message === "lib" ? t("libMissing") : t("noText"));
    }
  }

  async function handlePhoto(file, speak) {
    if (!file) return;
    try {
      var text = await ocrImage(file);
      if (!text) { alert(t("noText")); return; }
      setDocument(file.name ? file.name.replace(/\.[^.]+$/, "") : t("photoTitle"), text, { speak: speak !== false });
    } catch (err) {
      setProgress(false);
      alert(err && err.message === "lib" ? t("libMissing") : t("noText"));
    }
  }

  function stopShare() {
    if (state.stream) {
      state.stream.getTracks().forEach(function (tr) { tr.stop(); });
      state.stream = null;
    }
    var video = $("screenVideo");
    video.srcObject = null;
    $("screenPanel").hidden = true;
    $("screenStatus").textContent = t("shareStopped");
  }

  async function startShare() {
    $("screenStatus").textContent = t("shareStarting");
    $("screenPanel").hidden = false;
    try {
      var stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      state.stream = stream;
      var video = $("screenVideo");
      video.srcObject = stream;
      await video.play();
      $("screenStatus").textContent = t("shareReady");
      stream.getVideoTracks()[0].addEventListener("ended", function () { stopShare(); });
    } catch (err) {
      $("screenStatus").textContent = t("shareDenied");
    }
  }

  async function captureScreen() {
    var video = $("screenVideo");
    if (!state.stream || !video.videoWidth) {
      $("screenStatus").textContent = t("shareReady");
      return;
    }
    var canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    try {
      var text = await ocrImage(canvas);
      if (!text) { alert(t("noText")); return; }
      setDocument(state.lang === "en" ? "Screen" : "Skjár", text, { speak: true });
    } catch (err) {
      setProgress(false);
      alert(err && err.message === "lib" ? t("libMissing") : t("noText"));
    }
  }

  function onScreenButton() {
    if (canShareScreen()) {
      if (state.stream) {
        $("screenPanel").hidden = false;
        captureScreen();
      } else {
        startShare();
      }
    } else {
      $("screenPhoto").click();
    }
  }

  function bindDrop(label, input, handler) {
    ["dragenter", "dragover"].forEach(function (ev) {
      label.addEventListener(ev, function (e) { e.preventDefault(); label.classList.add("over"); });
    });
    ["dragleave", "drop"].forEach(function (ev) {
      label.addEventListener(ev, function (e) { e.preventDefault(); label.classList.remove("over"); });
    });
    label.addEventListener("drop", function (e) {
      var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handler(file);
    });
    input.addEventListener("change", function () {
      var file = input.files && input.files[0];
      if (file) handler(file);
      input.value = "";
    });
  }


  var PRON_KEY = "lestramenni_pronunciations";
  var pronSentenceIndex = 0;
  var pronPreviewAudio = null;

  function loadPronRules() {
    var raw = load(PRON_KEY, []);
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (r) { return r && typeof r.from === "string" && typeof r.to === "string" && r.from.trim(); });
  }

  function savePronRules(rules) {
    save(PRON_KEY, rules);
  }

  function applyPronunciations(text, extra) {
    var rules = loadPronRules().concat(extra || []);
    rules.sort(function (a, b) { return String(b.from).length - String(a.from).length; });
    var out = String(text || "");
    rules.forEach(function (rule) {
      var from = String(rule.from || "");
      if (!from) return;
      out = out.split(from).join(String(rule.to || ""));
    });
    return out;
  }

  function upsertPronRule(from, to) {
    from = String(from || "").trim();
    to = String(to || "").trim();
    if (!from || !to) return;
    var rules = loadPronRules().filter(function (r) { return r.from !== from; });
    rules.push({ from: from, to: to });
    savePronRules(rules);
  }

  function clearTtsCache() {
    Object.keys(ttsCache).forEach(function (key) {
      var pr = ttsCache[key];
      if (pr && pr.then) pr.then(function (url) { try { URL.revokeObjectURL(url); } catch (e) {} }).catch(function () {});
    });
    ttsCache = {};
    ttsOrder = [];
  }

  function renderPronRules() {
    var list = $("pronRuleList");
    if (!list) return;
    var rules = loadPronRules();
    list.innerHTML = "";
    if (!rules.length) {
      var empty = document.createElement("p");
      empty.className = "hint";
      empty.textContent = t("pronEmpty");
      list.appendChild(empty);
      return;
    }
    rules.forEach(function (rule, i) {
      var row = document.createElement("div");
      row.className = "pron-rule";
      var label = document.createElement("span");
      label.textContent = rule.from + " → " + rule.to;
      var del = document.createElement("button");
      del.type = "button";
      del.className = "btn ghost";
      del.textContent = t("pronDelete");
      del.addEventListener("click", function () {
        var next = loadPronRules().filter(function (_, idx) { return idx !== i; });
        savePronRules(next);
        clearTtsCache();
        renderPronRules();
      });
      row.appendChild(label);
      row.appendChild(del);
      list.appendChild(row);
    });
  }

  function pauseForCorrection() {
    state.speakToken++;
    state.speaking = false;
    state.paused = true;
    state.loadingVoice = false;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    stopAudio();
    updatePlayLabels();
  }

  function openPronunciation(index) {
    if (!state.sentences.length) return;
    pronSentenceIndex = Math.max(0, Math.min(index, state.sentences.length - 1));
    state.index = pronSentenceIndex;
    highlight();
    rememberIndex();
    pauseForCorrection();
    var sentence = state.sentences[pronSentenceIndex] || "";
    $("pronSentence").textContent = sentence;
    $("pronFrom").value = "";
    $("pronTo").value = "";
    $("pronReadout").value = applyPronunciations(sentence);
    renderPronRules();
    $("pronModal").hidden = false;
    document.body.classList.add("modal-open");
    $("pronFrom").focus();
  }

  function closePronunciation() {
    $("pronModal").hidden = true;
    document.body.classList.remove("modal-open");
    if (pronPreviewAudio) {
      try { pronPreviewAudio.pause(); } catch (e) {}
    }
  }

  function draftPronunciation() {
    var sentence = state.sentences[pronSentenceIndex] || "";
    var readout = ($("pronReadout").value || "").trim();
    var from = ($("pronFrom").value || "").trim();
    var to = ($("pronTo").value || "").trim();
    var extra = [];
    if (from && to) extra.push({ from: from, to: to });
    if (readout && readout !== sentence) return applyPronunciations(readout, extra);
    return applyPronunciations(sentence, extra);
  }

  function previewPronunciation() {
    unlockAudio();
    var text = draftPronunciation();
    if (!text) return;
    if (neuralActive()) {
      var voice = currentNeuralVoice();
      var rate = Math.max(0.7, Math.min(1.4, Number(state.speed) || 1));
      fetchChunk(text, voice, rate).then(function (url) {
        if (!pronPreviewAudio) pronPreviewAudio = new Audio();
        pronPreviewAudio.src = url;
        var pr = pronPreviewAudio.play();
        if (pr && pr.catch) pr.catch(function () {});
      }).catch(function () {});
      return;
    }
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(text);
    var voice = deviceVoice();
    if (voice) utter.voice = voice;
    utter.lang = state.lang === "en" ? "en-US" : "is-IS";
    utter.rate = Number(state.speed) || 1;
    window.speechSynthesis.speak(utter);
  }

  function savePronunciationAndResume() {
    var sentence = state.sentences[pronSentenceIndex] || "";
    var readout = ($("pronReadout").value || "").trim();
    var from = ($("pronFrom").value || "").trim();
    var to = ($("pronTo").value || "").trim();
    if (from && to) upsertPronRule(from, to);
    if (readout && readout !== sentence && readout !== applyPronunciations(sentence)) {
      upsertPronRule(sentence, readout);
    }
    logToneFeedback("pronunciation");
    clearTtsCache();
    closePronunciation();
    state.index = pronSentenceIndex;
    speakFrom(state.index);
  }

  function bindSentenceHold(btn, i) {
    var timer = null;
    var held = false;
    function clearHold() {
      if (timer) clearTimeout(timer);
      timer = null;
    }
    btn.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      held = false;
      clearHold();
      timer = setTimeout(function () {
        held = true;
        openPronunciation(i);
      }, 450);
    });
    btn.addEventListener("pointerup", clearHold);
    btn.addEventListener("pointercancel", clearHold);
    btn.addEventListener("pointerleave", clearHold);
    btn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    btn.addEventListener("click", function (e) {
      if (held) {
        e.preventDefault();
        e.stopPropagation();
        held = false;
        return;
      }
      jumpTo(i, true);
    });
  }


  var TONE_LOG_KEY = "lestramenni_tone_feedback";
  var STYLE_IDS = ["friendly", "informal", "formal"];

  function detectTone(text) {
    var s = String(text || "").toLowerCase();
    var formal = 0;
    var friendly = 0;
    var formalTerms = ["samningur", "samningi", "samnings", "reikningur", "reikningi", "reglugerð", "tilboð", "contract", "invoice", "legal", "útboð", "skilmálar", "banki", "bank", "rsk"];
    var friendlyTerms = ["kæra", "kæri", "góðan daginn", "bestu kveðjur", "takk", "dear", "thanks", "hope you", "kveðja", "elsku"];
    formalTerms.forEach(function (term) { if (s.indexOf(term) !== -1) formal += 2; });
    friendlyTerms.forEach(function (term) { if (s.indexOf(term) !== -1) friendly += 2; });
    if (/(^|[^a-záðéíóúýþæö])(kr\.|kt\.|lög)([^a-záðéíóúýþæö]|$)/i.test(s)) formal += 2;
    if (/(^|[^a-záðéíóúýþæö])hæ([^a-záðéíóúýþæö]|$)/i.test(s)) friendly += 1;
    var lines = String(text || "").split(/\n/).filter(function (line) { return line.trim(); });
    var listLines = lines.filter(function (line) { return /^\s*([-*•]|\d+[.)])\s+/.test(line); }).length;
    if (formal > friendly && formal > 0) return "formal";
    if (friendly > 0) return "friendly";
    if (listLines >= 2 || String(text || "").trim().length < 220) return "informal";
    return "informal";
  }

  function clampStep(n) {
    n = Math.round(Number(n) || 0);
    return Math.max(-2, Math.min(2, n));
  }

  function ensureTone(doc) {
    if (!doc) return;
    if (!doc.autoStyle || STYLE_IDS.indexOf(doc.autoStyle) === -1) doc.autoStyle = detectTone(doc.text);
    if (!doc.style || STYLE_IDS.indexOf(doc.style) === -1) doc.style = doc.autoStyle;
    doc.softness = clampStep(doc.softness);
    doc.emphasis = clampStep(doc.emphasis);
    doc.energy = clampStep(doc.energy);
  }

  function currentTone() {
    var doc = currentDoc();
    ensureTone(doc);
    return {
      style: doc && doc.style ? doc.style : "friendly",
      softness: doc ? clampStep(doc.softness) : 0,
      emphasis: doc ? clampStep(doc.emphasis) : 0,
      energy: doc ? clampStep(doc.energy) : 0,
      autoStyle: doc && doc.autoStyle ? doc.autoStyle : "friendly"
    };
  }

  function toneKey() {
    var tone = currentTone();
    return tone.style + "|" + tone.softness + "|" + tone.emphasis + "|" + tone.energy;
  }

  function styleLabel(id) {
    if (id === "formal") return t("styleFormal");
    if (id === "informal") return t("styleInformal");
    return t("styleFriendly");
  }

  function renderTonePanel() {
    var doc = currentDoc();
    ensureTone(doc);
    var tone = currentTone();
    var badge = $("toneBadge");
    if (badge) badge.textContent = t("autoPrefix") + ": " + styleLabel(tone.autoStyle);
    document.querySelectorAll("[data-style-choice]").forEach(function (btn) {
      var on = btn.getAttribute("data-style-choice") === tone.style;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if ($("softnessValue")) $("softnessValue").textContent = String(tone.softness);
    if ($("emphasisValue")) $("emphasisValue").textContent = String(tone.emphasis);
    if ($("energyValue")) $("energyValue").textContent = String(tone.energy);
  }

  function logToneFeedback(kind) {
    var doc = currentDoc();
    ensureTone(doc);
    var tone = currentTone();
    var voice = "";
    try { voice = currentNeuralVoice(); } catch (e) { voice = ""; }
    var text = doc && doc.text ? String(doc.text) : "";
    var rows = load(TONE_LOG_KEY, []);
    if (!Array.isArray(rows)) rows = [];
    rows.push({
      timestamp: new Date().toISOString(),
      kind: kind || "adjust",
      lang: state.lang === "en" ? "en" : "is",
      voice: voice,
      autoStyle: tone.autoStyle,
      chosenStyle: tone.style,
      softness: tone.softness,
      emphasis: tone.emphasis,
      energy: tone.energy,
      textLength: text.length,
      sampleExcerpt: text.slice(0, 160)
    });
    if (rows.length > 400) rows = rows.slice(rows.length - 400);
    save(TONE_LOG_KEY, rows);
  }

  function restartIfReading() {
    if (state.speaking || state.paused) speakFrom(state.index);
  }

  function chooseStyle(style) {
    var doc = currentDoc();
    if (!doc || STYLE_IDS.indexOf(style) === -1) return;
    ensureTone(doc);
    if (doc.style === style) return;
    doc.style = style;
    doc.updated = Date.now();
    persistDocs();
    renderTonePanel();
    logToneFeedback("style");
    restartIfReading();
  }

  function nudgeTone(field, delta) {
    var doc = currentDoc();
    if (!doc) return;
    ensureTone(doc);
    var next = clampStep((doc[field] || 0) + delta);
    if (next === doc[field]) return;
    doc[field] = next;
    doc.updated = Date.now();
    persistDocs();
    renderTonePanel();
    logToneFeedback(field);
    restartIfReading();
  }

  function exportTrainingData() {
    var rows = load(TONE_LOG_KEY, []);
    if (!Array.isArray(rows)) rows = [];
    var blob = new Blob([JSON.stringify(rows, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "lestramenni_tone_feedback.json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 800);
  }

  function init() {
    state.lang = load(STORE.lang, "is") === "en" ? "en" : "is";
    state.scale = Number(load(STORE.scale, 1)) || 1;
    state.speed = Number(load(STORE.speed, 1)) || 1;
    var savedIs = load(STORE.neuralIs, "is-IS-GudrunNeural");
    var savedEn = load(STORE.neuralEn, "en-US-AvaNeural");
    state.neural.is = NEURAL_VOICES.is.some(function (v) { return v.id === savedIs; }) ? savedIs : "is-IS-GudrunNeural";
    state.neural.en = NEURAL_VOICES.en.some(function (v) { return v.id === savedEn; }) ? savedEn : "en-US-AvaNeural";
    state.docs = load(STORE.docs, []) || [];
    if (!Array.isArray(state.docs)) state.docs = [];
    state.currentId = load(STORE.current, null);
    ensureSample();
    var doc = currentDoc();
    state.index = doc ? (doc.index || 0) : 0;
    persistDocs();

    applyScale();
    applySpeedButtons();
    if (isMobile()) $("mobileTip").hidden = false;
    applyLanguage();
    renderVoiceButtons();
    fillVoices();
    prewarmTts();
    if (window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = fillVoices;
    }

    $("langIs").addEventListener("click", function () { state.lang = "is"; save(STORE.lang, "is"); applyLanguage(); });
    $("langEn").addEventListener("click", function () { state.lang = "en"; save(STORE.lang, "en"); applyLanguage(); });
    $("fontDown").addEventListener("click", function () {
      state.scale = Math.max(0.85, Math.round((state.scale - 0.1) * 100) / 100);
      save(STORE.scale, state.scale);
      applyScale();
    });
    $("fontUp").addEventListener("click", function () {
      state.scale = Math.min(1.8, Math.round((state.scale + 0.1) * 100) / 100);
      save(STORE.scale, state.scale);
      applyScale();
    });

    $("readAloudTop").addEventListener("click", togglePlay);
    $("playBtn").addEventListener("click", togglePlay);
    $("stopBtn").addEventListener("click", function () { stopSpeech(); rememberIndex(); });
    $("fixPronBtn").addEventListener("click", function () { openPronunciation(state.index); });
    document.querySelectorAll("[data-style-choice]").forEach(function (btn) {
      btn.addEventListener("click", function () { chooseStyle(btn.getAttribute("data-style-choice")); });
    });
    $("softnessDown").addEventListener("click", function () { nudgeTone("softness", -1); });
    $("softnessUp").addEventListener("click", function () { nudgeTone("softness", 1); });
    $("emphasisDown").addEventListener("click", function () { nudgeTone("emphasis", -1); });
    $("emphasisUp").addEventListener("click", function () { nudgeTone("emphasis", 1); });
    $("energyDown").addEventListener("click", function () { nudgeTone("energy", -1); });
    $("energyUp").addEventListener("click", function () { nudgeTone("energy", 1); });
    $("exportTrainingBtn").addEventListener("click", exportTrainingData);
    renderTonePanel();
    $("pronPreviewBtn").addEventListener("click", previewPronunciation);
    $("pronSaveBtn").addEventListener("click", savePronunciationAndResume);
    $("pronCancelBtn").addEventListener("click", closePronunciation);
    $("pronModal").addEventListener("click", function (e) {
      if (e.target === $("pronModal")) closePronunciation();
    });
    $("restartBtn").addEventListener("click", function () { speakFrom(0); });
    $("prevBtn").addEventListener("click", function () { jumpTo(Math.max(0, state.index - 1), state.speaking || state.paused); });
    $("nextBtn").addEventListener("click", function () { jumpTo(Math.min(state.sentences.length - 1, state.index + 1), state.speaking || state.paused); });
    $("summarizeTop").addEventListener("click", renderSummary);
    $("screenBtn").addEventListener("click", onScreenButton);
    $("readScreenNow").addEventListener("click", captureScreen);
    $("stopShare").addEventListener("click", stopShare);

    document.querySelectorAll(".speed-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.speed = Number(btn.getAttribute("data-speed"));
        save(STORE.speed, state.speed);
        applySpeedButtons();
        if (state.speaking) speakFrom(state.index);
      });
    });
    ["voiceBtnA", "voiceBtnB"].forEach(function (id) {
      $(id).addEventListener("click", function () {
        unlockAudio();
        chooseNeural($(id).getAttribute("data-voice"));
      });
    });
    ["readAloudTop", "playBtn"].forEach(function (id) {
      $(id).addEventListener("pointerdown", unlockAudio);
    });

    $("usePaste").addEventListener("click", function () {
      var text = $("pasteArea").value.trim();
      if (!text) { alert(t("pastedEmpty")); return; }
      setDocument((splitSentences(text)[0] || t("untitled")).slice(0, 60), text, { speak: false });
    });
    $("pasteClip").addEventListener("click", async function () {
      try {
        var text = await navigator.clipboard.readText();
        if (text) $("pasteArea").value = text;
      } catch (e) {
        $("pasteArea").focus();
      }
    });

    bindDrop($("dropDoc"), $("docFile"), handleDocumentFile);
    bindDrop($("dropPhoto"), $("photoFile"), function (file) { handlePhoto(file, true); });
    $("screenPhoto").addEventListener("change", function () {
      var file = $("screenPhoto").files && $("screenPhoto").files[0];
      if (file) handlePhoto(file, true);
      $("screenPhoto").value = "";
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
