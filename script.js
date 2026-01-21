const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = "";

// Helper to update the screen
function updateDisplay(value) {
    display.value = value;
}

// Main logic for button clicks
buttons.forEach(button => {
    button.addEventListener('click', () => {
        
        // 1. Handle Numbers and Dots
        if (button.classList.contains('num')) {
            // Prevent multiple dots
            if (button.innerText === '.' && currentInput.includes('.')) return;
            
            currentInput += button.innerText;
            updateDisplay(currentInput);
        }

        // 2. Handle Operators
        if (button.classList.contains('operator')) {
            // Get the operator symbol from the data-op attribute (e.g., *, /)
            const operator = button.getAttribute('data-op');
            
            // Prevent starting with an operator (except minus)
            if (currentInput === "" && operator !== "-") return;
            
            // Prevent double operators
            const lastChar = currentInput.slice(-1);
            if ("+-*/%".includes(lastChar)) {
                return; 
            }

            currentInput += operator;
            updateDisplay(currentInput);
        }

        // 3. Handle Equals
        if (button.classList.contains('equals')) {
            try {
                if (currentInput === "") return;
                
                let result = eval(currentInput); 
                
                updateDisplay(result);
                currentInput = result.toString(); // Store result for next operation
            } 
            catch (error) {
                updateDisplay("Error");
                currentInput = "";
            }
        }

        // 4. Handle Backspace
        if (button.classList.contains('backspace') || button.id === 'backspace-btn') {
            currentInput = currentInput.slice(0, -1);
            updateDisplay(currentInput);
        }
    });
});


document.addEventListener('keydown', (event) => {
    const key = event.key;

    // Numbers
    if (/[0-9]/.test(key)) {
        currentInput += key;
        updateDisplay(currentInput);
    }
    
    // Operators
    if (['+', '-', '*', '/', '%'].includes(key)) {
        currentInput += key;
        updateDisplay(currentInput);
    }

    // Enter for Equals
    if (key === 'Enter') {
        try {
            let result = eval(currentInput);
            updateDisplay(result);
            currentInput = result.toString();
        } 
        catch {
            updateDisplay("Error");
        }
    }

    // Backspace
    if (key === 'Backspace') {
        currentInput = currentInput.slice(0, -1);
        updateDisplay(currentInput);
    }

    // Escape for "C" (Clear All)
    if (key === 'Escape') {
        currentInput = "";
        updateDisplay("");
    }
});