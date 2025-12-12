const userToggle = document.getElementById("userToggle");
const doctorToggle = document.getElementById("doctorToggle");

const userRegisterForm = document.getElementById("userRegisterForm");
const doctorLoginForm = document.getElementById("doctorLoginForm");

const loginModal = document.getElementById("loginModal");
const userLoginBtn = document.getElementById("userLoginBtn");
const closeModal = document.getElementById("closeModal");

// Handle toggle USER/DOCTOR
userToggle.addEventListener("click", () => {
  userToggle.classList.add("active");
  doctorToggle.classList.remove("active");

  userRegisterForm.classList.remove("hidden");
  doctorLoginForm.classList.add("hidden");
});

doctorToggle.addEventListener("click", () => {
  doctorToggle.classList.add("active");
  userToggle.classList.remove("active");

  userRegisterForm.classList.add("hidden");
  doctorLoginForm.classList.remove("hidden");
});

// Open User Login Modal
userLoginBtn.addEventListener("click", () => {
  loginModal.classList.remove("hidden");
});

// Close Modal
closeModal.addEventListener("click", () => {
  loginModal.classList.add("hidden");
});

window.onclick = (e) => {
  if (e.target === loginModal) loginModal.classList.add("hidden");
};
