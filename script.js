function convertUnit() {
    let value = parseFloat(document.getElementById("inputValue").value);
    let type = document.getElementById("conversionType").value;
    let result = 0;

    if (isNaN(value)) {
        document.getElementById("result").innerText = "Result: Please enter a valid number!";
        return;
    }

    switch(type) {
        case "mToKm":
            result = value / 1000;
            break;
        case "kmToM":
            result = value * 1000;
            break;
        case "gToKg":
            result = value / 1000;
            break;
        case "kgToG":
            result = value * 1000;
            break;
        case "cToF":
            result = (value * 9/5) + 32;
            break;
        case "fToC":
            result = (value - 32) * 5/9;
            break;
    }

    document.getElementById("result").innerText = "Result: " + result.toFixed(2);
}
