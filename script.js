  // Mock users
    const mockUsers = [
      { email: "test@example.com", password: "12345" },
      { email: "user@example.com", password: "password" }
    ];

    // DOM Elements
    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    const passwordToggle = document.getElementById("passwordToggle");
    const loginButton = document.getElementById("loginButton");
    const msgDiv = document.getElementById("loginMessage");
    const rememberMe = document.getElementById("rememberMe");

    // Check if there's a saved email for "remember me"
    document.addEventListener('DOMContentLoaded', function() {
      const savedEmail = localStorage.getItem('rememberedEmail');
      if (savedEmail) {
        emailInput.value = savedEmail;
        rememberMe.checked = true;
      }
    });

    // Toggle password visibility
    passwordToggle.addEventListener('click', function() {
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        passwordToggle.textContent = 'Hide';
      } else {
        passwordInput.type = 'password';
        passwordToggle.textContent = 'Show';
      }
    });

    // Form submission
    loginForm.addEventListener("submit", function(e) {
      e.preventDefault();
      
      // Show loading state
      loginButton.classList.add('loading');
      msgDiv.className = '';
      msgDiv.textContent = '';
      
      const email = emailInput.value.trim();
      const password = passwordInput.value.trim();
      
      // Simulate network delay
      setTimeout(() => {
        const user = mockUsers.find(u => u.email === email && u.password === password);

        if (user) {
          // Save session in localStorage
          localStorage.setItem("loggedInUser", email);
          localStorage.setItem("sessionStart", Date.now());
          
          // Save email if "remember me" is checked
          if (rememberMe.checked) {
            localStorage.setItem('rememberedEmail', email);
          } else {
            localStorage.removeItem('rememberedEmail');
          }
          
          // Show success message
          msgDiv.textContent = "Login successful! Redirecting...";
          msgDiv.className = "success";
          
          // Redirect after a brief delay
          setTimeout(() => {
            window.location.href = "profile.html";
          }, 1000);
        } else {
          msgDiv.textContent = "Invalid email or password. Please try again.";
          msgDiv.className = "error";
          loginButton.classList.remove('loading');
        }
      }, 800);
    });

    // Basic form validation
    emailInput.addEventListener('input', validateForm);
    passwordInput.addEventListener('input', validateForm);
    
    function validateForm() {
      const emailValid = emailInput.value.trim() !== '';
      const passwordValid = passwordInput.value.trim() !== '';
      
      if (emailValid && passwordValid) {
        loginButton.disabled = false;
      } else {
        loginButton.disabled = true;
      }
    }
    
    // Initialize form validation
    validateForm();