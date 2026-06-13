const inputBox = document.getElementById("inputbox");
const buttons = document.querySelectorAll("button");

let expression = "";

// Add click event to all buttons
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        switch (value) {
            case "AC":
                expression = "";
                inputBox.value = "";
                break;

            case "del":
                expression = expression.slice(0, -1);
                inputBox.value = expression;
                break;

            case "=":
                try {
                    // Replace % with /100 before calculation
                    let result = expression.replace(/%/g, "/100");

                    expression = eval(result).toString();
                    inputBox.value = expression;
                } catch (error) {
                    inputBox.value = "Error";
                    expression = "";
                }
                break;

            default:
                expression += value;
                inputBox.value = expression;
                break;
        }
    });
});

// Optional: Keyboard support
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%"
    ) {
        expression += key;
        inputBox.value = expression;
    }

    else if (key === "Enter") {
        try {
            let result = expression.replace(/%/g, "/100");

            expression = eval(result).toString();
            inputBox.value = expression;
        } catch {
            inputBox.value = "Error";
            expression = "";
        }
    }

    else if (key === "Backspace") {
        expression = expression.slice(0, -1);
        inputBox.value = expression;
    }

    else if (key === "Escape") {
        expression = "";
        inputBox.value = "";
    }
});