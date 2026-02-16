// Screen Navigation Controller
function showScreen(screenId) {
  // Stop all live logs
  Object.keys(logIntervals).forEach((id) => stopLiveLogs(id));

  // Hide all screens
  const allScreens = document.querySelectorAll(".screen");
  allScreens.forEach((screen) => {
    screen.classList.remove("active");
  });

  // Show selected screen
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add("active");

    // Animate progress bars for specific screens
    if (screenId === "takeover" || screenId === "loading") {
      animateProgressBar(targetScreen);
    }

    // Start live logs for screens with terminals
    if (screenId === "takeover" || screenId === "attacked") {
      startLiveLogs(screenId);
    }
  }
}

// Animate Progress Bar from 0% to 100%
function animateProgressBar(screenElement) {
  const progressFill = screenElement.querySelector(".progress-fill");
  const progressLabel = screenElement.querySelector(
    ".progress-label span:last-child",
  );
  const screenId = screenElement.id;

  if (progressFill) {
    // Reset to 0%
    progressFill.style.width = "0%";
    if (progressLabel) progressLabel.textContent = "0%";

    // Animate to 100%
    let progress = 0;
    const duration = 2000; // 2 seconds
    const interval = 20; // Update every 20ms
    const increment = 100 / (duration / interval);

    const timer = setInterval(() => {
      progress += increment;
      if (progress >= 100) {
        progress = 100;
        clearInterval(timer);

        // Auto-transition: Loading → Takeover when complete
        if (screenId === "loading") {
          setTimeout(() => {
            showScreen("takeover");
          }, 500); // Wait 0.5s after completion then switch
        }
      }

      progressFill.style.width = progress + "%";
      if (progressLabel) {
        progressLabel.textContent = Math.round(progress) + "%";
      }
    }, interval);
  }
}

// Live Terminal Logs - Random Messages
const systemLogs = [
  {
    type: "INFO",
    color: "neon-cyan",
    messages: [
      "Scanning network devices...",
      "Checking connection stability...",
      "Verifying protocol handshake...",
      "Monitoring network traffic...",
      "Analyzing device fingerprint...",
      "Updating connection parameters...",
      "Validating security certificates...",
      "Refreshing device registry...",
    ],
  },
  {
    type: "WARN",
    color: "neon-yellow",
    messages: [
      "High latency detected...",
      "Signal strength fluctuating...",
      "Competitor device detected nearby...",
      "Network congestion warning...",
      "Bandwidth usage: 87%...",
      "Connection quality degraded...",
    ],
  },
  {
    type: "EXEC",
    color: "neon-magenta",
    messages: [
      "Executing keep-alive protocol...",
      "Reinforcing connection...",
      "Optimizing data stream...",
      "Deploying security patches...",
      "Encrypting data packets...",
      "Establishing backup channel...",
    ],
  },
  {
    type: "SUCCESS",
    color: "neon-green",
    messages: [
      "Control maintained successfully!",
      "Connection stable at 100%",
      "Security layer active",
      "Full access confirmed",
      "Device control locked",
    ],
  },
];

const threatLogs = [
  {
    type: "ALERT",
    color: "neon-red",
    messages: [
      "Intrusion attempt detected!",
      "Hostile connection active!",
      "Security perimeter breached!",
      "Attack vector identified!",
      "Defense protocols failing!",
      "Critical vulnerability exposed!",
    ],
  },
  {
    type: "WARN",
    color: "neon-yellow",
    messages: [
      "Control stability declining...",
      "Connection challenged by hostile IP...",
      "Firewall under stress...",
      "System resources diverted...",
      "Access credentials being tested...",
      "Counter-attack imminent...",
    ],
  },
  {
    type: "CRITICAL",
    color: "neon-red",
    messages: [
      "Emergency: Control at risk!",
      "Hostile takeover in progress!",
      "Defense mechanisms compromised!",
      "Connection integrity failing!",
      "WARNING: Losing control!",
    ],
  },
  {
    type: "EXEC",
    color: "neon-magenta",
    messages: [
      "Attempting defensive measures...",
      "Deploying countermeasures...",
      "Rerouting through backup channel...",
      "Activating emergency protocols...",
    ],
  },
];

let logIntervals = {};

