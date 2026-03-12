# app.py - COMPLETE FLASK API FOR YOUR REACT FRONTEND
from flask import Flask, request, jsonify
from flask_cors import CORS
from model import LaptopPricePredictor
import os

app = Flask(__name__)
CORS(app)  # Allow React frontend to connect

# Load model at startup
print("🚀 Loading model...")
predictor = LaptopPricePredictor.load('laptop_price_model.pkl')
print("✅ Model loaded successfully!")

@app.route("/")
def home():
    return jsonify({
        "message": "Laptop Price Predictor API is running!",
        "status": "ready",
        "endpoint": "/predict"
    })

@app.route("/predict", methods=["POST"])
def predict():
    try:
        # Get JSON data from React frontend
        data = request.get_json()
        
        # Validate all required fields exist
        required_fields = [
            'Company', 'TypeName', 'Ram', 'Weight', 'Touchscreen', 'Ips', 
            'ppi', 'Cpu_brand', 'Cpu_gen', 'HDD', 'SSD', 'Gpu_brand', 
            'Gpu_score', 'os'
        ]
        
        missing = [field for field in required_fields if field not in data]
        if missing:
            return jsonify({
                "success": False,
                "error": f"Missing fields: {missing}"
            }), 400
        
        # Fix column name for model (Cpu_brand → Cpu brand)
        if 'Cpu_brand' in data:
            data['Cpu brand'] = data['Cpu_brand']
            del data['Cpu_brand']
        
        if 'Gpu_brand' in data:
            data['Gpu brand'] = data['Gpu_brand']
            del data['Gpu_brand']
        
        # Predict price
        price = predictor.predict(data)
        
        return jsonify({
            "success": True,
            "price": price,
            "message": "Price predicted successfully!",
            "currency": "₹"
        })
        
    except KeyError as e:
        return jsonify({
            "success": False,
            "error": f"Missing field: {str(e)}"
        }), 400
        
    except ValueError as e:
        return jsonify({
            "success": False,
            "error": f"Invalid data: {str(e)}"
        }), 400
        
    except Exception as e:
        return jsonify({
            "success": False,
            "error": f"Prediction failed: {str(e)}"
        }), 500

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5000, debug=True)
