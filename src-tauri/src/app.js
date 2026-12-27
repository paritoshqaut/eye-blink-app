const leftEye = document.getElementById('left-eye');
const rightEye = document.getElementById('right-eye');
const statusText = document.getElementById('status-text');

// Set to 1 for real time; set to 60 for fast testing (2 mins becomes 2 secs)
const SPEED_MULTIPLIER = 60;

const ONE_HOUR = 60 * 60 * 1000;
const FOUR_HOURS = 4 * 60 * 60 * 1000;
const TWO_MINS = 2 * 60 * 1000;
const THREE_MINS = 3 * 60 * 1000;
const BLINK_DURATION = 220;

const appStartTime = Date.now();
let lastBlinkTime = Date.now();
let currentState = 'PHASE_1';

function closeEyes() {
  leftEye.classList.add('closed');
  rightEye.classList.add('closed');
}

function openEyes() {
  leftEye.classList.remove('closed');
  rightEye.classList.remove('closed');
}

function triggerBlink() {
  closeEyes();
  setTimeout(() => {
    if (currentState !== 'SLEEP') {
      openEyes();
    }
  }, BLINK_DURATION);
}

function checkSchedule() {
  const now = Date.now();
  const elapsed = (now - appStartTime) * SPEED_MULTIPLIER;
  const sinceLastBlink = (now - lastBlinkTime) * SPEED_MULTIPLIER;

  if (elapsed < ONE_HOUR) {
    currentState = 'PHASE_1';
    statusText.textContent = 'Phase 1: Blinking every 2 minutes';

    if (sinceLastBlink >= TWO_MINS) {
      triggerBlink();
      lastBlinkTime = now;
    }
  } else if (elapsed < ONE_HOUR + FOUR_HOURS) {
    if (currentState !== 'SLEEP') {
      currentState = 'SLEEP';
      closeEyes();
      statusText.textContent = 'Sleeping for 4 hours...';
    }
  } else {
    if (currentState === 'SLEEP') {
      currentState = 'PHASE_2';
      openEyes();
      lastBlinkTime = now;
    }
    statusText.textContent = 'Phase 2: Blinking every 3 minutes';

    if (sinceLastBlink >= THREE_MINS) {
      triggerBlink();
      lastBlinkTime = now;
    }
  }
}

// Perform one quick blink 1 second after opening so you can verify it works
setTimeout(triggerBlink, 1000);

setInterval(checkSchedule, 250);
checkSchedule();