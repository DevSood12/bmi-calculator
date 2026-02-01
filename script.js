const form = document.querySelector("form");

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const h = parseFloat(document.querySelector('#height').value);
    const w = parseFloat(document.querySelector('#weight').value);
    const res = document.querySelector('#results');

    if (isNaN(h) || h <= 0) {
        res.innerHTML = "Please enter a valid height 😒";
    } 
    else if (isNaN(w) || w <= 0) {
        res.innerHTML = "Please enter a valid weight 😒";
    } 
    else {
        const bmi = (w / ((h * h) / 10000)).toFixed(2);

        let msg = "";
        if (bmi < 18.6) msg = "Underweight 🥲";
        else if (bmi <= 24.9) msg = "Normal 💪";
        else msg = "Overweight ⚠️";

        res.innerHTML = `Your BMI is <span>${bmi}</span><br>${msg}`;
    }
});
