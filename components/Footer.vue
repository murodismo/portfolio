<template>
  <footer class="footer">
    <div class="footer-container">
      <!-- Copyright and message -->
      <div class="footer-content">
        <p class="footer-text">Built with 💙 by Murod Ismoilov</p>
        <p class="footer-copyright">&copy; {{ new Date().getFullYear() }} All rights reserved.</p>
      </div>


      <!-- Social media links -->
      <div class="social-links">
        <!-- Telegram -->
        <a href="https://t.me/murod_programmer" target="_blank" rel="noopener noreferrer" class="social-link">
          <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" alt="Telegram logo"
            width="40" height="40">
        </a>

        <!-- LinkedIn -->
        <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" class="social-link">
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" alt="LinkedIn logo"
            width="40" height="40">
        </a>

        <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" class="social-link">
          <img src="https://static.vecteezy.com/system/resources/previews/016/716/465/non_2x/gmail-icon-free-png.png"
            alt="LinkedIn logo" width="40" height="40">
        </a>


        <!-- Gmail text link with copy -->
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const copyEmail = () => {
  const email = "murodismo0609@gmail.com";
  navigator.clipboard.writeText(email).then(() => {
    alert("Email copied to clipboard!");
  });
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');

.footer {
  /* background-color: #333; */
  color: #fff;
  font-family: 'Poppins', sans-serif;
  padding: 3rem 2rem;
  text-align: center;
}

.footer-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.footer-content {
  margin-bottom: 2rem;
}

.footer-text,
.footer-copyright {
  font-size: 1rem;
  margin: 0.5rem 0;
}

.social-links {
  display: flex;
  gap: 20px;
  align-items: center;
  justify-content: center;
}



/* Media queries */
@media (min-width: 768px) {
  .footer-container {
    flex-direction: row;
    justify-content: space-between;
  }

  .footer-content {
    text-align: left;
    margin-bottom: 0;
  }
}

.social-links-container {
  display: grid;
  gap: 10px;
}
</style>
