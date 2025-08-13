<template>
  <div class="hero">
    <!-- Minimalist Code Rain Background -->
    <div class="code-background">
      <span v-for="n in 50" :key="n" class="code-symbol">#</span>
    </div>

    <!-- Main Content -->
    <div class="hero-content">
      <h1 class="hero-title">
        <span class="typewriter-text">{{ currentText }}</span>
        <span class="cursor" :class="{ 'typing': isTyping }"></span>
      </h1>
      <p class="hero-subtitle">
        Hi, I’m Murod. I write code, break stuff, and then fix it.
        Sometimes it works. Sometimes it’s magic.
      </p>
    </div>

    <!-- Stylish Scroll Down Indicator -->
    <a href="#about" class="scroll-down">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 18L12 6M12 18L18 12M12 18L6 12" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </a>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const phrases = ['Hi There', 'I\'m Murod', 'I build with code'];
const currentPhraseIndex = ref(0);
const currentText = ref('');
const isTyping = ref(true);
let phraseTimer = null;
const typingSpeed = 100;
const deletingSpeed = 50;
const phrasePause = 1500;
const deletePause = 500;

const typeWriter = () => {
  const currentPhrase = phrases[currentPhraseIndex.value];
  if (isTyping.value) {
    if (currentText.value.length < currentPhrase.length) {
      currentText.value += currentPhrase.charAt(currentText.value.length);
      phraseTimer = setTimeout(typeWriter, typingSpeed);
    } else {
      isTyping.value = false;
      phraseTimer = setTimeout(typeWriter, phrasePause);
    }
  } else {
    if (currentText.value.length > 0) {
      currentText.value = currentText.value.slice(0, -1);
      phraseTimer = setTimeout(typeWriter, deletingSpeed);
    } else {
      isTyping.value = true;
      currentPhraseIndex.value = (currentPhraseIndex.value + 1) % phrases.length;
      phraseTimer = setTimeout(typeWriter, deletePause);
    }
  }
};

onMounted(() => {
  typeWriter();
});

onUnmounted(() => {
  clearTimeout(phraseTimer);
});
</script>

<style scoped>
/* Main hero section styles */
.hero {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  font-family: 'Poppins', sans-serif;
  color: #fff;
  padding: 2rem;
  box-sizing: border-box;
}

/* Minimalist Code Rain Background */
.code-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.code-symbol {
  position: absolute;
  top: -10%; /* Start above the viewport */
  font-size: 1rem;
  opacity: 0;
  color: #fff;
  animation: code-fall 8s linear infinite;
}

