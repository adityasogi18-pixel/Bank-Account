let b = 0;

function c(x){
    let a = +document.getElementById("a").value;

    if(a > 0 && b + a * x >= 0){
        b += a * x;
    }
    else{
        alert("Invalid amount");
    }

    document.getElementById("b").innerText = b;
    document.getElementById("a").value = "";
}
