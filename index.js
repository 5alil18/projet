function updateui() {
    let signup = document.getElementById('S')
    let lougout = document.getElementById('L')


    let token = localStorage.getItem('token')
    if (token) {
        signup.classList.add('hiden')

    }
    else {
        signup.classList.remove('hiden')
        lougout.classList.add('hiden')

    }
}

updateui()



////////////////////////////////////////////////////////////////logout////////////////////////////////////////////////////////////////////////////
let lougout = document.getElementById('L')
function logout() {
    localStorage.removeItem('token')
}

logout.onclick= logout()

