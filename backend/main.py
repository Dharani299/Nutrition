from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/recommend', methods=['POST'])
def get_recommendation():
    data = request.get_json()
    
    # Extract data
    name = data.get('name', 'User')
    age = int(data.get('age', 25))
    gender = data.get('gender', 'Male')
    height = float(data.get('height', 170))
    weight = float(data.get('weight', 70))
    activity_level = data.get('activityLevel', 'Moderate')
    goal = data.get('goal', 'Maintain Weight')
    sleep_hours = float(data.get('sleepHours', 8))

    # BMI Calculation
    height_m = height / 100
    bmi = round(weight / (height_m * height_m), 1)
    
    if bmi < 18.5:
        bmi_category = "Underweight"
        bmi_color = "#3b82f6"
    elif bmi < 25:
        bmi_category = "Normal"
        bmi_color = "#10b981"
    elif bmi < 30:
        bmi_category = "Overweight"
        bmi_color = "#f59e0b"
    else:
        bmi_category = "Obese"
        bmi_color = "#ef4444"

    # BMR (Harris-Benedict)
    if gender == "Male":
        bmr = 88.36 + (13.4 * weight) + (4.8 * height) - (5.7 * age)
    else:
        bmr = 447.6 + (9.2 * weight) + (3.1 * height) - (4.3 * age)
    
    # TDEE (Calorie Needs)
    multipliers = {"Sedentary": 1.2, "Moderate": 1.55, "Active": 1.9}
    tdee = bmr * multipliers.get(activity_level, 1.55)
    
    # Goal Adjustments
    if goal == "Weight Loss":
        tdee -= 500
    elif goal == "Weight Gain":
        tdee += 500
        
    # Recommendation Logic
    if bmi >= 25:
        diet_type = "Low Carb High Protein Diet"
        diet_desc = "Focus on lean meats, vegetables, and healthy fats while reducing processed starches."
    elif bmi < 18.5:
        diet_type = "High Calorie Diet"
        diet_desc = "Increase intake of healthy fats, complex carbs, and high-protein foods to gain healthy weight."
    else:
        diet_type = "Balanced Diet"
        diet_desc = "Maintain a healthy mix of carbohydrates, proteins, and fats with a focus on whole foods."
        
    meal_plan = {
        "Breakfast": {"items": "Oatmeal with nuts & fruits", "quantity": "250g", "time": "8:00 AM"},
        "Lunch": {"items": "Grilled Chicken with brown rice & veggies", "quantity": "400g", "time": "1:30 PM"},
        "Dinner": {"items": "Baked Fish with quinoa salad", "quantity": "350g", "time": "8:00 PM"},
        "Snacks": {"items": "Greek yogurt or a handful of almonds", "quantity": "150g", "time": "4:30 PM"}
    }

    return jsonify({
        "summary": {
            "bmi": bmi,
            "bmiCategory": bmi_category,
            "bmiColor": bmi_color,
            "bmr": round(bmr),
            "tdee": round(tdee),
            "water": round(weight * 0.033, 1)
        },
        "diet": {
            "type": diet_type,
            "description": diet_desc,
            "meals": meal_plan
        },
        "tips": {
            "sleep": f"Ensure you get at least {sleep_hours} hours of quality sleep.",
            "general": f"Stick to your recommended {round(tdee)} calories for optimal results."
        }
    })

if __name__ == "__main__":
    app.run(port=8000, debug=True)
