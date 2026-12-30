const formEl = document.querySelector('.login-form');
formEl.addEventListener('submit', event => {
  event.preventDefault();

  let formData = new FormData(event.target);
  let email = formData.get('email').trim();
  let password = formData.get('password').trim();

  if (email.length === 0 || password.length === 0) {
    alert('All form fields must be filled in');
    return;
  }

  const user = {
    email,
    password,
  };

  console.log(user);
  event.target.reset();
});
