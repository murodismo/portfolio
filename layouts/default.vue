<template>
  <div>
    <!-- Header -->
    <header :class="['header', { 'scrolled': isScrolled }]">
      <div class="header-container">
        <!-- Logo -->
        <a href="#" class="header-title">Murod Ismoilov</a>

        <!-- Desktop Navigation -->
        <nav class="desktop-nav">
          <ul class="header-list">
            <li class="header-list-item" @click.prevent="scrollToId('hero')">
              <a href="#hero" class="nav-link">home</a>
            </li>
            <li class="header-list-item" @click.prevent="scrollToId('about')">
              <a href="#about" class="nav-link">about</a>
            </li>
            <li class="header-list-item" @click.prevent="scrollToId('skills')">
              <a href="#skills" class="nav-link">skills</a>
            </li>
            <li class="header-list-item" @click.prevent="scrollToId('projects')">
              <a href="#projects" class="nav-link">projects</a>
            </li>
          </ul>
        </nav>

        <!-- Contact Button -->
        <button class="contact-us-btn" @click.prevent="scrollToId('contact')">
          Contact me
        </button>

        <!-- Hamburger Menu Button for Mobile -->
        <button class="hamburger" :class="{ 'is-open': isMenuOpen }" @click="toggleMenu">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>
      </div>
    </header>

    <!-- Mobile Navigation Overlay -->
    <div :class="['mobile-menu', { 'is-open': isMenuOpen }]">
      <nav>
        <ul class="mobile-nav-list">
          <li @click="closeMenuAndScroll('hero')">home</li>
          <li @click="closeMenuAndScroll('about')">about</li>
          <li @click="closeMenuAndScroll('skills')">skills</li>
          <li @click="closeMenuAndScroll('projects')">projects</li>
          <li @click="closeMenuAndScroll('contact')" class="mobile-contact-btn" style="color: #333;">contact me</li>
        </ul>
      </nav>
    </div>

    <!-- This is where the rest of your page content will be rendered -->
    <slot />
    <div>
      <Footer/>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import Footer from '~/components/Footer.vue';

const isMenuOpen = ref(false);
const isScrolled = ref(false);

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

const closeMenuAndScroll = (id: string) => {
  isMenuOpen.value = false;
  scrollToId(id);
};

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
/* Importing a clean, modern font */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');

/* Main header styles */
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 20px 0;
  background-color: rgba(51, 51, 51, 0.8); /* Semi-transparent #333 */
  backdrop-filter: blur(8px); /* Glassmorphism blur effect */
  -webkit-backdrop-filter: blur(8px);
  z-index: 1000;
  transition: padding 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
  font-family: 'Poppins', sans-serif;
  color: #fff;
}

/* Header state on scroll */
.header.scrolled {
  padding: 10px 0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3), 0 0 10px #fff; /* A subtle glow effect */
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.header-title {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
  letter-spacing: 1px;
}

/* Desktop navigation and links */
.desktop-nav {
  display: block;
}

.header-list {
  display: flex;
  gap: 30px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav-link {
  position: relative;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  text-decoration: none;
  transition: color 0.3s ease-in-out;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 50%;
  width: 0;
  height: 2px;
  background-color: #fff;
  transition: width 0.3s ease-in-out, left 0.3s ease-in-out;
}

.nav-link:hover::after {
  width: 100%;
  left: 0;
}

/* Contact button */
.contact-us-btn {
  padding: 10px 20px;
  background-color: #fff;
  color: #333;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}

.contact-us-btn:hover {
  background-color: #eee;
  box-shadow: 0 0 10px #fff;
}

/* Hamburger menu for mobile */
.hamburger {
  display: none; /* Hidden by default on desktop */
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1001;
}

.hamburger .bar {
  display: block;
  width: 25px;
  height: 3px;
  margin: 5px auto;
  background-color: #fff;
  transition: all 0.3s ease-in-out;
}

.hamburger.is-open .bar:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}
.hamburger.is-open .bar:nth-child(2) {
  opacity: 0;
}
.hamburger.is-open .bar:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

/* Mobile menu overlay */
.mobile-menu {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #333;
  z-index: 999;
  display: flex;
  justify-content: center;
  align-items: center;
  transform: translateX(-100%);
  transition: transform 0.5s ease-in-out;
  opacity: 0;
}

.mobile-menu.is-open {
  transform: translateX(0);
  opacity: 1;
}

.mobile-nav-list {
  list-style: none;
  padding: 0;
  margin: 0;
  text-align: center;
}

.mobile-nav-list li {
  font-size: 2.5rem;
  font-weight: 600;
  color: #fff;
  cursor: pointer;
  padding: 1rem;
  transition: color 0.2s ease-in-out;
}

.mobile-nav-list li:hover {
  color: #ccc;
}

.mobile-contact-btn {
  margin-top: 2rem;
  padding: 10px 20px;
  background-color: #fff;
  color: #333;
  border-radius: 8px;
  display: inline-block;
  font-size: 1.5rem;
}

/* Media queries for responsiveness */
@media (max-width: 768px) {
  .desktop-nav, .contact-us-btn {
    display: none;
  }
  .hamburger {
    display: block;
  }
}

@media (min-width: 769px) {
  .mobile-menu {
    display: none;
  }
}
</style>
