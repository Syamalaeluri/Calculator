from flask import Flask, render_template, request
import os

app = Flask(__name__)

# Basic history storage (in-memory, resets on server restart)
history = []

@app.route('/', methods=['GET', 'POST'])
def calculator():
    result = None
    error = None
    
    if request.method == 'POST':
        # Handle clear history action
        if 'clear' in request.form:
            history.clear()
            return render_template('index.html', history=history)

        num1_str = request.form.get('number1', '')
        num2_str = request.form.get('number2', '')
        operation = request.form.get('operation', '')

        # Validate inputs
        if not num1_str or not num2_str:
            error = "Both input fields are required."
        elif not operation:
            error = "Please select an operation."
        else:
            try:
                num1 = float(num1_str)
                num2 = float(num2_str)
                
                if operation == '+':
                    answer = num1 + num2
                    symbol = '+'
                elif operation == '-':
                    answer = num1 - num2
                    symbol = '-'
                elif operation == '*':
                    answer = num1 * num2
                    symbol = '×'
                elif operation == '/':
                    if num2 == 0:
                        error = "Division by zero is not allowed."
                        answer = None
                    else:
                        answer = num1 / num2
                        symbol = '÷'
                else:
                    error = "Invalid operation selected."
                    answer = None

                if error is None and answer is not None:
                    # Format nicely: if it's an integer, remove .0
                    n1_fmt = int(num1) if num1.is_integer() else num1
                    n2_fmt = int(num2) if num2.is_integer() else num2
                    ans_fmt = int(answer) if isinstance(answer, float) and answer.is_integer() else round(answer, 4)
                    
                    result = f"{n1_fmt} {symbol} {n2_fmt} = {ans_fmt}"
                    history.insert(0, result) # Add to beginning of history
                    # Keep history concise (e.g. max 10 items)
                    if len(history) > 10:
                        history.pop()

            except ValueError:
                error = "Please enter valid numerical values."

    return render_template('index.html', result=result, error=error, history=history)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
