import { NextResponse } from 'next/server';
import { TRIAGE_LEVELS } from '@/data/clinical-db';

export async function POST(request) {
  try {
    const body = await request.json();
    const { vitals = {}, symptoms = [], demographics = {} } = body;

    // Convert vital inputs to floats
    const hr = parseFloat(vitals.heartRate) || 80;
    const sbp = parseFloat(vitals.systolicBp) || 120;
    const dbp = parseFloat(vitals.diastolicBp) || 80;
    const temp = parseFloat(vitals.temperature) || 37.0; // Celsius
    const rr = parseFloat(vitals.respRate) || 16;
    const spo2 = parseFloat(vitals.spo2) || 98;
    const age = parseInt(demographics.age) || 45;

    // 1. Calculate qSOFA (quick Sequential Organ Failure Assessment) for sepsis risk
    let qsofaScore = 0;
    const qsofaDetails = [];
    if (symptoms.includes('altered_mental_status')) {
      qsofaScore += 1;
      qsofaDetails.push("Altered mental status present (+1)");
    }
    if (sbp <= 100) {
      qsofaScore += 1;
      qsofaDetails.push("Systolic Blood Pressure <= 100 mmHg (+1)");
    }
    if (rr >= 22) {
      qsofaScore += 1;
      qsofaDetails.push("Respiratory Rate >= 22 breaths/min (+1)");
    }

    let qsofaRisk = "Low clinical risk";
    if (qsofaScore >= 2) {
      qsofaRisk = "HIGH clinical risk (Sepsis suspected. Evaluate for organ dysfunction, draw lactate, consider ICU)";
    }

    // 2. Calculate CURB-65 for Pneumonia severity
    let curbScore = 0;
    const curbDetails = [];
    if (symptoms.includes('altered_mental_status')) {
      curbScore += 1;
      curbDetails.push("Confusion present (+1)");
    }
    if (vitals.bun > 19) {
      curbScore += 1;
      curbDetails.push("BUN > 19 mg/dL (+1)");
    }
    if (rr >= 30) {
      curbScore += 1;
      curbDetails.push("Respiratory Rate >= 30 breaths/min (+1)");
    }
    if (sbp < 90 || dbp <= 60) {
      curbScore += 1;
      curbDetails.push("Low Blood Pressure: SBP < 90 or DBP <= 60 mmHg (+1)");
    }
    if (age >= 65) {
      curbScore += 1;
      curbDetails.push("Age >= 65 years (+1)");
    }

    let curbInterpretation = "Low risk (outpatient management)";
    if (curbScore === 2) {
      curbInterpretation = "Moderate risk (consider short-stay inpatient admission or close outpatient watch)";
    } else if (curbScore >= 3) {
      curbInterpretation = "Severe risk (inpatient admission, consider ICU if score is 4 or 5)";
    }

    // 3. Determine Triage Level (Manchester Triage System adaptation)
    let selectedLevel = "Blue"; // Default (Non-Urgent)
    let triageReason = "No acute red-flag symptoms or vital instabilities noted. Routine consultation.";

    // Check RED indicators (Resuscitation)
    if (
      spo2 < 85 ||
      rr < 8 ||
      rr > 35 ||
      sbp < 80 ||
      symptoms.includes('stridor') ||
      (symptoms.includes('chest_pain') && symptoms.includes('radiating_chest_pain'))
    ) {
      selectedLevel = "Red";
      if (spo2 < 85) triageReason = "Critical hypoxia (SpO2 < 85%)";
      else if (rr < 8 || rr > 35) triageReason = "Extremely abnormal respiration rate";
      else if (sbp < 80) triageReason = "Severe shock/hypotension (Systolic BP < 80 mmHg)";
      else if (symptoms.includes('stridor')) triageReason = "Inspiratory stridor - impending airway compromise";
      else triageReason = "Suspected hyper-acute myocardial infarction (ACS with chest pain radiating)";
    }
    // Check ORANGE indicators (Very Urgent)
    else if (
      selectedLevel !== "Red" && (
        spo2 < 90 ||
        rr >= 28 ||
        sbp < 90 ||
        hr > 130 ||
        symptoms.includes('altered_mental_status') ||
        symptoms.includes('chest_pain') ||
        symptoms.includes('angioedema')
      )
    ) {
      selectedLevel = "Orange";
      if (spo2 < 90) triageReason = "Significant hypoxia (SpO2 < 90%)";
      else if (rr >= 28) triageReason = "Severe tachypnea (RR >= 28/min)";
      else if (sbp < 90) triageReason = "Hypotension (Systolic BP < 90 mmHg)";
      else if (hr > 130) triageReason = "Severe tachycardia (HR > 130 bpm)";
      else if (symptoms.includes('altered_mental_status')) triageReason = "Acute alteration in mental status";
      else if (symptoms.includes('chest_pain')) triageReason = "Acute substernal chest pressure (possible ACS)";
      else triageReason = "Angioedema (airway swelling hazard)";
    }
    // Check YELLOW indicators (Urgent)
    else if (
      selectedLevel !== "Red" && selectedLevel !== "Orange" && (
        temp >= 38.5 ||
        temp < 35.5 ||
        hr > 110 ||
        rr >= 22 ||
        symptoms.includes('dyspnea') ||
        symptoms.includes('abdominal_pain_rlq') ||
        symptoms.includes('hives')
      )
    ) {
      selectedLevel = "Yellow";
      if (temp >= 38.5 || temp < 35.5) triageReason = "Significant temperature instability (Fever >= 38.5°C or Hypothermia < 35.5°C)";
      else if (hr > 110) triageReason = "Moderate tachycardia (HR > 110 bpm)";
      else if (rr >= 22) triageReason = "Mild tachypnea (RR >= 22/min)";
      else if (symptoms.includes('dyspnea')) triageReason = "Acute dyspnea (shortness of breath)";
      else if (symptoms.includes('abdominal_pain_rlq')) triageReason = "RLQ abdominal pain (suspected appendicitis)";
      else triageReason = "Generalized hives/urticaria (allergic reaction)";
    }
    // Check GREEN indicators (Standard)
    else if (
      selectedLevel !== "Red" && selectedLevel !== "Orange" && selectedLevel !== "Yellow" && (
        temp >= 37.8 ||
        hr > 95 ||
        symptoms.includes('cough') ||
        symptoms.includes('nausea') ||
        symptoms.includes('vomiting')
      )
    ) {
      selectedLevel = "Green";
      triageReason = "Mild symptom burden (low-grade fever, cough, or nausea) with hemodynamically stable vitals.";
    }

    const triageDetails = TRIAGE_LEVELS[selectedLevel];

    return NextResponse.json({
      success: true,
      triageLevel: selectedLevel,
      triageDetails: {
        ...triageDetails,
        reason: triageReason
      },
      scores: {
        qsofa: {
          score: qsofaScore,
          interpretation: qsofaRisk,
          details: qsofaDetails
        },
        curb65: {
          score: curbScore,
          interpretation: curbInterpretation,
          details: curbDetails
        }
      }
    });

  } catch (error) {
    console.error("Triage Route Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
