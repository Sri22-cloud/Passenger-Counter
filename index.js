let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
let count=0

function increment(){
    count+=1
    countEl.innerHTML = count;
}

function save(){
    console.log(count);
    let people = count + " - "
    saveEl.innerHTML = saveEl.innerHTML + people
    count = 0    
    countEl.innerHTML = 0 
}
