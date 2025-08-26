let ply1=document.querySelector(".ply1")
let input1=document.querySelector(".input1")
let button1=document.querySelector(".button1")
let error=document.querySelector(".error")
                // plyer tow
let ply2=document.querySelector(".ply2")
let input2=document.querySelector(".input2")
let button2=document.querySelector(".button2")
let error1=document.querySelector(".error1")
let chance=document.querySelector(".chance")
let er=document.querySelector(".er")
let er1=document.querySelector(".er1")
let count=5





button1.addEventListener("click",function(){

        if(!input1.value){
            error.innerHTML="place inter a valeo";

        }else if(isNaN(input1.value)){
            error.innerHTML="giv a number";

        } else if(!(input1.value<=10 && input1.value>0)){
            error.innerHTML="place 1to10 a number";
            
        }else{
            
            ply2.style.display="block"
            input2.style.display="inline-block"
            button2.style.display="inline-block"
            error1.style.display="block"
            chance.innerHTML=`chance : ${count} `
                // =========================
            ply1.style.display="none"
            input1.style.display="none"
            button1.style.display="none"
            error.style.display="none"
            


                // =======================
        }                 
})

button2.addEventListener("click",function(){

        if(!input2.value){
            error1.innerHTML="inter a sumthing";
            
        }else if(isNaN(input2.value)){
            error1.innerHTML="intar a number";


        }else if(!(input2.value<=10 && input2.value>0)){
            error1.innerHTML="place input a number 1 to 10";
            
        }else{

            if(count>1){
                 count--
            chance.innerHTML=`chance : ${count} `
            if(input1.value==input2.value){

             er1.innerHTML="player tow winn";
             button2.style.display="none"
                    

            }
            }else{
                count=0
                chance.innerHTML=`chance : ${count} `
                er.innerHTML="player one winn";
                button2.style.display="none"
                
            } 

               


        }
    

})