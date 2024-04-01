
// user section //

document.addEventListener('DOMContentLoaded', function () {
        // Get references to the links and sections
        var myAccountLink = document.getElementById('myAccountLink');
        var myLearningLink = document.getElementById('myLearningLink');
        var myAccountSection = document.getElementById('myAccountSection');
        var myLearningSection = document.getElementById('myLearningSection');

        // Add click event listeners to the links
        myAccountLink.addEventListener('click', function (event) {
            event.preventDefault();
            myAccountSection.style.display = 'block';
            myLearningSection.style.display = 'none';
        });

        myLearningLink.addEventListener('click', function (event) {
            event.preventDefault();
            myAccountSection.style.display = 'none';
            myLearningSection.style.display = 'block';
        });
    });

//---------------------------------Parallax Screen----------------------------------------------------------------//
//------------------------------------------------------------------------------------------------------------------

let text = document.getElementById('text');


window.addEventListener('scroll',()=> {
    let value = window.pageYOffset;

    text.style.marginTop=value*2.5+'px';
    text.style.opacity = 1 - (value / (window.innerHeight / 2)); // Change the divisor as needed

});

/*-----------------------------------------------------------*/


let searchBtn = document.querySelector('.bi-search');
let closeBtn=document.querySelector('.bi-x');
let searchBox=document.querySelector('.searchBox');
let menuToggle=document.querySelector('.bi-list');
let navigation=document.querySelector('.navigation');
let header=document.querySelector('header');
let users=document.querySelector('.user-avatar')

searchBtn.onclick=function (){
    searchBox.classList.add('active');
    closeBtn.classList.add('active');
    searchBtn.classList.add('active');
    menuToggle.classList.add('hidden');
    header.classList.remove('open');
    users.classList.add('hidden');

}
closeBtn.onclick=function (){
    searchBox.classList.remove('active');
    closeBtn.classList.remove('active');
    searchBtn.classList.remove('active');
    menuToggle.classList.remove('hidden');
    users.classList.remove('hidden');
}
menuToggle.onclick=function (){
    header.classList.toggle('open');
    searchBox.classList.remove('active');
    closeBtn.classList.remove('active');
    searchBtn.classList.remove('active');
}

document.getElementById('signupForm').addEventListener('submit', function(event) {
  // Prevent form submission if validation fails
  if (!validateForm()) {
    event.preventDefault();
  }
});

/*----------------------------*/


/*---------------------------ERROR-------------------------------------------------------------------------------------*/
document.getElementById('signupForm').addEventListener('submit', function(event) {
  // Prevent form submission if validation fails
  if (!validateForm()) {
    event.preventDefault();
  }
});

// Function to validate form fields
function validateForm() {
  let isValid = true;

  // Validate email
  let emailInput = document.getElementById('email');
  let emailError = document.getElementById('emailError');
  if (!emailInput.value.trim()) {
    emailError.classList.add('active');
    isValid = false;
  } else {
    emailError.classList.remove('active');
  }

  // Validate username
  let usernameInput = document.getElementById('username');
  let usernameError = document.getElementById('usernameError');
  if (!usernameInput.value.trim()) {
    usernameError.classList.add('active');
    isValid = false;
  } else {
    usernameError.classList.remove('active');
  }

  // Validate password
  let passwordInput = document.getElementById('password1');
  let passwordError = document.getElementById('passwordError');
  if (!passwordInput.value.trim()) {
    passwordError.classList.add('active');
    isValid = false;
  } else {
    passwordError.classList.remove('active');
  }

  // Validate password confirmation
  let confirmInput = document.getElementById('password2');
  let confirmError = document.getElementById('confirmError');
  if (!confirmInput.value.trim()) {
    confirmError.textContent = "Confirm Password is Required";
    confirmError.classList.add('active');
    isValid = false;
  } else if (passwordInput.value.trim() !== confirmInput.value.trim()) {
    confirmError.textContent = "Passwords do not match";
    confirmError.classList.add('active');
    isValid = false;
  } else {
    confirmError.classList.remove('active');
  }

  return isValid;
}