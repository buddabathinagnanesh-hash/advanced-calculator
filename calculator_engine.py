"""
Advanced Calculator Engine
Handles all calculation logic including basic arithmetic, scientific functions,
and expression parsing.
"""

import math
import re
from typing import Union, Tuple


class CalculatorEngine:
    """Main calculator engine handling all calculation operations."""
    
    def __init__(self):
        self.history = []
        self.memory = 0
        self.angle_mode = "degree"  # "degree" or "radian"
        self.precision = 10  # Decimal places for rounding
        
    def set_precision(self, precision: int):
        """Set decimal precision for results."""
        self.precision = max(0, min(15, precision))
    
    def set_angle_mode(self, mode: str):
        """Set angle mode for trigonometric functions."""
        if mode in ["degree", "radian"]:
            self.angle_mode = mode
    
    def _to_radians(self, degrees: float) -> float:
        """Convert degrees to radians if needed."""
        if self.angle_mode == "degree":
            return math.radians(degrees)
        return degrees
    
    def _round_result(self, value: float) -> float:
        """Round result to specified precision."""
        if isinstance(value, complex):
            return value
        return round(value, self.precision)
    
    def evaluate_expression(self, expression: str) -> Union[float, str]:
        """
        Evaluate a mathematical expression supporting:
        - Basic operations: +, -, *, /, ^
        - Brackets: ( )
        - Functions: sin, cos, tan, log, ln, sqrt, factorial
        - Constants: pi, e
        - Special operations: %, !
        """
        try:
            # Clean the expression
            expression = self._sanitize_expression(expression)
            
            # Replace constants with their values
            expression = expression.replace("π", str(math.pi))
            expression = expression.replace("pi", str(math.pi))
            expression = expression.replace("e", str(math.e))
            
            # Handle factorials by replacing number! with __factorial(number)
            # This avoids regex issues in replace callback
            i = 0
            result_expr = ""
            while i < len(expression):
                if expression[i] == '!' and i > 0 and (expression[i-1].isdigit() or expression[i-1] == ')'):
                    # Find the start of the number
                    j = i - 1
                    while j >= 0 and (expression[j].isdigit() or expression[j] == '.'):
                        j -= 1
                    
                    num_part = expression[j+1:i]
                    result_expr = result_expr[:-len(num_part)] + f"__fact__({num_part})"
                    i += 1
                else:
                    result_expr += expression[i]
                    i += 1
            expression = result_expr
            
            # Now define a safe factorial function
            def __fact__(n):
                n = int(float(n))
                if n < 0:
                    raise ValueError("Factorial of negative number")
                if n > 170:
                    raise ValueError("Factorial overflow")
                return math.factorial(n)
            
            # Parse and evaluate
            result = self._parse_expression_safe(expression, __fact__)
            result = self._round_result(result)
            
            # Add to history
            self.history.append(f"{expression} = {result}")
            
            return result
        
        except ZeroDivisionError:
            return "Error: Division by zero"
        except ValueError as e:
            return f"Error: Invalid input - {str(e)}"
        except Exception as e:
            return f"Error: {str(e)}"
    
    def _sanitize_expression(self, expr: str) -> str:
        """Remove spaces and prepare expression for evaluation."""
        expr = expr.strip().replace(" ", "")
        
        # Handle implicit multiplication (e.g., "2(3)" -> "2*(3)")
        expr = re.sub(r'(\d)\(', r'\1*(', expr)
        expr = re.sub(r'\)(\d)', r')*\1', expr)
        expr = re.sub(r'\)\(', '*(', expr)
        
        # Replace ^ with **
        expr = expr.replace("^", "**")
        
        return expr
    
    def _parse_expression(self, expr: str) -> float:
        """Parse and evaluate expression with function support."""
        # The expression is already properly formatted by _sanitize_expression
        # Just evaluate it directly with safe functions
        
        try:
            safe_dict = {
                "sin": lambda x: math.sin(self._to_radians(x)),
                "cos": lambda x: math.cos(self._to_radians(x)),
                "tan": lambda x: math.tan(self._to_radians(x)),
                "log": math.log10,
                "ln": math.log,
                "sqrt": math.sqrt,
                "pi": math.pi,
                "e": math.e,
                "abs": abs,
            }
            
            result = eval(expr, {"__builtins__": {}}, safe_dict)
            return float(result)
        except Exception as e:
            raise ValueError(f"Invalid expression: {str(e)}")
    
    def _parse_expression_safe(self, expr: str, fact_func) -> float:
        """Parse and evaluate expression with function support and factorial."""
        try:
            safe_dict = {
                "sin": lambda x: math.sin(self._to_radians(x)),
                "cos": lambda x: math.cos(self._to_radians(x)),
                "tan": lambda x: math.tan(self._to_radians(x)),
                "log": math.log10,
                "ln": math.log,
                "sqrt": math.sqrt,
                "__fact__": fact_func,
                "pi": math.pi,
                "e": math.e,
                "abs": abs,
            }
            
            result = eval(expr, {"__builtins__": {}}, safe_dict)
            return float(result)
        except Exception as e:
            raise ValueError(f"Invalid expression: {str(e)}")
    
    def _parse_functions(self, expr: str) -> str:
        """Parse scientific functions in expression."""
        # Handle sqrt(x) and other single-argument functions
        functions = ["sin", "cos", "tan", "log", "ln", "sqrt", "abs"]
        
        for func in functions:
            # Use a simple pattern that doesn't rely on complex regex
            while f"{func}(" in expr:
                start = expr.find(f"{func}(")
                if start == -1:
                    break
                # Find matching closing bracket
                depth = 0
                end = start + len(func) + 1
                while end < len(expr):
                    if expr[end] == '(':
                        depth += 1
                    elif expr[end] == ')':
                        if depth == 0:
                            break
                        depth -= 1
                    end += 1
                # expr is already in the correct format, just leave it
        
        return expr
    
    def _parse_factorial(self, expr: str) -> str:
        """Convert factorial notation to function call."""
        # Simple approach: find number followed by ! and replace
        result = ""
        i = 0
        while i < len(expr):
            if i > 0 and expr[i] == '!' and (expr[i-1].isdigit() or expr[i-1] == ')'):
                # Found a factorial - convert to function
                # Back up to find the full number/expression
                j = i - 1
                while j >= 0 and (expr[j].isdigit() or expr[j] == '.'):
                    j -= 1
                
                # Extract number
                num_str = expr[j+1:i]
                
                # Rebuild with factorial function
                result = result[:j+1] if j >= 0 else ""
                result += f"__fact__({num_str})"
                i += 1
            else:
                result += expr[i] if i < len(expr) else ""
                i += 1
        
        # Define factorial function
        def __fact__(n):
            n = int(float(n))
            if n < 0:
                raise ValueError("Factorial of negative number")
            if n > 170:
                raise ValueError("Factorial overflow")
            return math.factorial(n)
        
        return result
    
    def calculate_simple(self, a: float, b: float, operator: str) -> Union[float, str]:
        """Perform simple binary operations."""
        try:
            if operator == "+":
                result = a + b
            elif operator == "-":
                result = a - b
            elif operator == "*":
                result = a * b
            elif operator == "/":
                if b == 0:
                    return "Error: Division by zero"
                result = a / b
            elif operator == "^":
                result = a ** b
            elif operator == "%":
                if b == 0:
                    return "Error: Division by zero"
                result = a % b
            else:
                return "Error: Unknown operator"
            
            self.history.append(f"{a} {operator} {b} = {result}")
            return self._round_result(result)
        
        except Exception as e:
            return f"Error: {str(e)}"
    
    def calculate_unary(self, value: float, operation: str) -> Union[float, str]:
        """Perform unary operations."""
        try:
            if operation == "sqrt":
                if value < 0:
                    return "Error: Negative square root"
                result = math.sqrt(value)
            elif operation == "square":
                result = value ** 2
            elif operation == "cube":
                result = value ** 3
            elif operation == "sin":
                result = math.sin(self._to_radians(value))
            elif operation == "cos":
                result = math.cos(self._to_radians(value))
            elif operation == "tan":
                result = math.tan(self._to_radians(value))
            elif operation == "log":
                if value <= 0:
                    return "Error: Log of non-positive number"
                result = math.log10(value)
            elif operation == "ln":
                if value <= 0:
                    return "Error: Ln of non-positive number"
                result = math.log(value)
            elif operation == "factorial":
                int_value = int(value)
                if int_value < 0:
                    return "Error: Factorial of negative"
                if int_value > 170:
                    return "Error: Factorial overflow"
                result = math.factorial(int_value)
            elif operation == "percent":
                result = value / 100
            elif operation == "negate":
                result = -value
            elif operation == "reciprocal":
                if value == 0:
                    return "Error: Division by zero"
                result = 1 / value
            else:
                return "Error: Unknown operation"
            
            return self._round_result(result)
        
        except Exception as e:
            return f"Error: {str(e)}"
    
    def get_history(self) -> list:
        """Get calculation history."""
        return self.history.copy()
    
    def clear_history(self):
        """Clear all history."""
        self.history = []
    
    def memory_clear(self):
        """Clear memory."""
        self.memory = 0
    
    def memory_recall(self) -> float:
        """Recall value from memory."""
        return self.memory
    
    def memory_add(self, value: float):
        """Add value to memory."""
        self.memory += value
    
    def memory_subtract(self, value: float):
        """Subtract value from memory."""
        self.memory -= value
    
    def memory_store(self, value: float):
        """Store value in memory."""
        self.memory = value
