// MedDecide Clinical Knowledge Base
// Static clinical guidelines database used by serverless APIs

export const CONDITIONS = [
  {
    id: "sepsis",
    name: "Sepsis / Septic Shock",
    riskLevel: "CRITICAL",
    triageCategory: "Red",
    description: "A life-threatening organ dysfunction caused by a dysregulated host response to infection.",
    typicalSymptoms: ["fever", "altered_mental_status", "tachypnea", "hypotension", "tachycardia"],
    differentialWeight: {
      fever: 3,
      altered_mental_status: 4,
      tachypnea: 3,
      hypotension: 5,
      tachycardia: 2
    },
    recommendations: [
      "Initiate sepsis bundle immediately: Measure lactate level.",
      "Obtain blood cultures prior to administration of antibiotics.",
      "Administer broad-spectrum antibiotics (e.g., Piperacillin/Tazobactam + Vancomycin).",
      "Administer 30 mL/kg crystalloid fluid for hypotension or lactate >= 4 mmol/L.",
      "Apply vasopressors (Norepinephrine) if hypotension persists during/after fluid resuscitation."
    ],
    diagnosticTests: ["Blood Cultures x2", "Serum Lactate", "Complete Blood Count (CBC)", "Basic Metabolic Panel (BMP)", "Urinalysis"]
  },
  {
    id: "acs",
    name: "Acute Coronary Syndrome (ACS)",
    riskLevel: "CRITICAL",
    triageCategory: "Red",
    description: "An umbrella term for situations where the blood supply to the heart muscle is suddenly blocked (e.g., STEMI, NSTEMI, Unstable Angina).",
    typicalSymptoms: ["chest_pain", "radiating_chest_pain", "dyspnea", "diaphoresis", "nausea"],
    differentialWeight: {
      chest_pain: 5,
      radiating_chest_pain: 5,
      dyspnea: 3,
      diaphoresis: 3,
      nausea: 1
    },
    recommendations: [
      "Perform immediate 12-lead ECG (target within 10 minutes of arrival).",
      "Administer Aspirin 324mg PO (chewed) unless contraindicated.",
      "Establish IV access and initiate continuous cardiac monitoring.",
      "Administer Nitroglycerin SL for active chest pain (assess BP first; contraindicated if SBP < 90 or PDE5 inhibitor use).",
      "Draw initial Cardiac Troponin levels."
    ],
    diagnosticTests: ["12-Lead ECG", "Serial Cardiac Troponins", "Chest X-Ray", "Coagulation Panel (PT/INR, PTT)"]
  },
  {
    id: "pneumonia",
    name: "Community-Acquired Pneumonia",
    riskLevel: "HIGH",
    triageCategory: "Orange",
    description: "An acute infection of the lung parenchyma acquired in the community setting.",
    typicalSymptoms: ["cough", "fever", "dyspnea", "pleuritic_chest_pain", "sputum_production"],
    differentialWeight: {
      cough: 4,
      fever: 3,
      dyspnea: 3,
      pleuritic_chest_pain: 3,
      sputum_production: 4
    },
    recommendations: [
      "Compute CURB-65 score to guide disposition (outpatient vs. inpatient vs. ICU).",
      "Administer empiric antibiotics (e.g., Ceftriaxone + Azithromycin or Levofloxacin).",
      "Provide supplemental oxygen if SpO2 < 92%.",
      "Initiate IV hydration if signs of dehydration are present."
    ],
    diagnosticTests: ["Chest X-Ray PA/Lateral", "Sputum Culture & Gram Stain", "Complete Blood Count (CBC)", "Basic Metabolic Panel (BUN check)"]
  },
  {
    id: "appendicitis",
    name: "Acute Appendicitis",
    riskLevel: "MEDIUM",
    triageCategory: "Yellow",
    description: "Acute inflammation of the vermiform appendix, typically requiring surgical intervention.",
    typicalSymptoms: ["abdominal_pain_rlq", "nausea", "fever", "anorexia", "vomiting"],
    differentialWeight: {
      abdominal_pain_rlq: 5,
      nausea: 2,
      fever: 2,
      anorexia: 3,
      vomiting: 2
    },
    recommendations: [
      "Keep patient NPO (nil per os/nothing by mouth) in anticipation of surgery.",
      "Consult General Surgery.",
      "Administer IV fluids for hydration.",
      "Provide IV analgesia and antiemetics.",
      "Administer preoperative antibiotics once diagnosis is confirmed or highly suspected."
    ],
    diagnosticTests: ["CT Scan of Abdomen and Pelvis with contrast", "Abdominal Ultrasound (preferred in pediatrics/pregnancy)", "Complete Blood Count (Leukocytosis check)", "Beta-hCG (pregnancy test for females of childbearing age)"]
  },
  {
    id: "anaphylaxis",
    name: "Anaphylaxis",
    riskLevel: "CRITICAL",
    triageCategory: "Red",
    description: "A severe, potentially life-threatening systemic allergic reaction occurring rapidly after exposure to an allergen.",
    typicalSymptoms: ["hives", "angioedema", "wheezing", "dyspnea", "hypotension", "stridor"],
    differentialWeight: {
      hives: 4,
      angioedema: 5,
      wheezing: 3,
      dyspnea: 4,
      hypotension: 4,
      stridor: 5
    },
    recommendations: [
      "Administer Epinephrine 0.3mg IM (1:1000) in the anterolateral thigh immediately.",
      "Place patient in recumbent position with legs elevated (unless respiratory distress prevents it).",
      "Administer high-flow supplemental oxygen.",
      "Establish rapid IV access and run large-volume crystalloid fluid bolus if hypotensive.",
      "Administer secondary medications: H1/H2 blockers (Diphenhydramine/Famotidine) and Corticosteroids (Methylprednisolone)."
    ],
    diagnosticTests: ["Clinical diagnosis (Immediate treatment should NOT be delayed for testing)", "Continuous ECG & SpO2 monitoring", "Serum Tryptase (can be drawn post-stabilization to confirm diagnosis)"]
  },
  {
    id: "asthma_exacerbation",
    name: "Acute Asthma Exacerbation",
    riskLevel: "HIGH",
    triageCategory: "Orange",
    description: "An acute worsening of asthma symptoms, characterized by bronchoconstriction and airway inflammation.",
    typicalSymptoms: ["wheezing", "dyspnea", "cough", "tachypnea", "chest_tightness"],
    differentialWeight: {
      wheezing: 5,
      dyspnea: 4,
      cough: 2,
      tachypnea: 3,
      chest_tightness: 3
    },
    recommendations: [
      "Administer repetitive or continuous inhaled short-acting beta-agonists (Albuterol) + Anticholinergic (Ipratropium bromide).",
      "Administer systemic corticosteroids (Prednisone PO or Methylprednisolone IV) early in treatment.",
      "Maintain SpO2 between 93-95% (94-98% in pregnant patients) using nasal cannula or simple face mask.",
      "Monitor peak expiratory flow (PEF) or FEV1.",
      "Consider IV Magnesium Sulfate (2g over 20 mins) for severe, refractory cases."
    ],
    diagnosticTests: ["Peak Expiratory Flow Rate (PEFR)", "Pulse Oximetry", "Chest X-Ray (to rule out pneumothorax or infection if indicated)", "Arterial Blood Gas (ABG) for severe/refractory respiratory distress"]
  }
];

