let registration = document.getElementById('input-form')
registration.addEventListener('submit',function (event) {
    event.preventDefault()

    let name=document.getElementById('name').value 
    let number = document.getElementById('number').value
    let email = document.getElementById('email').value
    let password= document.getElementById('password').value


    console.log(name,number,email,password);

    alert(name + " " + number + " " + email + " " + password);
    
    registration.reset()

})