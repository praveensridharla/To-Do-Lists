// var list = [];
// var inp=document.querySelector("#entry")
// var ele=document.querySelector("#add")
// ele.addEventListener("click",()=>{
//    event.preventDefault();
//     var data=inp.value;
    
//     list.push(data.trim());
//     inp.value = "";
    
//     display();
// })

// function display(){
//     var inner=""
//     if(list.length!=0){
//          list.forEach((data)=>{
//          inner +=`<li class="list-group-item list-group-item-action">
//                         <h6>${data}</h6>
//                         <button class="btn btn-danger">X</button>
//                  </li>`
//     })
//     }

//     document.querySelector("#par").innerHTML=inner;
// }
// display();



var arr = [];
var inp = document.querySelector("#entry");
function addfun(){
    event.preventDefault();
    var data = inp.value;
    if(data.trim() !==""){
        arr.push(data.trim());
    }else{
        alert("Enter some task to add")
    }
    inp.value="";
    display();
}
function display(){
    var inner = "";
    if(arr.length!==0){
        arr.forEach((data)=>{
            inner+=`
                <li class="list-group-item list-group-item-action">
                    <h6>${data}</h6>
                    <button class="btn btn-danger" id="btn" ><span class="bi bi-x"></span></button>
                </li>
            `;
        })
    }
    document.querySelector("#par").innerHTML=inner;
     
}
 var ele=document.querySelector("#par");
 ele.addEventListener("click",(e)=>{
   if(e.target.classList.contains("bi")){
    let parele=e.target.parentElement.parentElement;
    let x=parele.innerText;
    arr=arr.filter((ele)=>{
        return x.trim()!=ele.trim();
    })
    display();
   
    }

    }
 )
var easy=[]
var medium=[]
var hard=[]
function selectIntensity(e){
    
    if(e.target.id==1){
        easy.push(1)
    }else if(e.target.id==2){
         medium.push(2)
    }else{
          hard.push(3) 
    }
}

