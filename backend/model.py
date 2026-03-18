import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import r2_score, mean_squared_error, mean_absolute_error
import joblib


class LaptopPricePredictor:
    def __init__(self):
        self.label_encoders = {}
        self.model = None
        self.feature_names = None

    # ==============================
    # 🔧 DATA PREPROCESSING
    # ==============================
    def load_and_preprocess(self, data_path):
        df = pd.read_csv(data_path)

        if 'Unnamed: 0' in df.columns:
            df.drop('Unnamed: 0', axis=1, inplace=True)

        # Clean columns
        df['Ram'] = df['Ram'].str.replace('GB', '').astype(int)
        df['Weight'] = df['Weight'].str.replace('kg', '').astype(float)

        # Screen features
        df['Touchscreen'] = df['ScreenResolution'].apply(lambda x: 1 if 'Touchscreen' in x else 0)
        df['Ips'] = df['ScreenResolution'].apply(lambda x: 1 if 'IPS' in x else 0)

        df['X_res'] = df['ScreenResolution'].str.extract(r'(\d+)x', expand=False).astype(int)
        df['Y_res'] = df['ScreenResolution'].str.extract(r'x(\d+)', expand=False).astype(int)

        df['ppi'] = np.sqrt(df['X_res']**2 + df['Y_res']**2) / df['Inches']

        # CPU
        df['Cpu brand'] = df['Cpu'].apply(
            lambda x: 'Intel Core i7' if 'i7' in x else
                      'Intel Core i5' if 'i5' in x else
                      'Intel Core i3' if 'i3' in x else
                      'Other Intel Processor' if 'Intel' in x else
                      'AMD Processor'
        )

        df['Cpu_gen'] = df['Cpu'].str.extract(r'(\d+)').fillna(0).astype(int)

        # Storage
        df['HDD'] = df['Memory'].str.contains('HDD').astype(int) * 1000
        df['SSD'] = df['Memory'].str.contains('SSD').astype(int) * 256

        # GPU
        df['Gpu brand'] = df['Gpu'].apply(lambda x: x.split()[0])

        gpu_dict = {
            'Intel': 0.0,
            'AMD': 0.45,
            'Nvidia': 1.0,
            'ARM': 0.0
        }
        df['Gpu_score'] = df['Gpu brand'].map(gpu_dict).fillna(0.0)

        # OS
        df['os'] = df['OpSys'].apply(
            lambda x: 'Windows' if 'Windows' in x else
                      'macOS' if 'macOS' in x else
                      'Others/No OS'
        )

        # Final dataset
        final_cols = [
            'Company', 'TypeName', 'Ram', 'Weight',
            'Touchscreen', 'Ips', 'ppi',
            'Cpu brand', 'Cpu_gen',
            'HDD', 'SSD',
            'Gpu brand', 'Gpu_score',
            'os', 'Price'
        ]

        return df[final_cols]

    # ==============================
    # 🏋️ TRAIN MODEL
    # ==============================
    def train(self, data_path='laptop_data.csv'):
        print("🚀 Loading and preprocessing data...")
        df = self.load_and_preprocess(data_path)

        feature_cols = [
            'Company', 'TypeName', 'Ram', 'Weight',
            'Touchscreen', 'Ips', 'ppi',
            'Cpu brand', 'Cpu_gen',
            'HDD', 'SSD',
            'Gpu brand', 'Gpu_score',
            'os'
        ]

        X = df[feature_cols]
        y = np.log(df['Price'])

        # Encode categorical
        X_encoded = X.copy()
        for col in ['Company', 'TypeName', 'Cpu brand', 'Gpu brand', 'os']:
            le = LabelEncoder()
            X_encoded[col] = le.fit_transform(X_encoded[col].astype(str))
            self.label_encoders[col] = le

        # Split
        X_train, X_test, y_train, y_test = train_test_split(
            X_encoded, y, test_size=0.2, random_state=42
        )

        print("🏋️ Training Random Forest...")
        self.model = RandomForestRegressor(
            n_estimators=200,
            max_depth=None,
            random_state=42
        )

        self.model.fit(X_train, y_train)

        # Predictions
        y_train_pred = self.model.predict(X_train)
        y_test_pred = self.model.predict(X_test)

        # ==============================
        # 📊 METRICS
        # ==============================
        print("\n📊 MODEL PERFORMANCE")
        print("=================================")

        print(f"Train R² : {r2_score(y_train, y_train_pred):.4f}")
        print(f"Test  R² : {r2_score(y_test, y_test_pred):.4f}")

        rmse = np.sqrt(mean_squared_error(y_test, y_test_pred))
        mae = mean_absolute_error(y_test, y_test_pred)

        print(f"RMSE     : {rmse:.4f}")
        print(f"MAE      : {mae:.4f}")

        self.feature_names = feature_cols

        return r2_score(y_test, y_test_pred)

    # ==============================
    # 🔮 PREDICT
    # ==============================
    def predict(self, data):
        if self.model is None:
            raise ValueError("❌ Model not trained!")

        if isinstance(data, dict):
            df = pd.DataFrame([data])
        else:
            df = data.copy()

        # Encode categorical
        df_encoded = df.copy()
        for col in ['Company', 'TypeName', 'Cpu brand', 'Gpu brand', 'os']:
            if col in self.label_encoders:
                df_encoded[col] = self.label_encoders[col].transform(
                    df_encoded[col].astype(str)
                )

        log_price = self.model.predict(df_encoded[self.feature_names])[0]
        price = np.exp(log_price)

        return round(price, 2)

    # ==============================
    # 💾 SAVE / LOAD
    # ==============================
    def save(self, filepath="laptop_price_model.pkl"):
        joblib.dump({
            'model': self.model,
            'label_encoders': self.label_encoders,
            'feature_names': self.feature_names
        }, filepath)
        print(f"💾 Model saved to {filepath}")

    @classmethod
    def load(cls, filepath="laptop_price_model.pkl"):
        data = joblib.load(filepath)
        predictor = cls()
        predictor.model = data['model']
        predictor.label_encoders = data['label_encoders']
        predictor.feature_names = data['feature_names']
        print(f"📂 Model loaded from {filepath}")
        return predictor


# ==============================
# 🚀 RUN TRAINING
# ==============================
if __name__ == "__main__":
    predictor = LaptopPricePredictor()

    try:
        score = predictor.train('laptop_data.csv')
        predictor.save('laptop_price_model.pkl')

        print("\n🎉 MODEL READY FOR API")

        # Test sample
        sample = {
            'Company': 'Dell',
            'TypeName': 'Ultrabook',
            'Ram': 8,
            'Weight': 1.4,
            'Touchscreen': 0,
            'Ips': 1,
            'ppi': 141,
            'Cpu brand': 'Intel Core i5',
            'Cpu_gen': 5,
            'HDD': 0,
            'SSD': 256,
            'Gpu brand': 'Intel',
            'Gpu_score': 0.0,
            'os': 'Windows'
        }

        price = predictor.predict(sample)
        print(f"\n🧪 Test Prediction: ₹{price:,}")

    except FileNotFoundError:
        print("❌ Place laptop_data.csv in this folder and run again.")