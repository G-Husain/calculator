
let buttons = document.querySelectorAll('.btn');  
let inp=document.querySelector('.inp')

buttons.forEach(button => {                        
    button.addEventListener('click', function() {   
        if(button.innerText=='='){
            try{
            inp.value=eval(inp.value)
            }
            catch{
                inp.value=" ";
            }
        }
        else if(button.innerText=='del'){
            inp.value=inp.value.slice(0,-1);
 
        }   
        
        else if(button.innerText=='rem'){
            inp.value=" ";
        }
        else{
            inp.value+=button.innerText;
        }
    });
});
