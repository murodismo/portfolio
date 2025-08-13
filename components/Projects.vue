<template>
  <div class="container projects-wrapper">
    <h1 class="projects-title">Projects</h1>
    <div class="projects" id="projects">
      <div v-for="(item, index) in projects" :key="index" class="book">
        <div class="content">
          <h2>{{ item.name }}</h2>
          <div class="tech-list">
            <img 
              v-for="(tech, i) in item.technologies" 
              :key="i" 
              :src="techLogos[tech]" 
              :alt="tech" 
              class="tech-logo"
              width="28"
              height="28"
            />
          </div>
          <a :href="item.link" target="_blank" class="visit-btn">
            <GlobalButton>Visit</GlobalButton>
          </a>
        </div>
        <div class="cover">
          <img :src="item.img" width="350" height="250">
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import GlobalButton from './shared/GlobalButton.vue';
import { ref } from 'vue';

const techLogos: Record<string, string> = {
  html: "./html.png",
  css: "./css.png",
  js: "./js.png",
  vue: "./vue.png",
  nodejs: "./nodejs.png",
  expressjs: "./express.png",
  nestjs: "./nestjs.png",
  nextjs: "./nextjs.png",
  nuxtjs: "./nuxtjs.png",
  bootstrap: "./bootstrap.png",
  react: "./react.png",
  tailwindcss: "./tailwindcss.png",
  mongodb: "./mongodb.png",
  postgresql: "./postgresql.png",
  rabbitmq: "./rabbitmq.png",
};

const projects = ref([
  {
    name: "Car Shop backend",
    technologies: ["expressjs", "mongodb"],
    img: "https://t3.ftcdn.net/jpg/02/99/13/40/360_F_299134059_j7cI3ZKP7wLpbiZ7RKrr6MrANfVntlHT.jpg",
    link: "https://github.com/murodismo/car_shop"
  },
  {
    name: "Fullstack Chat app",
    technologies: ["react", "tailwindcss", "expressjs", "mongodb"],
    img: "https://cdn-ru.bitrix24.ru/b20341500/landing/c8e/c8ec18dc46bcac8a05187a26b684ff53/logo_text_1x.png",
    link: "https://github.com/murodismo/chat_app"
  },
  {
    name: "Device shop backend",
    technologies: ["nestjs", "mongodb"],
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBe7NVV58iccTEt7Pb05xANpECvGPAtuH9cQ&s",
    link: "https://github.com/murodismo/device_shop"
  },
  {
    name: "Block chain backend",
    technologies: ["nestjs", "mongodb"],
    img: "https://img.freepik.com/premium-vector/blockchain-logo-design_611243-62.jpg",
    link: "https://github.com/murodismo/block_chain"
  }
]);
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');

.projects-wrapper {
  min-height: 85vh;
  padding: 6rem 1rem;
  font-family: 'Poppins', sans-serif;
  color: #fff;
}

.projects {
  scroll-margin-top: 250px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 40px 120px;
}

.projects-title {
  font-size: 50px;
  text-align: center;
  margin-bottom: 50px;
}

.book {
  position: relative;
  border-radius: 10px;
  width: 100%;
  max-width: 350px;
  height: 250px;
  background-color: #222;
  box-shadow: 1px 1px 12px #000;
  transform: preserve-3d;
  perspective: 2000px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  padding: 10px;
  margin: 0 auto;
}

.content {
  text-align: center;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin: 10px 0;
}

.cover {
  top: 0;
  position: absolute;
  background-color: white;
  width: 100%;
  height: 100%;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.5s;
  transform-origin: 0;
  box-shadow: 1px 1px 12px #000;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.book:hover .cover {
  transform: rotatey(-90deg);
}

.cover img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.visit-btn {
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 768px) {
  .projects-wrapper {
    padding: 4rem 1rem;
  }
  .projects {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .projects-title {
    font-size: 40px;
  }
  .book {
    width: 320px;
    height: 200px;
  }
  .cover img {
    height: 100%;
  }
}
</style>