/* Generate unique positions and delays for each symbol */
.code-symbol:nth-child(1) { left: 5%; animation-delay: 0.5s; }
.code-symbol:nth-child(2) { left: 15%; animation-delay: 1.2s; }
.code-symbol:nth-child(3) { left: 25%; animation-delay: 2.1s; }
.code-symbol:nth-child(4) { left: 35%; animation-delay: 3s; }
.code-symbol:nth-child(5) { left: 45%; animation-delay: 4.5s; }
/* ...and so on for all 50 spans, to make a dense, random pattern */
.code-symbol:nth-child(6) { left: 55%; animation-delay: 2.7s; }
.code-symbol:nth-child(7) { left: 65%; animation-delay: 1.8s; }
.code-symbol:nth-child(8) { left: 75%; animation-delay: 3.9s; }
.code-symbol:nth-child(9) { left: 85%; animation-delay: 0.8s; }
.code-symbol:nth-child(10) { left: 95%; animation-delay: 5.2s; }
/* Duplicating and randomizing for visual density */
.code-symbol:nth-child(11) { left: 2%; animation-delay: 6s; }
.code-symbol:nth-child(12) { left: 12%; animation-delay: 4.8s; }
.code-symbol:nth-child(13) { left: 22%; animation-delay: 7s; }
.code-symbol:nth-child(14) { left: 32%; animation-delay: 3.5s; }
.code-symbol:nth-child(15) { left: 42%; animation-delay: 6.8s; }
.code-symbol:nth-child(16) { left: 52%; animation-delay: 2.5s; }
.code-symbol:nth-child(17) { left: 62%; animation-delay: 4.2s; }
.code-symbol:nth-child(18) { left: 72%; animation-delay: 5.8s; }
.code-symbol:nth-child(19) { left: 82%; animation-delay: 1s; }
.code-symbol:nth-child(20) { left: 92%; animation-delay: 7.5s; }
/* Continuing the pattern */
.code-symbol:nth-child(21) { left: 8%; animation-delay: 1.5s; }
.code-symbol:nth-child(22) { left: 18%; animation-delay: 2.8s; }
.code-symbol:nth-child(23) { left: 28%; animation-delay: 4s; }
.code-symbol:nth-child(24) { left: 38%; animation-delay: 5.5s; }
.code-symbol:nth-child(25) { left: 48%; animation-delay: 0.2s; }
.code-symbol:nth-child(26) { left: 58%; animation-delay: 2s; }
.code-symbol:nth-child(27) { left: 68%; animation-delay: 3.3s; }
.code-symbol:nth-child(28) { left: 78%; animation-delay: 6.5s; }
.code-symbol:nth-child(29) { left: 88%; animation-delay: 7.2s; }
.code-symbol:nth-child(30) { left: 98%; animation-delay: 4.9s; }
.code-symbol:nth-child(31) { left: 1%; animation-delay: 3.1s; }
.code-symbol:nth-child(32) { left: 11%; animation-delay: 6.2s; }
.code-symbol:nth-child(33) { left: 21%; animation-delay: 0.9s; }
.code-symbol:nth-child(34) { left: 31%; animation-delay: 5.1s; }
.code-symbol:nth-child(35) { left: 41%; animation-delay: 2.6s; }
.code-symbol:nth-child(36) { left: 51%; animation-delay: 4.4s; }
.code-symbol:nth-child(37) { left: 61%; animation-delay: 7.8s; }
.code-symbol:nth-child(38) { left: 71%; animation-delay: 1.6s; }
.code-symbol:nth-child(39) { left: 81%; animation-delay: 3.8s; }
.code-symbol:nth-child(40) { left: 91%; animation-delay: 6.9s; }
.code-symbol:nth-child(41) { left: 3%; animation-delay: 5.4s; }
.code-symbol:nth-child(42) { left: 13%; animation-delay: 7.1s; }
.code-symbol:nth-child(43) { left: 23%; animation-delay: 0.7s; }
.code-symbol:nth-child(44) { left: 33%; animation-delay: 2.9s; }
.code-symbol:nth-child(45) { left: 43%; animation-delay: 1.9s; }
.code-symbol:nth-child(46) { left: 53%; animation-delay: 4.7s; }
.code-symbol:nth-child(47) { left: 63%; animation-delay: 6.1s; }
.code-symbol:nth-child(48) { left: 73%; animation-delay: 0.4s; }
.code-symbol:nth-child(49) { left: 83%; animation-delay: 2.3s; }
.code-symbol:nth-child(50) { left: 93%; animation-delay: 5.6s; }

@keyframes code-fall {
  0% { transform: translateY(-10vh); opacity: 0; }
  10% { opacity: 1; }
  100% { transform: translateY(100vh); opacity: 0; }
}

/* Content layer over the background */
.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 900px;
  width: 100%;
}

.hero-title {
  font-size: clamp(2rem, 8vw, 4rem);
  font-weight: 700;
  min-height: 1.2em;
  letter-spacing: -2px;
  color: #fff;
}

.typewriter-text {
  font-weight: 100;
  letter-spacing: 0.1em;
}

.cursor {
  display: inline-block;
  width: 3px;
  height: 1.2em;
  background-color: #fff;
  vertical-align: middle;
  margin-left: 5px;
  animation: blink-cursor 1s infinite;
}

.cursor.typing {
  animation: none;
}

@keyframes blink-cursor {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.hero-subtitle {
  font-size: clamp(1rem, 3vw, 1.25rem);
  font-weight: 400;
  max-width: 600px;
  margin: 1rem auto 0;
  line-height: 1.5;
  color: #ccc;
}

/* Scroll-down indicator */
.scroll-down {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  animation: glow-bounce 2s infinite ease-in-out;
  cursor: pointer;
}

@keyframes glow-bounce {
  0%, 100% {
    transform: translateX(-50%) translateY(0);
    filter: drop-shadow(0 0 5px #fff);
  }
  50% {
    transform: translateX(-50%) translateY(-10px);
    filter: drop-shadow(0 0 15px #fff);
  }
}

/* Media queries for responsiveness */
@media (max-width: 768px) {
  .hero {
    height: auto;
    min-height: 100vh;
    padding: 1rem;
  }
  .hero-content {
    margin-top: 10vh;
  }
}
</style>
