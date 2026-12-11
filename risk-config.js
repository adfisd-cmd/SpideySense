/* RISK CONFIG
   Weights are percentages and total 100. 0 = field left out of the score.
   Score values are 0 (lowest risk) to 100 (highest risk), including age bands.
   Final score = sum(weight × fieldScore) / sum(weight) over answered fields.
   If BMI is under scoring.bmi.underweight.below, the final score is multiplied
   by its multiplier (capped at 100). Race is collected but never scored.
   Edit with config-editor.html, or by hand if you prefer.
   NOTE: values are placeholders, not clinically validated. */

window.RISK_CONFIG = {
  "theme": {
    "accent": "#b3d7ff"
  },
  "weights": {
    "age": 20,
    "gender": 2,
    "height": 0,
    "weight": 5,
    "surgeryType": 8,
    "surgeryDate": 0,
    "anesthesia": 0,
    "delirium": 20,
    "cognitive": 20,
    "diabetes": 4,
    "bloodPressure": 3,
    "heart": 6,
    "respiratory": 5,
    "kidney": 7
  },
  "scoreMaps": {
    "gender": {
      "Female": 33,
      "Male": 67
    },
    "surgeryType": {
      "None": 0,
      "Minor / outpatient": 25,
      "Orthopedic": 50,
      "Abdominal": 60,
      "Vascular": 80,
      "Neurosurgery": 85,
      "Thoracic": 75,
      "Cardiac": 90
    },
    "anesthesia": {
      "Local": 15,
      "Sedation (MAC)": 35,
      "Regional (spinal / epidural)": 40,
      "Combined": 60,
      "General": 70
    },
    "delirium": {
      "No": 0,
      "Unsure": 50,
      "Yes": 100
    },
    "cognitive": {
      "Normal": 0,
      "Mild impairment": 40,
      "Moderate impairment": 70,
      "Severe impairment": 100
    },
    "diabetes": {
      "None": 0,
      "Pre-diabetes": 25,
      "Type 2, controlled": 50,
      "Insulin-dependent": 75,
      "Uncontrolled": 100
    },
    "bloodPressure": {
      "Normal": 0,
      "Elevated": 25,
      "Stage 1 hypertension": 50,
      "Stage 2 hypertension": 80,
      "Hypertensive crisis": 100
    },
    "heart": {
      "None": 0,
      "Mild": 40,
      "Moderate": 70,
      "Severe": 100
    },
    "respiratory": {
      "None": 0,
      "Mild": 40,
      "Moderate": 70,
      "Severe": 100
    },
    "kidney": {
      "None": 0,
      "Mild": 40,
      "Moderate": 70,
      "Severe": 100
    }
  },
  "scoring": {
    "age": {
      "bands": [
        {
          "maxAge": 6,
          "score": 17
        },
        {
          "maxAge": 17,
          "score": 8
        },
        {
          "maxAge": 39,
          "score": 8
        },
        {
          "maxAge": 59,
          "score": 25
        },
        {
          "maxAge": 69,
          "score": 50
        },
        {
          "maxAge": 79,
          "score": 67
        },
        {
          "maxAge": 89,
          "score": 83
        },
        {
          "maxAge": 999,
          "score": 100
        }
      ]
    },
    "height": {
      "ideal": 170,
      "range": 40
    },
    "bmi": {
      "ideal": 22,
      "range": 15,
      "underweight": {
        "below": 18.5,
        "multiplier": 2.5
      }
    },
    "surgeryRecency": [
      {
        "maxMonths": 3,
        "score": 100
      },
      {
        "maxMonths": 12,
        "score": 70
      },
      {
        "maxMonths": 60,
        "score": 40
      },
      {
        "maxMonths": 72,
        "score": 15
      }
    ]
  },
  "bands": [
    {
      "max": 33,
      "label": "Lower risk",
      "color": "#1f8a70"
    },
    {
      "max": 66,
      "label": "Moderate risk",
      "color": "#d98e04"
    },
    {
      "max": 100,
      "label": "Higher risk",
      "color": "#c8433d"
    }
  ],
  "noSurgeryValue": "None",
  "options": {
    "race": [
      "American Indian or Alaska Native",
      "Asian",
      "Black or African American",
      "Native Hawaiian or Pacific Islander",
      "White"
    ]
  }
};
