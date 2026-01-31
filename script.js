const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = ""
// Tracks if we just finished a calculation
let calculationDone = false

// Helper to update the screen
function updateDisplay(value) {
    display.value = value;
}

// Main logic for button clicks
buttons.forEach(button => {
    button.addEventListener('click', () => {
        
        // 1. Handle Numbers and Dots
        if (button.classList.contains('num')) {
            // clear screen for new number after calculation
            if (calculationDone) {
                currentInput = ""; 
                calculationDone = false;
            }
            // Prevent multiple dots
            if (button.innerText === '.' && currentInput.includes('.')) return;
            
            currentInput += button.innerText;
            updateDisplay(currentInput);
        }

        // 2. Handle Operators
        if (button.classList.contains('operator')) {
            // If we just calculated, keep the result, but turn off the flag
            if (calculationDone) {
                calculationDone = false; 
            }
            // Get the operator symbol from the data-op attribute (e.g., *, /)
            const operator = button.getAttribute('data-op');
            
            // Prevent starting with an operator (except minus)
            if (currentInput === "" && operator !== "-") return;
            
            // Prevent double operators
            const lastChar = currentInput.slice(-1);
            if ("+-*/%^".includes(lastChar)) {
                return; 
            }

            currentInput += operator;
            updateDisplay(currentInput);
        }

        // 3. Handle Equals
        if (button.classList.contains('equals')) {
            try {
                if (currentInput === "") return;
                // Replace ^ with ** for exponentiation
                let expression = currentInput.replace(/\^/g, '**');
                
                let result = eval(expression); 
                
                updateDisplay(result);
                currentInput = result.toString(); // Store result for next operation
                calculationDone = true; // Flag to indicate calculation is done
            } 
            catch (error) {
                updateDisplay("Error");
                currentInput = "";
            }
        }

        // 4. Handle Backspace
        if (button.classList.contains('backspace') || button.id === 'backspace-btn') {
            // NEW: If backspace is hit after calculation, clear everything
            if (calculationDone) {
                currentInput = "";
                calculationDone = false;
                updateDisplay("");
                return;
            }
            currentInput = currentInput.slice(0, -1);
            updateDisplay(currentInput);
        }
    });
});


document.addEventListener('keydown', (event) => {
    const key = event.key;

    // Numbers
    if (/[0-9]/.test(key)) {
        // Keyboard support for the flag
        if (calculationDone) {
            currentInput = "";
            calculationDone = false;
        }
        currentInput += key;
        updateDisplay(currentInput);
    }
    
    // Operators
    if (['+', '-', '*', '/', '%', '^'].includes(key)) {
        if (calculationDone) calculationDone = false
        currentInput += key;
        updateDisplay(currentInput);
    }

    // Enter for Equals
    if (key === 'Enter') {
        try {
            let expression = currentInput.replace(/\^/g, '**');
            let result = eval(expression);
            updateDisplay(result);
            currentInput = result.toString();
            calculationDone = true
        } 
        catch {
            updateDisplay("Error");
        }
    }

    // Backspace
    if (key === 'Backspace') {
        // If backspace is hit after calculation, clear everything
        if (calculationDone) {
            currentInput = "";
            calculationDone = false;
            updateDisplay("");
        } else {
            currentInput = currentInput.slice(0, -1);
            updateDisplay(currentInput);
        }
    }

    // Escape for "C" (Clear All)
    if (key === 'Escape') {
        currentInput = "";
        updateDisplay("");
        calculationDone = false
    }
})