export const SYMPTOMS = [
  { id: "fever", name: "Fever / Chills" },
  { id: "altered_mental_status", name: "Altered Mental Status / Confusion" },
  { id: "tachypnea", name: "Rapid Breathing (RR > 20/min)" },
  { id: "tachycardia", name: "Rapid Heart Rate (HR > 100/min)" },
  { id: "hypotension", name: "Low Blood Pressure (SBP < 90/mmHg)" },
  { id: "chest_pain", name: "Substernal Chest Pain / Pressure" },
  { id: "radiating_chest_pain", name: "Chest Pain Radiating to Left Arm, Shoulder, or Jaw" },
  { id: "dyspnea", name: "Shortness of Breath / Dyspnea" },
  { id: "diaphoresis", name: "Excessive Sweating (Diaphoresis)" },
  { id: "nausea", name: "Nausea" },
  { id: "cough", name: "Cough" },
  { id: "pleuritic_chest_pain", name: "Sharp Chest Pain on Inhalation (Pleuritic)" },
  { id: "sputum_production", name: "Sputum Production (Productive Cough)" },
  { id: "abdominal_pain_rlq", name: "Right Lower Quadrant Abdominal Pain" },
  { id: "anorexia", name: "Loss of Appetite (Anorexia)" },
  { id: "vomiting", name: "Vomiting" },
  { id: "hives", name: "Generalized Hives (Urticaria) or Itching" },
  { id: "angioedema", name: "Swelling of Face, Lips, Tongue (Angioedema)" },
  { id: "wheezing", name: "Expiratory Wheezing" },
  { id: "stridor", name: "Inspiratory Stridor (Upper Airway Blockage)" },
  { id: "chest_tightness", name: "Chest Tightness" }
];

