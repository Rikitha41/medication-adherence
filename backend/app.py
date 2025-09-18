from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

# Database config
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:root@localhost/medication_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# Patient Model
class Patient(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    age = db.Column(db.Integer, nullable=False)

# Create all tables
with app.app_context():
    db.create_all()

# ✅ Route to add a patient
@app.route('/add_patient', methods=['POST'])
def add_patient():
    data = request.json
    new_patient = Patient(name=data['name'], age=data['age'])
    db.session.add(new_patient)
    db.session.commit()
    return jsonify({"message": "Patient added successfully!"}), 201

# ✅ Route to get all patients
@app.route('/patients', methods=['GET'])
def get_patients():
    patients = Patient.query.all()
    result = [{"id": p.id, "name": p.name, "age": p.age} for p in patients]
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
