const micBtn = document.getElementById('micBtn');
const bulb = document.getElementById('bulb');
const room = document.getElementById('room');
const statusText = document.getElementById('status');

let recognition;
if ('webkitSpeechRecognition' in window) {
  recognition = new webkitSpeechRecognition();
  recognition.continuous = false;
  recognition.lang = 'en-US';
  recognition.interimResults = false;

  recognition.onresult = function(event) {
    const command = event.results[0][0].transcript.toLowerCase();
    console.log('Heard:', command);

    if (command.includes("turn on the lights")) {
      turnOnLights();
    } else if (command.includes("turn off the lights")) {
      turnOffLights();
    } else {
      statusText.textContent = "Unrecognized command ❓";
    }
  };

  recognition.onerror = function() {
    statusText.textContent = "🎙️ Mic error — try again!";
  };
} else {
  alert("Speech Recognition not supported in this browser.");
}

micBtn.addEventListener('click', () => {
  recognition.start();
  micBtn.textContent = "🎧 Listening...";
  micBtn.style.background = "hotpink";
});

function turnOnLights() {
  bulb.classList.add('on');
  room.classList.add('lit');
  room.classList.remove('dark');
  statusText.textContent = "Lights are ON 💡";
  micBtn.textContent = "Start Listening";
  micBtn.style.background = "cyan";
}

function turnOffLights() {
  bulb.classList.remove('on');
  room.classList.remove('lit');
  room.classList.add('dark');
  statusText.textContent = "Lights are OFF 💡";
  micBtn.textContent = "Start Listening";
  micBtn.style.background = "cyan";
}
