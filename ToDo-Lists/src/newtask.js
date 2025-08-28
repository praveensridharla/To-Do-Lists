// var inp="";

// document.querySelector(".checking").addEventListener("click", function(e) {
//     e.preventDefault();
//     check();
// });

// function check(){
//     inp = document.querySelector("input").value.trim();
//     if(inp ===""){
//         alert("enetr valid task");
//     }else{
//          const myModal = new bootstrap.Modal(document.getElementById('myModal'));
//             myModal.show();
//     }
// }

// var urgentT = [];
// var importantT = [];
// var easyT = [];

// function urgent(){
//     urgentT.push(inp);
//     display(urgentT,1);
//     document.querySelector("input").value = "";

// }
// function imp(){
//     importantT.push(inp);
//     display(importantT,2);
//     document.querySelector("input").value = "";

// }
// function easy(){
//     easyT.push(inp);
//     display(easyT,3);
//     document.querySelector("input").value = "";

// }

// function display(ele,n){
//     var inner = "";
//     if(ele.length!==0){
//         ele.forEach((data)=>{
//             inner+=`
//                 <li class="list-group-item list-group-item-action">
//                     <h6>${data}</h6>
//                     <button class="btn btn-danger" id="btn" ><span class="bi bi-x"></span></button>
//                 </li>
//             `;
//         })
//     }
//     if(n==1){
//         document.querySelector(".list1").innerHTML=inner;
//     }
//     else if(n==2){
//         document.querySelector(".list2").innerHTML=inner;
//     }else{
//         document.querySelector(".list3").innerHTML=inner;
//     }
// }

var inp = "";

// Add event listener to the button with .checking class
document.querySelector(".checking").addEventListener("click", function (e) {
    e.preventDefault(); // prevent form submit
    check();
});


function check() {
    inp = document.querySelector("input").value.trim();
    if (inp === "") {
        alert("Enter valid task");
    } else {
        const myModal = new bootstrap.Modal(document.getElementById("myModal"));
        myModal.show();
    }
}

var urgentT = [];
var importantT = [];
var easyT = [];

function urgent() {
    urgentT.push(inp);
    display(urgentT, 1);
    document.querySelector("input").value = "";
}

function imp() {
    importantT.push(inp);
    display(importantT, 2);
    document.querySelector("input").value = "";
}

function easy() {
    easyT.push(inp);
    display(easyT, 3);
    document.querySelector("input").value = "";
}

function display(ele, n) {
    let inner = "";
    ele.forEach((data, index) => {
        inner += `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <h6 class="mb-0">${data}</h6>
                <button class="btn btn-danger btn-sm" onclick="removeTask(${index}, ${n})">
                    <span class="bi bi-x"></span>
                </button>
            </li>
        `;
    });

    if (n === 1) {
        document.querySelector(".list1").innerHTML = inner;
    } else if (n === 2) {
        document.querySelector(".list2").innerHTML = inner;
    } else {
        document.querySelector(".list3").innerHTML = inner;
    }
}

function removeTask(index, n) {
    if (n === 1) {
        urgentT.splice(index, 1);
        display(urgentT, 1);
    } else if (n === 2) {
        importantT.splice(index, 1);
        display(importantT, 2);
    } else {
        easyT.splice(index, 1);
        display(easyT, 3);
    }
}
