/* ==========================================================================
   RISK CONFIG — edit this file to change how the risk score is calculated.
   Keep it in the same folder as index.html.

   Final score = weighted average of every answered field's score (0–100):
       sum(weight × fieldScore) / sum(weight)

   • Weights are PERCENTAGES and should add up to 100%.
   • A weight of 0% removes a field from the score.
   • A higher percentage makes that field count for more.
   • All 15 fields currently share the weight equally (about 6.67% each).

   NOTE: the score values below are PLACEHOLDERS for building and testing the
   form. They are not clinically validated. Replace them with your protocol's
   values before using the score for any real decision.
   ========================================================================== */

window.RISK_CONFIG = {

  /* ---------- 1. WEIGHTS (one per form field, in %, total = 100) ---------- */
  weights: {
    // Basic data
    age: 6.67,
    gender: 6.67,
    race: 6.67,
    height: 6.67,
    weight: 6.67,          // scored from BMI (needs height too)

    // Past data
    surgeryType: 6.67,
    surgeryDate: 6.67,     // scored by how recent the surgery was
    anesthesia: 6.67,

    // Detailed data
    delirium: 6.67,
    cognitive: 6.67,
    diabetes: 6.66,
    bloodPressure: 6.66,
    heart: 6.66,
    respiratory: 6.66,
    kidney: 6.66
  },

  /* ---------- 2. SCORES FOR CHOICE FIELDS (0 = lowest risk, 100 = highest) ----------
     The options shown in the form come from these lists, so you can add,
     rename or remove options here and the form updates automatically. */
  scoreMaps: {
    gender:    { "Female": 50, "Male": 50, "Non-binary": 50, "Other / prefer not to say": 50 },
    race:      { "American Indian or Alaska Native": 50, "Asian": 50, "Black or African American": 50,
                 "Native Hawaiian or Pacific Islander": 50, "White": 50, "Multiracial": 50, "Other": 50 },

    surgeryType: { "None": 0, "Minor / outpatient": 25, "Orthopedic": 50, "Abdominal": 60,
                   "Vascular": 80, "Neurosurgery": 85, "Thoracic": 75, "Cardiac": 90, "Other": 50 },
    anesthesia:  { "Local": 15, "Sedation (MAC)": 35, "Regional (spinal / epidural)": 40,
                   "Combined": 60, "General": 70, "Unknown": 50 },

    delirium:  { "No": 0, "Unsure": 50, "Yes": 100 },
    cognitive: { "Normal": 0, "Mild impairment": 40, "Moderate impairment": 70, "Severe impairment": 100 },
    diabetes:  { "None": 0, "Pre-diabetes": 25, "Type 2, controlled": 50, "Insulin-dependent": 75, "Uncontrolled": 100 },
    bloodPressure: { "Normal": 0, "Elevated": 25, "Stage 1 hypertension": 50, "Stage 2 hypertension": 80, "Hypertensive crisis": 100 },
    heart:       { "None": 0, "Mild": 40, "Moderate": 70, "Severe": 100 },
    respiratory: { "None": 0, "Mild": 40, "Moderate": 70, "Severe": 100 },
    kidney:      { "None": 0, "Mild": 40, "Moderate": 70, "Severe": 100 }
  },

  /* ---------- 3. NUMBER-BASED SCORING ---------- */
  scoring: {
    // Age: scores 0 at `min` or younger, rising evenly to 100 at `max` or older.
    age:    { min: 18, max: 90 },
    // Height: 0 at `ideal`, 100 when `range` cm away from it (either direction).
    height: { ideal: 170, range: 40 },
    // Weight is scored from BMI: 0 at `ideal`, 100 when `range` BMI points away.
    bmi:    { ideal: 22, range: 15 },
    // Time since last surgery: first row whose maxMonths is >= months since surgery wins.
    surgeryRecency: [
      { maxMonths: 3,    score: 100 },
      { maxMonths: 12,   score: 70 },
      { maxMonths: 60,   score: 40 },
      { maxMonths: 9999, score: 15 }
    ]
  },

  /* ---------- 4. RISK BANDS (score at or below `max`) ---------- */
  bands: [
    { max: 33,  label: "Lower risk",    color: "#1f8a70" },
    { max: 66,  label: "Moderate risk", color: "#d98e04" },
    { max: 100, label: "Higher risk",   color: "#c8433d" }
  ],

  /* Surgery type that means "no surgery" — date and anesthesia are then skipped. */
  noSurgeryValue: "None"
};
