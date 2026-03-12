# model.py - COMPLETE WORKING VERSION
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, OneHotEncoder
import joblib

class LaptopPricePredictor:
    def __init__(self):
        self.label_encoders = {}
        self.model = None
        self.feature_names = None
        
    def load_and_preprocess(self, data_path):
        """Load raw CSV and apply ALL preprocessing steps from notebook"""
        df = pd.read_csv(data_path)
        
        # Drop unnamed column
        if 'Unnamed: 0' in df.columns:
            df = df.drop('Unnamed: 0', axis=1)
        
        # 1. Clean Ram and Weight (already done in frontend)
        df['Ram'] = df['Ram'].str.replace('GB', '').astype(int)
        df['Weight'] = df['Weight'].str.replace('kg', '').astype(float)
        
        # 2. Touchscreen and IPS
        df['Touchscreen'] = df['ScreenResolution'].apply(lambda x: 1 if 'Touchscreen' in x else 0)
        df['Ips'] = df['ScreenResolution'].apply(lambda x: 1 if 'IPS' in x else 0)
        
        # 3. PPI calculation
        df['X_res'] = df['ScreenResolution'].str.extract('(\d+)x', expand=False).astype(int)
        df['Y_res'] = df['ScreenResolution'].str.extract('x(\d+)', expand=False).astype(int)
        df['ppi'] = np.sqrt(df['X_res']**2 + df['Y_res']**2) / df['Inches']
        
        # 4. CPU processing
        df['Cpu brand'] = df['Cpu'].apply(lambda x: 'Intel Core i7' if 'i7' in x else 
                                        'Intel Core i5' if 'i5' in x else 
                                        'Intel Core i3' if 'i3' in x else 
                                        'Other Intel Processor' if 'Intel' in x else 'AMD Processor')
        
        # Simple CPU generation (extract number from model)
        df['Cpu_gen'] = df['Cpu'].str.extract('(\d+)').fillna(0).astype(int)
        
        # 5. Memory processing
        df['HDD'] = df['Memory'].str.contains('HDD').apply(lambda x: 1 if x else 0)
        df['SSD'] = df['Memory'].str.contains('SSD').apply(lambda x: 1 if x else 0)
        # Convert to GB sizes (simplified)
        df['HDD'] = df['HDD'] * 1000  # Assume 1TB
        df['SSD'] = df['SSD'] * 256   # Assume 256GB
        
        # 6. GPU processing
        df['Gpu brand'] = df['Gpu'].apply(lambda x: x.split()[0])
        
        # Simplified GPU score mapping
        gpu_dict = {'Intel': 0.0, 'AMD': 0.45, 'Nvidia': 1.0, 'ARM': 0.0}
        df['Gpu_score'] = df['Gpu brand'].map(gpu_dict).fillna(0.0)
        
        # 7. OS processing
        df['os'] = df['OpSys'].apply(lambda x: 'Windows' if 'Windows' in x else 
                                   'macOS' if 'macOS' in x else 'Others/No OS')
        
        # Select final columns
        final_cols = ['Company', 'TypeName', 'Ram', 'Weight', 'Touchscreen', 'Ips', 
                     'ppi', 'Cpu brand', 'Cpu_gen', 'HDD', 'SSD', 'Gpu brand', 
                     'Gpu_score', 'os', 'Price']
        df = df[final_cols]
        
        return df
    
    def train(self, data_path='laptop_data.csv'):
        """Train complete model pipeline"""
        print("🚀 Loading and preprocessing data...")
        df = self.load_and_preprocess(data_path)
        
        # Prepare features and target
        feature_cols = ['Company', 'TypeName', 'Ram', 'Weight', 'Touchscreen', 'Ips', 
                       'ppi', 'Cpu brand', 'Cpu_gen', 'HDD', 'SSD', 'Gpu brand', 
                       'Gpu_score', 'os']
        
        X = df[feature_cols]
        y = np.log(df['Price'])  # Log transform target
        
        # Encode categorical variables
        X_encoded = X.copy()
        for col in ['Company', 'TypeName', 'Cpu brand', 'Gpu brand', 'os']:
            le = LabelEncoder()
            X_encoded[col] = le.fit_transform(X_encoded[col].astype(str))
            self.label_encoders[col] = le
        
        # Train/test split
        X_train, X_test, y_train, y_test = train_test_split(
            X_encoded, y, test_size=0.2, random_state=42
        )
        
        # Train Random Forest
        print("🏋️ Training Random Forest...")
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        self.model.fit(X_train, y_train)
        
        # Evaluate
        train_score = self.model.score(X_train, y_train)
        test_score = self.model.score(X_test, y_test)
        self.feature_names = feature_cols
        
        print(f"✅ Training R²: {train_score:.4f}")
        print(f"✅ Test R²: {test_score:.4f}")
        
        return test_score
    
    def predict(self, data):
        """Predict price for single laptop specs"""
        if self.model is None:
            raise ValueError("❌ Model not trained! Run train() first.")
        
        # Convert input to DataFrame
        if isinstance(data, dict):
            df = pd.DataFrame([data])
        else:
            df = data.copy()
        
        # Encode categorical variables (same as training)
        df_encoded = df.copy()
        for col in ['Company', 'TypeName', 'Cpu brand', 'Gpu brand', 'os']:
            if col in self.label_encoders:
                df_encoded[col] = self.label_encoders[col].transform(df_encoded[col].astype(str))
        
        # Predict
        log_price = self.model.predict(df_encoded[self.feature_names])[0]
        price = np.exp(log_price)
        
        return round(price, 2)
    
    def save(self, filepath="laptop_price_model.pkl"):
        """Save model + encoders"""
        joblib.dump({
            'model': self.model,
            'label_encoders': self.label_encoders,
            'feature_names': self.feature_names
        }, filepath)
        print(f"💾 Model saved to {filepath}")
    
    @classmethod
    def load(cls, filepath="laptop_price_model.pkl"):
        """Load trained model"""
        data = joblib.load(filepath)
        predictor = cls()
        predictor.model = data['model']
        predictor.label_encoders = data['label_encoders']
        predictor.feature_names = data['feature_names']
        print(f"📂 Model loaded from {filepath}")
        return predictor

# 🚀 RUN THIS TO CREATE YOUR MODEL
if __name__ == "__main__":
    # Create and train model
    predictor = LaptopPricePredictor()
    
    # Make sure laptop_data.csv is in backend/ folder
    try:
        score = predictor.train('laptop_data.csv')
        predictor.save('laptop_price_model.pkl')
        print("🎉 COMPLETE! Model ready for Flask app.py")
        
        # Quick test
        sample = {
            'Company': 'Dell', 'TypeName': 'Ultrabook', 'Ram': 8, 'Weight': 1.4,
            'Touchscreen': 0, 'Ips': 1, 'ppi': 141, 'Cpu brand': 'Intel Core i5',
            'Cpu_gen': 7, 'HDD': 0, 'SSD': 256, 'Gpu brand': 'Intel', 'Gpu_score': 0.0, 'os': 'Windows'
        }
        price = predictor.predict(sample)
        print(f"🧪 Test prediction: ₹{price:,}")
        
    except FileNotFoundError:
        print("❌ ERROR: Copy laptop_data.csv to backend/ folder first!")
        print("Then run: python model.py")
