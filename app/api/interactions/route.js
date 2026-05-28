import { NextResponse } from 'next/server';
import { DRUGS, DRUG_INTERACTIONS } from '@/data/clinical-db';

export async function POST(request) {
  try {
    const body = await request.json();
    const { selectedDrugs = [] } = body;

    if (!Array.isArray(selectedDrugs) || selectedDrugs.length < 2) {
      return NextResponse.json({
        success: true,
        interactions: []
      });
    }

    const matchedInteractions = [];

    // Find interactions between any pairs of drugs in the list
    for (let i = 0; i < selectedDrugs.length; i++) {
      for (let j = i + 1; j < selectedDrugs.length; j++) {
        const drugA = selectedDrugs[i];
        const drugB = selectedDrugs[j];

        // Search the interaction database
        const interaction = DRUG_INTERACTIONS.find(item => 
          (item.drugs[0] === drugA && item.drugs[1] === drugB) ||
          (item.drugs[0] === drugB && item.drugs[1] === drugA)
        );

        if (interaction) {
          const nameA = DRUGS.find(d => d.id === drugA)?.name || drugA;
          const nameB = DRUGS.find(d => d.id === drugB)?.name || drugB;

          matchedInteractions.push({
            drugs: [drugA, drugB],
            drugNames: [nameA, nameB],
            severity: interaction.severity,
            mechanism: interaction.mechanism,
            risk: interaction.risk
          });
        }
      }
    }

    // Sort by severity (Contraindicated > Major > Moderate)
    const severityWeight = { CONTRAINDICATED: 3, MAJOR: 2, MODERATE: 1 };
    matchedInteractions.sort((a, b) => 
      (severityWeight[b.severity] || 0) - (severityWeight[a.severity] || 0)
    );

    return NextResponse.json({
      success: true,
      interactions: matchedInteractions
    });

  } catch (error) {
    console.error("Interactions Route Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
