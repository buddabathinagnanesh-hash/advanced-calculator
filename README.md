# Advanced Calculator 🧮

A professional, feature-rich calculator web application built with **Flask**, **Python**, and **Vanilla JavaScript**. Featuring a sleek dark theme, scientific functions, calculation history, memory operations, and full keyboard support.

## 🌟 Features

### Phase 1: Core Functionality ✅
- ✅ **Basic Arithmetic**: Addition, subtraction, multiplication, division
- ✅ **Brackets** `( )` - Full expression parsing support
- ✅ **Percentage** `%` - Quick percentage calculations
- ✅ **Power Operations**: `x²`, `x³`, `x^y` - Exponential calculations
- ✅ **Square Root** `√` - Radical operations
- ✅ **Factorial** `!` - Calculate factorials (0-170)
- ✅ **Decimal Precision Control** - Adjustable decimal places (0-15)
- ✅ **Keyboard Input Support** - Full keyboard integration
- ✅ **Error Handling** - Division by zero, invalid syntax detection

### Phase 2: Scientific Calculator Mode ✅
- ✅ **Toggle Switch**: Basic ↔ Scientific mode
- ✅ **Trigonometric Functions**: `sin`, `cos`, `tan`
- ✅ **Logarithmic Functions**: `log` (base 10), `ln` (natural log)
- ✅ **Mathematical Constants**: `π` (pi), `e` (Euler's number)
- ✅ **Angle Mode**: Degree/Radian toggle for trigonometric operations
- ✅ **Reciprocal** `1/x` - Quick reciprocal calculations

### Phase 3: Professional UI/UX ✅
- ✅ **Dark Theme** - Beautiful, easy-on-eyes dark mode (default)
- ✅ **Smooth Button Animations** - Hover effects and transitions
- ✅ **Ripple Effect** - Professional button press animation
- ✅ **Responsive Layout** - Works on mobile, tablet, and desktop
- ✅ **Dual Display**: Shows current expression and evaluated result
- ✅ **Collapsible History Panel** - View calculation history

### Phase 4: History & Memory ✅
- ✅ **Calculation History** - Full history of all calculations
- ✅ **Clear History** - One-click history clearing
- ✅ **Memory Operations**:
  - **MC** (Memory Clear) - Clear memory value
  - **MR** (Memory Recall) - Retrieve stored value
  - **M+** (Memory Add) - Add current value to memory
  - **M-** (Memory Subtract) - Subtract current value from memory

### Phase 5: Clean Code Structure ✅
- ✅ **Separation of Concerns**: Backend logic vs. UI
- ✅ **calculator_engine.py** - Dedicated calculation engine
- ✅ **Modular JavaScript** - Class-based calculator logic
- ✅ **RESTful API** - Clean API endpoints
- ✅ **Professional Code Comments** - Clear documentation

### Phase 6: Advanced Features ✅
- ✅ **Expression Parsing** - Real calculator-style parsing
- ✅ **Keyboard Shortcuts**:
  - `Enter` or `=` - Calculate result
  - `Backspace` - Delete last character
  - `Escape` - Clear all
  - `+`, `-`, `*`, `/`, `^` - Operators
  - `(`, `)` - Brackets
  - `%` - Percentage
- ✅ **ANS Button** - Insert last answer
- ✅ **Result Rounding** - Automatic precision management
- ✅ **Last Answer Support** - Easy reference to previous result

## 🎨 UI/UX Highlights

- **Dark Theme**: Gradient background with carefully chosen colors
- **Responsive Design**: Adapts from 320px (mobile) to 1920px+ (desktop)
- **Professional Color Scheme**:
  - Primary: `#1a1a1a` (dark background)
  - Accent: `#ff6b5b` (coral red for equals)
  - Secondary: `#4a9eff` (sky blue for operators)
  - Tertiary: `#6ec96e` (green for scientific)
- **Smooth Transitions**: 0.15s-0.3s timing for animations
- **Accessibility**: High contrast, clear button labels

## 🛠 Tech Stack

### Backend
- **Framework**: Flask (Python web framework)
- **Language**: Python 3.13
- **Math Operations**: Python `math` module
- **Expression Parsing**: Python `eval()` with restricted namespace
- **API**: RESTful JSON endpoints

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables and Grid
- **JavaScript (Vanilla)**: ES6+ with class-based architecture
- **No External Dependencies**: Pure HTML/CSS/JS (no jQuery, Bootstrap, etc.)

## 📋 Project Structure

```
calculator_app/
├── app.py                      # Flask application & API endpoints
├── calculator_engine.py        # Core calculation logic
├── templates/
│   └── index.html             # Main HTML template
├── static/
│   ├── css/
│   │   └── style.css          # Professional dark theme styles
│   └── js/
│       └── calculator.js      # UI logic & event handling
├── venv/                       # Python virtual environment
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- pip (Python package manager)

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd calculator_app
   ```

2. **Create virtual environment** (if not exists):
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment**:
   - **Windows**:
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies**:
   ```bash
   pip install flask
   ```

5. **Run the application**:
   ```bash
   python app.py
   ```

6. **Open in browser**:
   ```
   http://127.0.0.1:5000
   ```

## 📖 Usage

### Basic Mode
1. **Enter numbers** using number buttons or keyboard
2. **Select operator** (+, −, ×, ÷)
3. **Press equals** (=) or `Enter` to calculate
4. **Clear** with `C` button or `Escape` key

### Scientific Mode
1. Click **Scientific** mode toggle
2. Additional buttons appear for:
   - Trigonometric: `sin`, `cos`, `tan`
   - Logarithmic: `log`, `ln`
   - Special: `!` (factorial), `^` (power)
3. Use **Angle Toggle** (°/rad) for trig functions
4. Insert constants: `π`, `e`

### Advanced Operations
- **Brackets**: Use `(` and `)` for order of operations
- **Factorials**: Type number and press `!`
- **Percentages**: Use `%` button
- **Reciprocals**: Use `1/x` button
- **Memory**: Use M+, M−, MR, MC buttons
- **History**: Click 📋 button to view/manage history

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `0-9` | Number input |
| `.` | Decimal point |
| `+`, `-`, `*`, `/` | Operators |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete last digit |
| `Escape` | Clear all |
| `(`, `)` | Brackets |
| `%` | Percentage |

## 🔧 API Endpoints

### Calculation Endpoints
- **POST** `/api/calculate` - Evaluate full expression
  ```json
  {"expression": "2+2*5"}
  ```

- **POST** `/api/simple-calculate` - Binary operations
  ```json
  {"a": 10, "b": 5, "operator": "+"}
  ```

- **POST** `/api/unary-operation` - Single value operations
  ```json
  {"value": 16, "operation": "sqrt"}
  ```

### Settings Endpoints
- **POST** `/api/set-precision` - Set decimal precision
- **POST** `/api/set-angle-mode` - Set degree/radian mode

### History Endpoints
- **GET** `/api/history` - Retrieve all history
- **DELETE** `/api/history` - Clear all history

### Memory Endpoints
- **GET** `/api/memory` - Get current memory value
- **POST** `/api/memory/clear` - Clear memory
- **POST** `/api/memory/add` - Add to memory
- **POST** `/api/memory/subtract` - Subtract from memory
- **POST** `/api/memory/store` - Store value in memory

## 🎯 Supported Operations

### Binary Operations
- Addition: `+`
- Subtraction: `-`
- Multiplication: `*`
- Division: `/`
- Modulo: `%`
- Power: `^`

### Unary Operations
- Square Root: `sqrt(x)`
- Square: `x²`
- Cube: `x³`
- Factorial: `x!`
- Sine: `sin(x)`
- Cosine: `cos(x)`
- Tangent: `tan(x)`
- Logarithm (base 10): `log(x)`
- Natural Logarithm: `ln(x)`
- Reciprocal: `1/x`

### Constants
- π (Pi): `3.14159...`
- e (Euler's): `2.71828...`

## 🎓 Example Calculations

| Expression | Result |
|-----------|--------|
| `(2 + 3) * 4` | `20` |
| `sqrt(16)` | `4` |
| `2^8` | `256` |
| `5!` | `120` |
| `sin(90)` | `1` (in degrees) |
| `log(100)` | `2` |
| `π * 2` | `6.28318...` |

## 🚀 Performance Features

- **Instant Calculations**: Real-time result computation
- **Optimized Parsing**: Efficient expression evaluation
- **Memory Efficient**: Lightweight backend engine
- **Smooth UI**: 60fps animations and transitions
- **Quick Keyboard Response**: Sub-100ms key handling

## 📱 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome/Edge | ✅ Full support |
| Firefox | ✅ Full support |
| Safari | ✅ Full support |
| Opera | ✅ Full support |
| IE 11 | ❌ Not supported |

## 🎨 Customization

### Change Color Scheme
Edit `static/css/style.css` CSS variables (lines 11-25):
```css
:root {
    --bg-primary: #1a1a1a;      /* Main background */
    --accent-primary: #ff6b5b;  /* Equals button */
    --accent-secondary: #4a9eff;/* Operators */
    /* ... more variables ... */
}
```

### Adjust Button Sizes
Modify button padding in `static/css/style.css`:
```css
button {
    padding: 16px 12px;  /* Adjust for different screen sizes */
    font-size: 18px;
}
```

## 🐛 Known Limitations

- Maximum factorial: 170! (mathematical limit)
- Floating-point precision: ±15 decimal places
- Expression complexity: Reasonable bracket nesting only
- Memory value: Single floating-point number

## 🔮 Future Improvements

- [ ] **Themes**: Light theme toggle, custom color schemes
- [ ] **Units Conversion**: Length, weight, temperature converters
- [ ] **Graph Plotting**: Visualize mathematical functions
- [ ] **Expression History**: Save/load previous calculations
- [ ] **Advanced Statistics**: Mean, median, mode, standard deviation
- [ ] **Programmer Mode**: Binary, hexadecimal, octal conversions
- [ ] **Multi-line Calculations**: Compound calculations
- [ ] **Mobile App**: Native iOS/Android applications
- [ ] **Offline Support**: Service worker for offline usage
- [ ] **Keyboard Layouts**: Support for international keyboards

## 📄 License

This project is free to use and modify for educational and personal purposes.

## 👨‍💻 Author

Created as a professional portfolio project demonstrating:
- Full-stack web development
- Modern UI/UX design
- Clean code architecture
- API design principles
- Responsive web design

## 🤝 Contributing

Suggestions and improvements are welcome! Feel free to:
- Report bugs
- Suggest features
- Improve documentation
- Optimize performance

## 📞 Support

For issues or questions:
1. Check existing examples in this README
2. Review the code comments in source files
3. Test with keyboard shortcuts
4. Verify browser compatibility

---

**Version**: 1.0.0  
**Last Updated**: December 2025  
**Status**: Production Ready ✅
"# advanced-calculator" 
