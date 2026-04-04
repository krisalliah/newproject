// HINDI → CEBUANO
async function startHindi() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "hi-IN";

  recognition.onresult = async (event) => {
    const text = event.results[0][0].transcript;
    document.getElementById("original").innerText = text;

    const res = await fetch(`https://api.mymemory.translated.net/get?q=${text}&langpair=hi|ceb`);
    const data = await res.json();
    const translated = data.responseData.translatedText;

    document.getElementById("translated").innerText = translated;

    const speech = new SpeechSynthesisUtterance(translated);
    speech.lang = "ceb"; // Cebuano voice (may fallback)
    speechSynthesis.speak(speech);
  };

  recognition.start();
}

// CEBUANO → HINDI
async function startTagalog() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "ceb"; // Cebuano input

  recognition.onresult = async (event) => {
    const text = event.results[0][0].transcript;
    document.getElementById("original").innerText = text;

    const res = await fetch(`https://api.mymemory.translated.net/get?q=${text}&langpair=ceb|hi`);
    const data = await res.json();
    const translated = data.responseData.translatedText;

    document.getElementById("translated").innerText = translated;

    const speech = new SpeechSynthesisUtterance(translated);
    speech.lang = "hi-IN";
    speechSynthesis.speak(speech);
  };

  recognition.start();
}

let user = "";

function join() {
  const name = document.getElementById("username").value;

  if (!name) return alert("Enter your name");

  const room = Math.random().toString(36).substring(2,8);

  const link = window.location.origin + window.location.pathname + "?room=" + room;

  alert("Send this link to connect 💜:\n\n" + link);
}
