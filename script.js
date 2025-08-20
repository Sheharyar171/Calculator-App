document.addEventListener("DOMContentLoaded", function () 
{
    const output = document.querySelector(".OutputScreen");
    let currentInput = "";
    let resultDisplayed = false;

    
    const buttons = document.querySelectorAll(".Button span");

    buttons.forEach(button => 
        {
        button.addEventListener("click", () => 
            {
            const value = button.innerText.trim();

            if (value === "=") 
                {
                try 
                {
                    const sanitizedInput = currentInput.replace(/x/g, '*').replace(/\\/g, '/');
                    const result = eval(sanitizedInput);
                    currentInput = result.toString();
                    output.textContent = currentInput;
                    resultDisplayed = true;  // result was just shown
                } catch (err) 
                {
                    currentInput = "Error";
                    output.textContent = currentInput;
                    resultDisplayed = true;
                }
            }
            else if (["+", "-", "x", "\\"].includes(value)) 
                {
                if (resultDisplayed) 
                    {
                    // Start new input using the last result + new operator
                    currentInput = output.textContent + value;
                    resultDisplayed = false;
                } 
                else 
                    {
                    currentInput += value;
                }
                output.textContent = "";
            }
            else 
            {
                if (resultDisplayed) 
                    {
                    
                    currentInput = "";
                    resultDisplayed = false;
                }
                currentInput += value;
                output.textContent = currentInput;
            }
        });
    });
});
