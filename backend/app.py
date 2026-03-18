from flask import Flask, request, jsonify
from flask_cors import CORS
from model import LaptopPricePredictor
import numpy as np

app = Flask(__name__)
CORS(app)

print("🚀 Loading model...")
predictor = LaptopPricePredictor.load('laptop_price_model.pkl')
print("✅ Model loaded successfully!")


# ✅ PREPROCESS INPUT (CRITICAL FIX)
def preprocess_input(data):
    # Rename keys
    data['Cpu brand'] = data.pop('Cpu_brand')
    data['Gpu brand'] = data.pop('Gpu_brand')

    # ✅ CPU GEN (approximation based on brand)
    cpu_map = {
        'Intel Core i7': 7,
        'Intel Core i5': 5,
        'Intel Core i3': 3,
        'Other Intel Processor': 4,
        'AMD Processor': 5
    }
    data['Cpu_gen'] = cpu_map.get(data['Cpu brand'], 0)

    # ✅ GPU SCORE (same as training)
    gpu_dict = {
        'Intel': 0.0,
        'AMD': 0.45,
        'Nvidia': 1.0,
        'ARM': 0.0
    }
    data['Gpu_score'] = gpu_dict.get(data['Gpu brand'], 0.0)

    return data


@app.route("/")
def home():
    return jsonify({
        "message": "Laptop Price Predictor API is running!",
        "status": "ready"
    })


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        required_fields = [
            'Company', 'TypeName', 'Ram', 'Weight', 'Touchscreen',
            'Ips', 'ppi', 'Cpu_brand', 'Gpu_brand',
            'HDD', 'SSD', 'os'
        ]

        missing = [f for f in required_fields if f not in data]
        if missing:
            return jsonify({"success": False, "error": f"Missing fields: {missing}"}), 400

        # Convert types
        for field in ['Ram', 'Weight', 'Touchscreen', 'Ips', 'ppi', 'HDD', 'SSD']:
            data[field] = float(data[field])

        # ✅ Add derived features
        data = preprocess_input(data)

        price = predictor.predict(data)

        return jsonify({
            "success": True,
            "price": price
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True)