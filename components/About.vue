

<template>
  <section class="about-section" id="about" >
    <div class="about-container">
      <h2 class="about-title">About Me</h2>
      <p class="about-text">
        I'm <strong>Murod Ismoilov</strong>, a passionate <strong>Full-Stack Developer</strong> from Uzbekistan. I currently work at <strong><a href="https://bizcom.uz" class="bizcom-link">Bizcom</a></strong> as a frontend developer, using <strong>Vue.js</strong> and <strong>Nuxt.js</strong>.<br /><br />

        Previously, I worked at <strong>Software Solution</strong> as a full-stack developer (March–June 2025), mostly focusing on backend development with <strong>NestJS</strong>.<br /><br />

        My curiosity extends to <em>cybersecurity</em> — after learning to build, I'm now eager to understand how systems break, too.<br /><br />

        I’ve completed backend training at <strong>Najot Ta’lim</strong> and frontend training at <strong>IT Park Xorazm</strong>. I was among the top 55 students juggling two courses at once, and I earned <strong>1st place</strong> in Najot Ta’lim's algorithm challenge.<br /><br />

        My strengths include <em>quick problem-solving</em>, <em>fast self-learning</em>, and constantly improving my <em>soft skills</em>.
      </p>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  background-color: inherit;
  color: #fff;
  padding: 60px 20px;
  height: 100vh;
}

.about-container {
  /* max-width: 800px;   */
  margin: 0 auto;
  text-align: center;
}

.bizcom-link:hover{
  border-bottom: 1px solid #fff;
}
.about-title {
  font-size: 2.5rem;
  margin-bottom: 30px;
  border-bottom: 2px solid #fff;
  display: inline-block;
  padding-bottom: 10px;
}

.about-text {
  font-size: 1.1rem;
  line-height: 1.8;
  text-align: justify;
}

/* 1. Typewriter effekt */
@keyframes typing {
  from { width: 0 }
  to { width: 100% }
}
@keyframes blink {
  50% { border-color: transparent }
}

/* 2. Fade-up */
@keyframes fadeUp {
  0% { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translateY(0); }
}

/* 3. Shimmer (porlash) */
@keyframes shimmer {
  0% { background-position: -200px 0; }
  100% { background-position: 200px 0; }
}

/* --- Asosiy style --- */
.about-section {
  background-color: inherit;
  color: #fff;
  padding: 60px 20px;
  height: 100vh;
  display: flex;
  align-items: center;
}

.about-container {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

/* Typewriter title */
.about-title {
  font-size: 2.5rem;
  margin-bottom: 30px;
  border-bottom: 2px solid #fff;
  display: inline-block;
  padding-bottom: 10px;
  white-space: nowrap;
  overflow: hidden;
  border-right: 3px solid #fff;
  width: 0;
  animation: typing 2s steps(20) forwards, blink 0.7s step-end infinite;
}

/* Text fade-up animatsiyasi */
.about-text {
  font-size: 1.1rem;
  line-height: 1.8;
  text-align: justify;
  opacity: 0;
  animation: fadeUp 1.2s ease forwards;
  animation-delay: 2.2s;
}

/* Ism va linklarga shimmer */
.about-text strong,
.about-text a {
  background: linear-gradient(90deg, #fff, #ffd700, #fff);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: shimmer 3s linear infinite;
}

/* Hoverda neon effekt */
.about-text strong:hover,
.about-text a:hover {
  text-shadow: 0 0 10px #ffd700, 0 0 20px #ffb300;
}

</style>
