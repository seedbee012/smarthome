const micBtn = document.getElementById('micBtn');
const ac = document.getElementById('ac');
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

    if (command.includes("turn on the ac")) {
      turnOnAC();
    } else if (command.includes("turn off the ac")) {
      turnOffAC();
    } else {
      statusText.textContent = "Unrecognized command ❓";
    }
  };
} else {
  alert("Speech Recognition not supported in this browser");
}

micBtn.addEventListener('click', () => {
  recognition.start();
  micBtn.textContent = "🎙️ Listening...";
  micBtn.style.background = "hotpink";
});

function turnOnAC() {
  ac.classList.add('on');
  statusText.textContent = "AC is ON ❄️";
  micBtn.textContent = "Stop Listening";
  micBtn.style.background = "cyan";
}

function turnOffAC() {
  ac.classList.remove('on');
  statusText.textContent = "AC is OFF ❌";
  micBtn.textContent = "Start Listening";
  micBtn.style.background = "cyan";
}
