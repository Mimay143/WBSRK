document.addEventListener("DOMContentLoaded", () => {
  const registerBtn = document.querySelector(".btn-register");
  const loginBtn = document.querySelector(".btn-login");

  registerBtn.addEventListener("click", () => {
    window.location.href = "register/register.html";
  });

  loginBtn.addEventListener("click", () => {
    window.location.href = "login/login.html";
  });
});

// REGISTER
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Save to localStorage (simple example)
    localStorage.setItem("user_" + username, password);
    alert("Registration successful!");
    window.location.href = "login.html";
  });
}

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    const storedPassword = localStorage.getItem("user_" + username);
    if (storedPassword && storedPassword === password) {
      alert("Login successful!");
      // Redirect to dashboard or homepage
      window.location.href = "../index.html";
    } else {
      alert("Invalid username or password!");
    }
  });
}

document.querySelector('.search-bar button').addEventListener('click', () => {
  const query = document.querySelector('.search-bar input').value.trim();
  if (query) {
    alert(`You searched for: ${query}`);
  } else {
    alert('Please enter a search term.');
  }
});

window.addEventListener('load', () => {
  const aiContainer = document.getElementById('aiIcon');
  const aiButton = document.getElementById('aiButton');

  // Voice greeting
  const message = "Hello! Welcome to PENRO-Biliran Kiosk. How can I assist you today?";
  const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(message);
  utter.lang = 'en-US';
  utter.pitch = 1.2;
  utter.rate = 0.95;
  utter.volume = 1;

  function setFemaleVoiceAndSpeak() {
    const voices = synth.getVoices();
    const femaleVoice = voices.find(voice =>
      voice.name.toLowerCase().includes("female") ||
      voice.name.includes("Google US English") ||
      voice.name.includes("Jelisa") ||
      voice.name.includes("Microsoft Zira")
    );
    if (femaleVoice) {
      utter.voice = femaleVoice;
    }
    synth.speak(utter);
  }

  if (aiContainer && aiButton) {
    aiContainer.classList.add('show');

    // Trigger voice after voices load
    synth.onvoiceschanged = () => {
      setFemaleVoiceAndSpeak();
    };

    // Replay voice on click
    aiButton.addEventListener('click', () => {
      if (!synth.speaking) {
        setFemaleVoiceAndSpeak();
      }
    });
  }
});

// Search bar functionality
document.querySelector('.search-bar button').addEventListener('click', () => {
  const query = document.querySelector('.search-bar input').value.trim();
  if (query) {
    alert(`You searched for: ${query}`);
  } else {
    alert('Please enter a search term.');
  }
});

// Seasonal Virtual Keyboard Logic
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById('searchInput');
  const keyboard = document.getElementById('virtualKeyboard');
  const keyboardSnowCanvas = document.getElementById('keyboardSnowCanvas');
  const keys = keyboard.querySelectorAll('.key');

  // Check for Christmas season
  const now = new Date();
  const isChristmas = now.getMonth() === 11; 
  if (isChristmas) {
    keyboard.classList.add('christmas-keyboard', 'christmas-keyboard-bg');
    keyboardSnowCanvas.style.display = 'block'; 
    initKeyboardSnowfall(); 
  }

  // Function to initialize snowfall on keyboard
  function initKeyboardSnowfall() {
    const ctx = keyboardSnowCanvas.getContext('2d');
    keyboardSnowCanvas.width = keyboard.offsetWidth;
    keyboardSnowCanvas.height = keyboard.offsetHeight;

    let snowflakes = [];
    for (let i = 0; i < 20; i++) { 
      snowflakes.push({
        x: Math.random() * keyboardSnowCanvas.width,
        y: Math.random() * keyboardSnowCanvas.height,
        radius: Math.random() * 2 + 1,
        speed: Math.random() * 2 + 1
      });
    }

    function drawSnow() {
      ctx.clearRect(0, 0, keyboardSnowCanvas.width, keyboardSnowCanvas.height);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'; 
      snowflakes.forEach(flake => {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
        flake.y += flake.speed;
        if (flake.y > keyboardSnowCanvas.height) flake.y = 0;
      });
      if (keyboard.style.display !== 'none') {
        requestAnimationFrame(drawSnow);
      }
    }
    drawSnow();
  }

  // Show keyboard on input focus
  searchInput.addEventListener('focus', () => {
    keyboard.style.display = 'block';
    if (isChristmas) {
      keyboardSnowCanvas.width = keyboard.offsetWidth; 
      keyboardSnowCanvas.height = keyboard.offsetHeight;
    }
  });

  searchInput.addEventListener('blur', () => {
    setTimeout(() => {
      if (!keyboard.matches(':hover')) {
        keyboard.style.display = 'none';
      }
    }, 150);
  });

  // Handle key presses
  keys.forEach(key => {
    key.addEventListener('click', () => {
      const keyValue = key.getAttribute('data-key');
      const start = searchInput.selectionStart;
      const end = searchInput.selectionEnd;
      const text = searchInput.value;

      if (keyValue === 'Backspace') {
        searchInput.value = text.slice(0, start - 1) + text.slice(end);
        searchInput.selectionStart = searchInput.selectionEnd = start - 1;
      } else if (keyValue === 'Enter') {
        // Trigger search on enter
        document.querySelector('.search-bar button').click();
        keyboard.style.display = 'none';
      } else {
        searchInput.value = text.slice(0, start) + keyValue + text.slice(end);
        searchInput.selectionStart = searchInput.selectionEnd = start + keyValue.length;
      }
      searchInput.focus();
    });
  });

  document.addEventListener('click', (e) => {
    if (!keyboard.contains(e.target) && e.target !== searchInput) {
      keyboard.style.display = 'none';
    }
  });
});
