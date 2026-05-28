import { NextResponse } from 'next/server';
import { CONDITIONS } from '@/data/clinical-db';

export async function POST(request) {
  try {
    const body = await request.json();
    const { symptoms = [] } = body;

    if (!Array.isArray(symptoms) || symptoms.length === 0) {
      return NextResponse.json({
        success: true,
        diagnoses: []
      });
    }

    const results = [];

    // Loop through known clinical conditions and calculate match metrics
    for (const condition of CONDITIONS) {
      let matchScore = 0;
      let maxPossibleScore = 0;
      const matchedSymptoms = [];
      const unmatchedSymptoms = [];

      // Calculate total weights for typical symptoms of this condition
      for (const [symId, weight] of Object.entries(condition.differentialWeight || {})) {
        maxPossibleScore += weight;
        if (symptoms.includes(symId)) {
          matchScore += weight;
          matchedSymptoms.push(symId);
        } else {
          unmatchedSymptoms.push(symId);
        }
      }

      // If there's a match, calculate percentage confidence
      if (matchScore > 0) {
        const confidence = Math.round((matchScore / maxPossibleScore) * 100);
        results.push({
          id: condition.id,
          name: condition.name,
          riskLevel: condition.riskLevel,
          triageCategory: condition.triageCategory,
          description: condition.description,
          confidence,
          matchedSymptoms,
          unmatchedSymptoms,
          recommendations: condition.recommendations,
          diagnosticTests: condition.diagnosticTests
        });
      }
    }

    // Sort by confidence descending, then by risk level severity
    results.sort((a, b) => {
      if (b.confidence !== a.confidence) {
        return b.confidence - a.confidence;
      }
      // Put critical risk higher if confidence is equal
      const severityOrder = { CRITICAL: 3, HIGH: 2, MEDIUM: 1, LOW: 0 };
      return (severityOrder[b.riskLevel] || 0) - (severityOrder[a.riskLevel] || 0);
    });

    return NextResponse.json({
      success: true,
      diagnoses: results
    });

  } catch (error) {
    console.error("Diagnose Route Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