export const DRUGS = [
  { id: "warfarin", name: "Warfarin", category: "Anticoagulant" },
  { id: "aspirin", name: "Aspirin", category: "Antiplatelet / NSAID" },
  { id: "clopidogrel", name: "Clopidogrel", category: "Antiplatelet" },
  { id: "sildenafil", name: "Sildenafil", category: "PDE5 Inhibitor" },
  { id: "nitroglycerin", name: "Nitroglycerin", category: "Vasodilator" },
  { id: "lisinopril", name: "Lisinopril", category: "ACE Inhibitor" },
  { id: "spironolactone", name: "Spironolactone", category: "Potassium-Sparing Diuretic" },
  { id: "ibuprofen", name: "Ibuprofen", category: "NSAID" },
  { id: "amiodarone", name: "Amiodarone", category: "Antiarrhythmic" },
  { id: "simvastatin", name: "Simvastatin", category: "Statin" },
  { id: "potassium_chloride", name: "Potassium Chloride", category: "Electrolyte" }
];

export const DRUG_INTERACTIONS = [
  {
    drugs: ["warfarin", "aspirin"],
    severity: "MAJOR",
    mechanism: "Synergistic pharmacodynamic effect on hemostasis.",
    risk: "Co-administration increases the risk of serious gastrointestinal, intracranial, or systemic bleeding. Requires close monitoring of INR and clinical signs of hemorrhage."
  },
  {
    drugs: ["warfarin", "ibuprofen"],
    severity: "MAJOR",
    mechanism: "NSAID-induced platelet inhibition and gastric mucosal injury combined with anticoagulant effect.",
    risk: "Significantly elevates the risk of severe gastrointestinal bleeding. Avoid NSAIDs in patients on warfarin; consider alternative analgesics like acetaminophen."
  },
  {
    drugs: ["sildenafil", "nitroglycerin"],
    severity: "CONTRAINDICATED",
    mechanism: "Synergistic accumulation of cyclic GMP causing profound smooth muscle relaxation.",
    risk: "Co-administration leads to severe, sudden, life-threatening hypotension and cardiovascular collapse. Nitrates must not be given within 24 hours of sildenafil (48 hours for tadalafil)."
  },
  {
    drugs: ["lisinopril", "spironolactone"],
    severity: "MAJOR",
    mechanism: "Additive potassium-retaining effects.",
    risk: "Significantly increases the risk of severe hyperkalemia, which can lead to fatal cardiac arrhythmias. Requires monitoring of serum potassium levels and renal function within 1 week of initiation."
  },
  {
    drugs: ["lisinopril", "potassium_chloride"],
    severity: "MAJOR",
    mechanism: "Decreased renal aldosterone synthesis prevents potassium clearance.",
    risk: "Can cause severe hyperkalemia. Avoid potassium supplements unless carefully monitored and indicated for severe hypokalemia."
  },
  {
    drugs: ["amiodarone", "simvastatin"],
    severity: "MODERATE",
    mechanism: "Amiodarone inhibits CYP3A4, reducing simvastatin metabolism.",
    risk: "Increases systemic exposure of simvastatin, which elevates the risk of myopathy and rhabdomyolysis. Simvastatin dose should not exceed 20mg daily if co-administered."
  }
];

export const TRIAGE_LEVELS = {
  Red: {
    name: "Level 1: Resuscitation (Immediate)",
    color: "#EF4444",
    maxWait: "Immediate",
    description: "Immediate threat to life or limb. Requires instant medical assessment and resuscitation."
  },
  Orange: {
    name: "Level 2: Very Urgent (High Risk)",
    color: "#F97316",
    maxWait: "10 minutes",
    description: "High-risk situation, severe pain, or unstable vital signs. Requires rapid assessment."
  },
  Yellow: {
    name: "Level 3: Urgent",
    color: "#EAB308",
    maxWait: "60 minutes",
    description: "Stable vitals but requires complex diagnostic testing and assessment."
  },
  Green: {
    name: "Level 4: Standard (Less Urgent)",
    color: "#10B981",
    maxWait: "120 minutes",
    description: "Simple investigations or minor treatments required. Low risk of deterioration."
  },
  Blue: {
    name: "Level 5: Non-Urgent",
    color: "#3B82F6",
    maxWait: "240 minutes",
    description: "Minor or chronic symptoms, administrative requests, or simple dressing changes."
  }
};
