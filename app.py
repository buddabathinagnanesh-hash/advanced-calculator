from flask import Flask, render_template, request, jsonify
from calculator_engine import CalculatorEngine
import json

app = Flask(__name__)

# Initialize calculator engine
calculator = CalculatorEngine()
current_display = "0"
previous_operand = None
operator = None
last_answer = 0

@app.route("/")
def index():
    """Render main calculator page."""
    return render_template("index.html")

@app.route("/api/calculate", methods=["POST"])
def api_calculate():
    """Calculate an expression."""
    try:
        data = request.get_json()
        expression = data.get("expression", "")
        
        result = calculator.evaluate_expression(expression)
        
        return jsonify({
            "success": True,
            "result": result,
            "is_error": isinstance(result, str) and result.startswith("Error")
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

@app.route("/api/simple-calculate", methods=["POST"])
def api_simple_calculate():
    """Perform simple binary operations."""
    try:
        data = request.get_json()
        a = float(data.get("a", 0))
        b = float(data.get("b", 0))
        operator = data.get("operator", "+")
        
        result = calculator.calculate_simple(a, b, operator)
        
        return jsonify({
            "success": True,
            "result": result,
            "is_error": isinstance(result, str) and result.startswith("Error")
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

@app.route("/api/unary-operation", methods=["POST"])
def api_unary_operation():
    """Perform unary operations."""
    try:
        data = request.get_json()
        value = float(data.get("value", 0))
        operation = data.get("operation", "sqrt")
        
        result = calculator.calculate_unary(value, operation)
        
        return jsonify({
            "success": True,
            "result": result,
            "is_error": isinstance(result, str) and result.startswith("Error")
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

@app.route("/api/set-precision", methods=["POST"])
def api_set_precision():
    """Set decimal precision."""
    try:
        data = request.get_json()
        precision = int(data.get("precision", 10))
        calculator.set_precision(precision)
        
        return jsonify({
            "success": True,
            "message": f"Precision set to {precision}"
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

@app.route("/api/set-angle-mode", methods=["POST"])
def api_set_angle_mode():
    """Set angle mode (degree/radian)."""
    try:
        data = request.get_json()
        mode = data.get("mode", "degree")
        calculator.set_angle_mode(mode)
        
        return jsonify({
            "success": True,
            "mode": mode
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

@app.route("/api/history", methods=["GET"])
def api_history():
    """Get calculation history."""
    return jsonify({
        "success": True,
        "history": calculator.get_history()
    })

@app.route("/api/history", methods=["DELETE"])
def api_clear_history():
    """Clear calculation history."""
    calculator.clear_history()
    return jsonify({
        "success": True,
        "message": "History cleared"
    })

@app.route("/api/memory", methods=["GET"])
def api_get_memory():
    """Get memory value."""
    return jsonify({
        "success": True,
        "memory": calculator.memory_recall()
    })

@app.route("/api/memory/clear", methods=["POST"])
def api_memory_clear():
    """Clear memory."""
    calculator.memory_clear()
    return jsonify({
        "success": True,
        "message": "Memory cleared"
    })

@app.route("/api/memory/add", methods=["POST"])
def api_memory_add():
    """Add to memory."""
    try:
        data = request.get_json()
        value = float(data.get("value", 0))
        calculator.memory_add(value)
        
        return jsonify({
            "success": True,
            "memory": calculator.memory_recall()
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

@app.route("/api/memory/subtract", methods=["POST"])
def api_memory_subtract():
    """Subtract from memory."""
    try:
        data = request.get_json()
        value = float(data.get("value", 0))
        calculator.memory_subtract(value)
        
        return jsonify({
            "success": True,
            "memory": calculator.memory_recall()
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

@app.route("/api/memory/store", methods=["POST"])
def api_memory_store():
    """Store value in memory."""
    try:
        data = request.get_json()
        value = float(data.get("value", 0))
        calculator.memory_store(value)
        
        return jsonify({
            "success": True,
            "memory": calculator.memory_recall()
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 400

if __name__ == "__main__":
    app.run(debug=True)
