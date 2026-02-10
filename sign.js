const registerButton = document.getElementById('register')
const loginButton = document.getElementById('login')
const container = document.getElementById('container')
registerButton.onclick = function () {
    container.className = 'active'
}
loginButton.onclick = function () {
    container.className = 'close'
}





let signInButton = document.getElementById('s');

signInButton.addEventListener('click', function (e) {
    signin();
    e.preventDefault();
})



///////////////////////////////////////////////////////////////signin////////////////////////////////////////////////////////////


function signin() {
    let usernameInput = document.getElementById('username');
    let passwordInput = document.getElementById('password');
    fetch('https://tarmeezacademy.com/api/v1/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            username: usernameInput.value.trim(),
            password: passwordInput.value.trim()
        })
    })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            signInButton.innerHTML = 'signed in';
            signInButton.disabled = true;
            alert('Welcome back ' + ' ' + data.user.username);
            localStorage.setItem('token', data.token);  
            location.href = 'index.html';
            reload();
        })
        .catch(error => {
            console.log(error.response?.data || error.message)
            alert(error.response?.data?.message || error.message)
        }).finally(() => {
            signInButton.innerHTML = 'signe in';
            signInButton.disabled = false;
            usernameInput.value = '';
            passwordInput.value = '';

        });
}

///////////////////////////////////////////////////////////////signup////////////////////////////////////////////////////////////






let signUpButton = document.getElementById('btnup');

signUpButton.addEventListener('click', function (e) {
    signeup();
    e.preventDefault();
})

function signeup() {
    let usernameInput2 = document.getElementById('u');
    let nameTnput2 = document.getElementById('n')
    let emailInput2 = document.getElementById('e');
    let passwordInput2 = document.getElementById('p');

    fetch('https://tarmeezacademy.com/api/v1/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'

        },
        body: JSON.stringify({
            username: usernameInput2.value.trim(),
            name: nameTnput2.value.trim(),
            email: emailInput2.value.trim(),
            password: passwordInput2.value.trim()
        })
    })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            alert('Welcome  ' + ' ' + data.user.username);
            localStorage.setItem('token', data.token);
            location.href = 'index.html';
            reload();



        }).catch(error => {
            console.log(error.response?.data || error.message)
            alert(error.response?.data?.message || error.message)

        })
}





function reload() {
    setTimeout(() => {
        window.location.reload();
    }, 1000);
}