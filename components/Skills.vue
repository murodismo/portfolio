<script setup lang="ts">
const skills = [
  {
    id: 1,
    name: "HTML",
    logo: "./html.png",
    level: "5/5"
  },
  {
    id: 2,
    name: "CSS",
    logo: "./css.png",
    level: "4/5"
  },
  {
    id: 3,
    name: "JavaScript",
    logo: "./js.png",
    level: "4/5"
  },
  {
    id: 4,
    name: "Node.js",
    logo: "./nodejs.png",
    level: "3/5"
  },
  {
    id: 5,
    name: "Express.js",
    logo: "./express.png",
    level: "4/5"
  },
  {
    id: 6,
    name: "Nest.js",
    logo: "./nestjs.png",
    level: "4/5"
  },
  {
    id:7,
    name: "Next.js",
    logo: "./nextjs.png",
    level: "4/5"
  },
  {
    id:8,
    name: "Nuxt.js",
    logo: "./nuxtjs.png",
    level: "4/5"
  },
  {
    id:9,
    name: "Vue.js",
    logo: "./vue.png",
    level: "3/5"
  },
  {
    id:10,
    name: "React.js",
    logo: "./react.png",
    level: "4/5"
  },
  {
    id:11,
    name: "Bootstrap",
    logo: "./bootstrap.png",
    level: "4/5"
  },
  {
    id:12,
    name: "Tailwind Css",
    logo: "./tailwindcss.png",
    level: "4/5"
  },
  {
    id:13,
    name: "Mongodb",
    logo: "./mongodb.png",
    level: "5/5"
  },
  {
    id:14,
    name: "Postgresql",
    logo: "./postgresql.png",
    level: "5/5"
  },

  {
    id:15,
    name: "RabbitMQ",
    logo: "./rabbitmq.png",
    level: "3/5"
  },
]
</script>
<template >
  <div class="wrapper">

    <div class="skills container" id="skills">
      <h2 class="title">My Skills</h2>
      <div class="skills-grid">
        <div v-for="skill in skills" :key="skill.id" class="skill-card">
          <img :src="skill.logo" :alt="skill.name" class="skill-logo" />
          <h3 class="skill-name">{{ skill.name }}</h3>
          <div class="skill-level">
            <span v-for="n in 5" :key="n" class="star" :class="{ filled: n <= parseInt(skill.level) }">★</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wrapper{
  min-height: 85vh;
  padding-bottom: 50px;
}
.skills {
  padding: 2rem 1rem;
  scroll-margin-top: 200px;
  background-color: #333;
  color: #fff;
  text-align: center;
  border-radius: 12px;
}

.title {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: #fff;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1.5rem;
}

.skill-card {
  background-color: #444;
  border-radius: 10px;
  padding: 1rem;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.skill-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.6);
}

.skill-logo {
  width: 50px;
  height: 50px;
  object-fit: contain;
  margin-bottom: 0.5rem;
}

.skill-name {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  color: #fff;
}

.skill-level .star {
  color: #888;
  font-size: 1rem;
  margin: 0 1px;
}

.skill-level .star.filled {
  color: #ffc107;
}

/* Logo sekin aylanish */
@keyframes slowRotate {
  0% { transform: rotateY(0deg); }
  100% { transform: rotateY(360deg); }
}

/* Yulduzlar porlashi */
@keyframes starPulse {
  0%, 100% { color: #ffc107; transform: scale(1); }
  50% { color: #ffeb3b; transform: scale(1.2); }
}

/* Yorug‘lik chiziq */
@keyframes shineLoop {
  0% { left: -100%; }
  100% { left: 150%; }
}

/* Card umumiy stil */
.skill-card {
  background-color: #444;
  border-radius: 10px;
  padding: 1rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
  overflow: hidden;
  position: relative;
  transition: transform 0.3s ease;
}

/* Hoverda ozgina kattalashadi */
.skill-card:hover {
  transform: scale(1.05);
}

/* Logo doimiy aylanish */
.skill-logo {
  width: 50px;
  height: 50px;
  object-fit: contain;
  margin-bottom: 0.5rem;
  animation: slowRotate 8s linear infinite;
}

/* Yulduzlar doimiy porlab turadi */
.skill-level .star.filled {
  animation: starPulse 1.5s ease-in-out infinite;
}

/* Yulduzlar ketma-ket porlashi uchun delay */
.skill-level .star:nth-child(1) { animation-delay: 0s; }
.skill-level .star:nth-child(2) { animation-delay: 0.3s; }
.skill-level .star:nth-child(3) { animation-delay: 0.6s; }
.skill-level .star:nth-child(4) { animation-delay: 0.9s; }
.skill-level .star:nth-child(5) { animation-delay: 1.2s; }

/* Yorug‘lik chiziq doimiy harakati */
.skill-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,0.2), transparent);
  transform: skewX(-20deg);
  animation: shineLoop 3s ease-in-out infinite;
}


</style>
