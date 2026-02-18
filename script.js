function getCounter() {
    return parseInt(document.getElementById("counter").textContent);
}

function setCounter(val) {
    document.getElementById("counter").textContent = val;
}

function tickUp() {
    setCounter(getCounter() + 1);
}

function tickDown() {
    setCounter(getCounter() - 1);
}

function runForLoop() {
    const count = getCounter();
    let result = "";
    for (let i = 0; i <= count; i++) {
        result += i;
        if (i < count) result += ", ";
    }
    document.getElementById("forLoopResult").textContent = result;
}

function showOddNumbers() {
    const count = getCounter();
    let result = "";
    for (let i = 1; i <= count; i++) {
        if (i % 2 !== 0) {
            result += i + " ";
        }
    }
    document.getElementById("oddNumberResult").textContent = result.trim();
}

function addMultiplesToArray() {
    const count = getCounter();
    let arr = [];
    if (count >= 5) {
        for (let i = 5; i <= count; i += 5) {
            arr.push(i);
        }
        arr.reverse();
    }
    console.log(arr);
}

function printCarObject() {
    let car = {
        cType: document.getElementById("carType").value,
        cMPG: document.getElementById("carMPG").value,
        cColor: document.getElementById("carColor").value
    };
    console.log(car);
}

function loadCar(num) {
    let car;
    if (num === 1) car = carObject1;
    else if (num === 2) car = carObject2;
    else if (num === 3) car = carObject3;

    document.getElementById("carType").value = car.cType;
    document.getElementById("carMPG").value = car.cMPG;
    document.getElementById("carColor").value = car.cColor;
}

function changeColor(num) {
    const p = document.getElementById("styleParagraph");
    if (num === 1) p.style.color = "red";
    else if (num === 2) p.style.color = "green";
    else if (num === 3) p.style.color = "blue";
}
