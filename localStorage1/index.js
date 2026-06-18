function handleFormSubmit(event) {
  event.preventDefault();
  const username = event.target.username.value;
  const email = event.target.email.value;
  const  phone = event.target.phone.value;
  
  const user = { username, email, phone };
  localStorage.setItem(email, JSON.stringify(user));
  const li = document.createElement('li');
  li.innerHTML = `${username},${email},${phone}
  <button class="delete-btn">Delete</button>`
  li.querySelector('.delete-btn').addEventListener('click', function () {
    localStorage.removeItem(email);
    li.remove();
  });
  console.log(user);
  document.querySelector('ul').appendChild(li);
   
  
}


//module.exports = handleFormSubmit;