<script setup>
const loading = useState('loading', () => false)
</script>

<template>
  <div class="wrapper" id="hero">
    <Loading v-if="loading" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');

body {
   background: linear-gradient(-45deg, #1e1e1e, #444, #222, #555);
  background-size: 400% 400%;
  animation: gradientBG 10s ease infinite;
}


@keyframes gradientBG {
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
}
* {
  color: #fff;
  margin: 0;
  padding: 0;
  font-family: 'Poppins', sans-serif;
}

a,
link {
  text-decoration: none;
}

ul,
ol,
li {
  list-style: none;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}
.contact-us-btn {
  padding: 10px;
  transition: 0.3s;
}
</style>