function f1() {
    let a = parseFloat(document.getElementById("sel1").value);
    let b = parseFloat(document.getElementById("sel2").value);
    let c = parseFloat(document.getElementById("inp1").value);
    let sum4 = c;
    if (c > 10) {
        sum4 = c * 0.9;
    }
    let sum1 = sum4 * a + b;
    document.getElementById("res1").innerHTML = sum1;
}