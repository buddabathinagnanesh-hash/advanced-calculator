# Quick Start Guide

## Running the Calculator

### Option 1: Command Line (Recommended)

```bash
# Navigate to project directory
cd c:\Users\Lohith\calculator_app

# Activate virtual environment
venv\Scripts\activate

# Run the server
python app.py

# Open browser to http://127.0.0.1:5000
```

### Option 2: Using VS Code

1. Open the project folder in VS Code
2. Open integrated terminal (Ctrl+`)
3. Run: `python app.py`
4. Click the link in terminal or go to `http://127.0.0.1:5000`

---

## What You Can Do

### Basic Mode (Default)
- Numbers: Click buttons or use keyboard (0-9)
- Operations: +, −, ×, ÷
- Functions: √, x², 1/x, %
- Brackets: ( )
- Clear: C button or Esc key

### Scientific Mode
- Click "Scientific" button to enable
- Additional functions: sin, cos, tan, log, ln
- Constants: π, e
- Power: x^y
- Factorial: !
- Angle mode: Switch between degrees and radians

### Memory
- M+: Add to memory
- M−: Subtract from memory
- MR: Recall memory
- MC: Clear memory

### History
- Click 📋 button to toggle history panel
- Click any history item to use its result
- Clear history with "Clear" button

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `0-9` | Numbers |
| `.` | Decimal |
| `+` `-` `*` `/` | Operators |
| `Enter` `=` | Calculate |
| `Backspace` | Delete |
| `Esc` | Clear |
| `(` `)` | Brackets |
| `%` | Percent |

---

## Example Calculations

| Expression | Result |
|-----------|--------|
| `2 + 3 * 4` | 14 |
| `(2 + 3) * 4` | 20 |
| `10 / 2` | 5 |
| `2 ^ 3` | 8 |
| `sqrt(16)` | 4 |
| `5!` | 120 |
| `sin(90)` | 1 (degrees) |
| `log(100)` | 2 |
| `π * 2` | 6.28... |

---

## Troubleshooting

**Problem**: Server won't start
- **Solution**: Make sure Python 3.9+ is installed and venv is activated

**Problem**: Flask not found
- **Solution**: Run `pip install flask`

**Problem**: Port 5000 already in use
- **Solution**: Kill process: `lsof -ti:5000 | xargs kill -9` (Mac/Linux)

**Problem**: Buttons not responsive
- **Solution**: Refresh browser (Ctrl+R or Cmd+R)

---

## File Organization

```
calculator_app/
├── app.py                    # Flask server
├── calculator_engine.py      # Math engine
├── README.md                 # Full documentation
├── COMPLETION_CHECKLIST.md   # This checklist
├── templates/
│   └── index.html           # Web UI
└── static/
    ├── css/style.css        # Styling
    └── js/calculator.js     # JavaScript logic
```

---

## Features at a Glance

✅ Basic arithmetic operations
✅ Scientific functions (sin, cos, tan, log, ln)
✅ Expression parsing with brackets
✅ Factorial and power operations
✅ Full keyboard support
✅ History tracking
✅ Memory operations
✅ Beautiful dark theme
✅ Responsive design
✅ Mobile friendly
✅ Professional UI/UX

---

## Next Steps

1. **Test it**: Try all the examples above
2. **Use it**: It's a fully functional calculator
3. **Customize**: Edit CSS in `static/css/style.css` for colors
4. **Deploy**: Share on GitHub or deploy online
5. **Extend**: Add more features as needed

---

**Ready to calculate? Start the server and begin!**

For full documentation, see [README.md](README.md)
For completion details, see [COMPLETION_CHECKLIST.md](COMPLETION_CHECKLIST.md)
