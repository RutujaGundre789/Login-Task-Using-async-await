const cl = console.log;

const loginForm = document.getElementById('loginForm');
const emailControl = document.getElementById('email');
const passwordControl = document.getElementById('password');

function snackBar(msg,icon){
    swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })
}
function login(email, password){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
        if(email === 'jhon@gmail.com' && password === 'zaq1ZAQ1'){
          let res = {
            message: 'Login Successfull!!!'  
          } 
          resolve(res)
        }else{
            let err = {
                message: 'Invalid Email or Password'
            }
            reject(err)
        }
    },500)
    })
}


async function onLoginSubmit(eve){
    eve.preventDefault()
    let obj = {
        email : emailControl.value,
        password : passwordControl.value
    }
    cl(obj)
    try{
   let res = await login(obj.email, obj.password)
    cl(res)
    snackBar(res.message,'success')
    }catch(err){
        cl(err)
        snackBar(err.message,'error')
    }
}
loginForm.addEventListener('submit', onLoginSubmit)