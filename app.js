



let count = 0 

function increment(){

    count++
    document.getElementById('value').innerText = count

}

function decrement(){

    count--
    document.getElementById('value').innerText = count
    
}

function reset(){

    count = 0
    document.getElementById("value").innerText = count


}
