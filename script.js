function formSubmition(){
   let isValid = true;
    var get = document.getElementById("username");
    var error = document.getElementById("error1");
    if(get.value.trim().length == 0){
        error.textContent = "Please Enter Valid Data"
        error.style.color = "red"
        isValid = false;
    }else{
       error.textContent = "";
       
    }

    var gett = document.getElementById("username1");
    var errors = document.getElementById("error2");
    if(gett.value.trim().length == 0){
        errors.textContent = "Please Enter Valid Data"
        errors.style.color = "red"
        isValid = false;
    }else{
       errors.textContent = "";
       
    }
    var ask = document.getElementById("username2");
    var error1 = document.getElementById("error3");
    if(ask.value.trim().length == 0){
        error1.textContent = "Please Enter Valid Data"
        error1.style.color = "red"
        isValid = false;
    }else{
      error1.textContent = "";
       
    }
    var askUser = document.getElementById("Number");
    var erroring = document.getElementById("error4");
    if(askUser.value.trim().length == 0|| askUser.value.trim().length < 11){
        erroring.textContent = "Please Enter Valid Data"
        erroring.style.color = "red"
       isValid = false;
    }else{
      erroring.textContent = "";
       
    }
    var asking = document.getElementById("karachi");
    var errorss = document.getElementById("error5");
    if(asking.value.trim() === ""){
        errorss.textContent = "Please Enter Valid Data"
        errorss.style.color = "red"
         isValid = false;
    }else{
      errorss.textContent = "";
      
    }

if(isValid){
   alert("Your Form Is Submitted!");
   return true;
} else{
   return false
}
}