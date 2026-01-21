const form = document.getElementById("registerForm")

const firstName = document.getElementById("firstName")
const lastName = document.getElementById("lastName")
const email = document.getElementById("email")
const age = document.getElementById("age")
const gender = document.getElementsByName("gender")
const country = document.getElementById("country")
const address = document.getElementById("address")

const firstNameError = document.getElementById("firstNameError")
const lastNameError = document.getElementById("lastNameError")
const emailError = document.getElementById("emailError")
const ageError = document.getElementById("ageError")
const genderError = document.getElementById("genderError")
const countryError = document.getElementById("countryError")
const addressError = document.getElementById("addressError")

firstName.addEventListener("input", () => {
  validateName(firstName, firstNameError)
})

lastName.addEventListener("input", () => {
  validateName(lastName, lastNameError)
})

form.addEventListener("submit", (e) => {
  e.preventDefault()

  let valid = true

  if (!validateName(firstName, firstNameError)) valid = false
  if (!validateName(lastName, lastNameError)) valid = false
  if (!validateEmail(email, emailError)) valid = false
  if (!validateAge(age, ageError)) valid = false
  if (!validateGender(gender, genderError)) valid = false
  if (!validateSelect(country, countryError)) valid = false
  if (!validateNotEmpty(address, addressError)) valid = false

  if (valid) {
    window.location.href = "thanks.html"
  }
})

function validateName(input, errorSpan) {
  const value = input.value.trim()
  if (value === "") {
    errorSpan.textContent = "Required"
    return false
  } else if (!/^[A-Za-z]{3,}$/.test(value)) {
    errorSpan.textContent = "At least 3 letters, no numbers"
    return false
  } else {
    errorSpan.textContent = ""
    return true
  }
}

function validateEmail(input, errorSpan) {
  const value = input.value.trim()
  const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/
  if (value === "") {
    errorSpan.textContent = "Required"
    return false
  } else if (!pattern.test(value)) {
    errorSpan.textContent = "Invalid email"
    return false
  } else {
    errorSpan.textContent = ""
    return true
  }
}

function validateAge(input, errorSpan) {
  const value = Number.parseInt(input.value)
  if (isNaN(value)) {
    errorSpan.textContent = "Required"
    return false
  } else if (value < 18 || value > 60) {
    errorSpan.textContent = "Age must be 18-60"
    return false
  } else {
    errorSpan.textContent = ""
    return true
  }
}

function validateGender(inputs, errorSpan) {
  let selected = false
  for (const i of inputs) {
    if (i.checked) selected = true
  }
  if (!selected) {
    errorSpan.textContent = "Select gender"
    return false
  }
  errorSpan.textContent = ""
  return true
}

function validateSelect(select, errorSpan) {
  if (select.value === "") {
    errorSpan.textContent = "Select a country"
    return false
  }
  errorSpan.textContent = ""
  return true
}

function validateNotEmpty(input, errorSpan) {
  if (input.value.trim() === "") {
    errorSpan.textContent = "Required"
    return false
  }
  errorSpan.textContent = ""
  return true
}

document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("nav-menu").classList.toggle("show")
})