// Add Random Log to Terminal
function addRandomLog(terminalBody, logArray) {
  if (!terminalBody) return;

  // Pick random log type
  const logType = logArray[Math.floor(Math.random() * logArray.length)];
  const message =
    logType.messages[Math.floor(Math.random() * logType.messages.length)];

  // Get current time
  const now = new Date();
  const timestamp = now.toTimeString().split(" ")[0];

  // Create log element
  const p = document.createElement("p");
  p.innerHTML = `<span class="timestamp">[${timestamp}]</span> <span class="${logType.color}">${logType.type}:</span> ${message}`;

  // Add to terminal
  terminalBody.appendChild(p);

  // Remove old logs (keep last 8)
  while (terminalBody.children.length > 8) {
    terminalBody.removeChild(terminalBody.firstChild);
  }

  // Auto scroll to bottom
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

// Start Live Logs for a Screen
function startLiveLogs(screenId) {
  // Clear existing interval
  if (logIntervals[screenId]) {
    clearInterval(logIntervals[screenId]);
  }

  const screen = document.getElementById(screenId);
  if (!screen) return;

  const terminalBody = screen.querySelector(".terminal-body");
  if (!terminalBody) return;

  // Choose log type based on screen
  const logArray = screenId === "attacked" ? threatLogs : systemLogs;

  // Add initial log immediately
  addRandomLog(terminalBody, logArray);

  // Continue adding logs every 2-4 seconds
  logIntervals[screenId] = setInterval(
    () => {
      addRandomLog(terminalBody, logArray);
    },
    Math.random() * 2000 + 2000,
  ); // Random between 2-4 seconds
}

// Stop Live Logs
function stopLiveLogs(screenId) {
  if (logIntervals[screenId]) {
    clearInterval(logIntervals[screenId]);
    delete logIntervals[screenId];
  }
}

// Toggle Navigation Controls
function toggleNav() {
  const navControls = document.getElementById("navControls");
  if (navControls) {
    navControls.classList.toggle("hidden");
    console.log("Navigation controls toggled");
  }
}

// Simulate Video Streaming
function startStreaming() {
  const selectScreen = document.getElementById("select");
  if (!selectScreen) return;

  const playButton = selectScreen.querySelector(".play-button-overlay");
  const progressBar = selectScreen.querySelector(".progress-played");
  const controlBtn = selectScreen.querySelector(".control-btn");
  const timeDisplay = selectScreen.querySelector(".time-display");
  const castBtn = selectScreen.querySelector(".cast-btn");
  const statusValue = selectScreen.querySelector(
    ".info-row:nth-child(3) .value",
  );

  // Hide play button overlay
  if (playButton) {
    playButton.style.opacity = "0";
    playButton.style.pointerEvents = "none";
  }

  // Update button state
  if (castBtn) {
    castBtn.innerHTML =
      '<span class="btn-icon pulse">🔴</span> STREAMING LIVE...';
    castBtn.style.background = "linear-gradient(135deg, #f00, #ff0066)";
    castBtn.disabled = true;
  }

  // Update status
  if (statusValue) {
    statusValue.textContent = "LIVE ON TV";
    statusValue.classList.remove("neon-green");
    statusValue.classList.add("neon-red", "pulse");
  }

  // Animate progress bar
  let progress = 0;
  const duration = 222; // 3:42 = 222 seconds
  const videoDuration = "3:42";

  if (controlBtn) {
    controlBtn.textContent = "⏸"; // Change to pause
  }

  const streamInterval = setInterval(() => {
    progress += 1;

    if (progress >= duration) {
      clearInterval(streamInterval);
      progress = duration;

      // Video ended
      if (controlBtn) controlBtn.textContent = "▶";
      if (castBtn) {
        castBtn.innerHTML = '<span class="btn-icon">✓</span> STREAM COMPLETED';
        castBtn.style.background =
          "linear-gradient(135deg, var(--neon-green), var(--neon-cyan))";
      }
      if (statusValue) {
        statusValue.textContent = "COMPLETED";
        statusValue.classList.remove("neon-red", "pulse");
        statusValue.classList.add("neon-green");
      }
    }

    // Update progress bar
    if (progressBar) {
      const percentage = (progress / duration) * 100;
      progressBar.style.width = percentage + "%";
    }

    // Update time display
    if (timeDisplay) {
      const currentMin = Math.floor(progress / 60);
      const currentSec = progress % 60;
      const timeStr = `${currentMin}:${currentSec.toString().padStart(2, "0")}`;
      timeDisplay.textContent = `${timeStr} / ${videoDuration}`;
    }
  }, 1000); // Update every second

  console.log("🎬 Video streaming started!");
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  console.log("🎬 Cyberpunk TV Control War - Ready!");

  // Show first screen by default
  const firstScreen = document.querySelector(".screen");
  if (firstScreen) {
    firstScreen.classList.add("active");
    // Animate progress on first load if it's takeover screen
    if (firstScreen.id === "takeover") {
      animateProgressBar(firstScreen);
      startLiveLogs("takeover"); // Start live logs
    }
  }

  // Add keyboard shortcuts for easy navigation
  document.addEventListener("keydown", (e) => {
    switch (e.key) {
      case "1":
        showScreen("takeover");
        break;
      case "2":
        showScreen("select");
        break;
      case "3":
        showScreen("attacked");
        break;
      case "4":
        showScreen("loading");
        break;
      case "h":
      case "H":
        toggleNav();
        break;
    }
  });

  console.log("💡 Tip: Use number keys 1-4 for quick navigation!");
  console.log("💡 Tip: Press H to hide/show navigation controls!");
  console.log("💡 Tip: Live terminal logs are active!");
});
