<template>
  <div class="contact-form-container" :class="{ 'fade-in': isFadedIn }" id="contact">
    <div class="contact-card">
      <h2 class="contact-title">Get In Touch</h2>
      <p class="contact-subtitle">
        I'd love to hear from you. Please fill out the form below to send me a message.
      </p>

      <form @submit.prevent="sendMessage" class="contact-form">
        <div class="input-group">
          <label for="name" class="input-label">Your Name</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            required
            class="input-field"
            placeholder="John Doe"
          />
        </div>

        <div class="input-group">
          <label for="email" class="input-label">Your Email</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            class="input-field"
            placeholder="johndoe@example.com"
          />
        </div>

        <div class="input-group">
          <label for="message" class="input-label">Message</label>
          <textarea
            id="message"
            v-model="form.message"
            required
            class="input-field textarea-field"
            rows="5"
            placeholder="Hi, I'd like to talk about..."
          ></textarea>
        </div>

        <button type="submit" :disabled="isSending" class="submit-button">
          <span v-if="isSending">Sending...</span>
          <span v-else>Send Message</span>
        </button>

        <div v-if="messageStatus" class="message-status">
          <p v-if="messageStatus.type === 'success'" class="text-green-400">
            {{ messageStatus.text }}
          </p>
          <p v-else class="text-red-400">
            {{ messageStatus.text }}
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

// State for the form and UI
const form = ref({
  name: '',
  email: '',
  message: '',
});
const isSending = ref(false);
const messageStatus = ref(null);
const isFadedIn = ref(false);

// Function to handle form submission
const sendMessage = async () => {
  // Simple front-end validation
  if (!form.value.name || !form.value.email || !form.value.message) {
    messageStatus.value = {
      type: 'error',
      text: 'Please fill out all fields.',
    };
    return;
  }

  isSending.value = true;
  messageStatus.value = null;

  try {
    //
    // IMPORTANT: Replace the placeholders below with your actual EmailJS credentials.
    // Make sure to install the EmailJS library: `npm install @emailjs/browser`
    // Then import it at the top of your script: `import emailjs from '@emailjs/browser';`
    //
    const YOUR_USER_ID = 'YOUR_USER_ID';
    const YOUR_SERVICE_ID = 'YOUR_SERVICE_ID';
    const YOUR_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

    // Simulated API call with a delay to demonstrate the loading state
    await new Promise(resolve => setTimeout(resolve, 1500));

    // The actual EmailJS send code would look like this:
    /*
    await emailjs.send(YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, form.value, {
      publicKey: YOUR_USER_ID,
    });
    */

    messageStatus.value = {
      type: 'success',
      text: 'Message sent successfully! I will get back to you soon.',
    };
    // Clear the form after successful submission
    form.value.name = '';
    form.value.email = '';
    form.value.message = '';
  } catch (error) {
    console.error('EmailJS Error:', error);
    messageStatus.value = {
      type: 'error',
      text: 'Failed to send message. Please try again later.',
    };
  } finally {
    isSending.value = false;
  }
};

// Trigger the fade-in animation on component mount
onMounted(() => {
  setTimeout(() => {
    isFadedIn.value = true;
  }, 100);
});
</script>

<style scoped>
/* Color Palette */
:root {
  --bg-color: #2c2c2c;
  --card-bg-color: #3a3a3a;
  --text-color: #e0e0e0;
  --input-bg-color: #444;
  --input-border-color: #555;
  --primary-color: #4a90e2; /* A nice blue for the button */
  --primary-hover-color: #6aabf7;
}

.contact-form-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  background-color: var(--bg-color);
  color: var(--text-color);
  /* Initial state for fade-in animation */
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 1s ease-out, transform 1s ease-out;
}

.contact-form-container.fade-in {
  opacity: 1;
  transform: translateY(0);
}

.contact-card {
  max-width: 600px;
  width: 100%;
  padding: 3rem 2rem;
  background-color: var(--card-bg-color);
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
}

.contact-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  text-align: center;
}

.contact-subtitle {
  font-size: 1rem;
  margin-bottom: 2rem;
  text-align: center;
  color: #a0a0a0;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.input-group {
  display: flex;
  flex-direction: column;
}

.input-label {
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: #ccc;
}

.input-field {
  width: 100%;
  padding: 0.75rem;
  background-color: var(--input-bg-color);
  border: 1px solid var(--input-border-color);
  border-radius: 8px;
  color: var(--text-color);
  font-size: 1rem;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.input-field:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.5);
}

.textarea-field {
  resize: vertical;
}

.submit-button {
  width: 100%;
  padding: 0.9rem;
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  background-color: var(--primary-color);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}

.submit-button:not(:disabled):hover {
  background-color: var(--primary-hover-color);
  transform: translateY(-2px);
}

.submit-button:disabled {
  background-color: #555;
  cursor: not-allowed;
}

.message-status {
  margin-top: 1rem;
  text-align: center;
  font-weight: 500;
  font-size: 1rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .contact-card {
    padding: 2rem 1.5rem;
  }
  .contact-title {
    font-size: 2rem;
  }
}
</style>