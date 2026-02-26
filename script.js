function calculateBill() {
    let units = Number(document.getElementById("units").value);
    let bill = 0;

    if (units <= 100) {
        bill = units * 10;
    } else if (units <= 200) {
        // First 100 units at 10 + remaining at 15
        bill = 100 * 10 + (units - 100) * 15;
    } else {
        // First 100 units at 10 + next 100 units at 15 + remaining at 20
        bill = 100 * 10 + 100 * 15 + (units - 200) * 20;
    }

    document.getElementById("billResult").innerHTML = "Total Bill: " + bill + " Rs";
}