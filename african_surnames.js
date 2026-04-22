let blend_btn = document.getElementById("blend-btn");

blend_btn.addEventListener("click", function () {

    let surname = document.getElementById("surname").value;
    let output = document.getElementById("output");

    output.innerHTML = "";

    let font = document.getElementById("font").value;

    let color = document.getElementById("colorSelect").value;
    let picker_Color = document.getElementById("colorPicker").value;

    let fontSize = document.getElementById("fontSizeInput").value;
    let letter_Spacing = document.getElementById("spacingSlider").value;
    let letter_Size = document.getElementById("sizeSlider").value;

    let isSequential = document.getElementById("sequential").checked;
    let isRandom = document.getElementById("random").checked;
    let isReverse = document.getElementById("reverse").checked;

    let letters = surname.split("");

    if (isReverse) {
        letters = letters.reverse();
    }

    for (let i = 0; i < letters.length; i++) {
        let span = document.createElement("span");
        span.className = "letter";
        span.innerHTML = letters[i];

        span.style.fontFamily = font;
        span.style.color = picker_Color || color;
        span.style.fontSize = fontSize + "px";
        span.style.letterSpacing = letter_Spacing + "px";

        span.style.fontSize = letter_Size + "px";

        if (isSequential || isReverse) {
            span.style.left = (15 * (i + 1)) + "px";
            span.style.top = (15 * (i + 1)) + "px";
        } 
        else if (isRandom) {
            span.style.left = Math.floor(Math.random() * 300) + "px";
            span.style.top = Math.floor(Math.random() * 100) + "px";
        }

        output.appendChild(span);
    }

});