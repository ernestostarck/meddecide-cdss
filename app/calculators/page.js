'use client';

import { useState } from 'react';
import { Calculator, CheckCircle2, AlertTriangle, ShieldCheck, Heart } from 'lucide-react';

export default function CalculatorsSuite() {
  const [activeTab, setActiveTab] = useState('qsofa');

  // qSOFA States
  const [qsofaInputs, setQsofaInputs] = useState({
    confusion: false,
    lowBp: false,
    highRr: false
  });

  // CURB-65 States
  const [curbInputs, setCurbInputs] = useState({
    confusion: false,
    highBun: false,
    highRr: false,
    lowBp: false,
    elderly: false
  });

  // CHA2DS2-VASc States
  const [chadsInputs, setChadsInputs] = useState({
    chf: false,
    htn: false,
    ageGroup: '0', // '0' = <65, '1' = 65-74, '2' = >=75
    diabetes: false,
    stroke: false,
    vascular: false,
    female: false
  });

  // qSOFA Calculation
  const calculateQsofa = () => {
    let score = 0;
    if (qsofaInputs.confusion) score += 1;
    if (qsofaInputs.lowBp) score += 1;
    if (qsofaInputs.highRr) score += 1;

    let level = "LOW RISK";
    let message = "El paciente presenta un riesgo clínico bajo de mortalidad intrahospitalaria o sepsis grave. Mantener monitoreo estándar.";
    let color = "var(--color-green)";

    if (score >= 2) {
      level = "HIGH RISK / SUSPECTED SEPSIS";
      message = "Alto riesgo de resultados clínicos desfavorables. Se recomienda evaluar disfunción de órganos (SOFA completo), medir lactato sérico y considerar ingreso a UCI.";
      color = "var(--color-red)";
    }

    return { score, level, message, color };
  };

  // CURB-65 Calculation
  const calculateCurb = () => {
    let score = 0;
    if (curbInputs.confusion) score += 1;
    if (curbInputs.highBun) score += 1;
    if (curbInputs.highRr) score += 1;
    if (curbInputs.lowBp) score += 1;
    if (curbInputs.elderly) score += 1;

    let recommendation = "";
    let risk = "";
    let color = "";

    if (score <= 1) {
      risk = "Riesgo Bajo (30-day mortality < 3%)";
      recommendation = "Tratamiento ambulatorio (en casa) adecuado para la mayoría de los pacientes.";
      color = "var(--color-green)";
    } else if (score === 2) {
      risk = "Riesgo Moderado (30-day mortality ~ 9%)";
      recommendation = "Considerar hospitalización supervisada a corto plazo o seguimiento ambulatorio muy estrecho.";
      color = "var(--color-orange)";
    } else {
      risk = "Riesgo Alto (30-day mortality 15-22%)";
      recommendation = "Ingreso hospitalario urgente. Evaluar requerimiento de Cuidado Intensivo (UCI) si la puntuación es 4 o 5.";
      color = "var(--color-red)";
    }

    return { score, risk, recommendation, color };
  };

  // CHA2DS2-VASc Calculation
  const calculateChads = () => {
    let score = 0;
    if (chadsInputs.chf) score += 1;
    if (chadsInputs.htn) score += 1;
    
    if (chadsInputs.ageGroup === '1') score += 1;
    else if (chadsInputs.ageGroup === '2') score += 2;
    
    if (chadsInputs.diabetes) score += 1;
    if (chadsInputs.stroke) score += 2;
    if (chadsInputs.vascular) score += 1;
    if (chadsInputs.female) score += 1;

    // Stroke risk mapping (Annual Stroke Risk %)
    const riskMap = {
      0: { risk: "0%", treatment: "Sin terapia antitrombótica recomendada (o Aspirina en ciertos casos)." },
      1: { risk: "1.3%", treatment: "Considerar anticoagulación oral (ACO) o antiagregación según criterio clínico." },
      2: { risk: "2.2%", treatment: "Anticoagulación oral recomendada (Apixabán, Rivaroxabán, o Warfarin)." },
      3: { risk: "3.2%", treatment: "Anticoagulación oral fuertemente recomendada." },
      4: { risk: "4.0%", treatment: "Anticoagulación oral fuertemente recomendada." },
      5: { risk: "6.7%", treatment: "Anticoagulación oral fuertemente recomendada." },
      6: { risk: "9.8%", treatment: "Anticoagulación oral fuertemente recomendada." },
      7: { risk: "9.6%", treatment: "Anticoagulación oral fuertemente recomendada." },
      8: { risk: "6.7%", treatment: "Anticoagulación oral fuertemente recomendada." },
      9: { risk: "15.2%", treatment: "Anticoagulación oral fuertemente recomendada." }
    };

    const finalResult = riskMap[score] || { risk: "Elevado", treatment: "Anticoagulación oral recomendada." };
    const color = score >= 2 ? "var(--color-red)" : score === 1 ? "var(--color-yellow)" : "var(--color-green)";

    return { score, risk: finalResult.risk, treatment: finalResult.treatment, color };
  };

  const qsofaResult = calculateQsofa();
  const curbResult = calculateCurb();
  const chadsResult = calculateChads();

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="header-container">
        <div>
          <h2 className="page-title">Calculadoras Clínicas de Riesgo</h2>
          <p className="page-subtitle">Herramientas de evaluación médica rápida para soporte de decisiones clínicas.</p>
        </div>
      </div>

      {/* Tabs Row */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-light)', marginBottom: '32px', paddingBottom: '1px' }}>
        <button 
          onClick={() => setActiveTab('qsofa')}
          style={{
            padding: '12px 20px',
            background: 'none',
            border: 'none',
            color: activeTab === 'qsofa' ? 'var(--color-primary-light)' : 'var(--color-text-muted)',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            borderBottom: activeTab === 'qsofa' ? '2px solid var(--color-primary)' : 'none',
            marginBottom: '-1px'
          }}
        >
          qSOFA (Sepsis)
        </button>
        <button 
          onClick={() => setActiveTab('curb')}
          style={{
            padding: '12px 20px',
            background: 'none',
            border: 'none',
            color: activeTab === 'curb' ? 'var(--color-primary-light)' : 'var(--color-text-muted)',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            borderBottom: activeTab === 'curb' ? '2px solid var(--color-primary)' : 'none',
            marginBottom: '-1px'
          }}
        >
          CURB-65 (Neumonía)
        </button>
        <button 
          onClick={() => setActiveTab('chads')}
          style={{
            padding: '12px 20px',
            background: 'none',
            border: 'none',
            color: activeTab === 'chads' ? 'var(--color-primary-light)' : 'var(--color-text-muted)',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            borderBottom: activeTab === 'chads' ? '2px solid var(--color-primary)' : 'none',
            marginBottom: '-1px'
          }}
        >
          CHA₂DS₂-VASc (Ictus en FA)
        </button>
      </div>

      {/* Main Grid: Calculator Forms + Real-time Results */}
      <div className="grid-layout">
        
        {/* Left Column: Interactive Checklists */}
        <div>
          {activeTab === 'qsofa' && (
            <div className="card-glass">
              <h3 className="card-title">
                <Calculator size={18} style={{ color: 'var(--color-primary)' }} />
                quick SOFA Score
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
                Evalúa rápidamente el riesgo de sepsis fuera de la UCI basándose en tres criterios fisiológicos simples.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px',
                    borderRadius: '8px',
                    backgroundColor: qsofaInputs.confusion ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${qsofaInputs.confusion ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={qsofaInputs.confusion}
                    onChange={(e) => setQsofaInputs(prev => ({ ...prev, confusion: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block', color: 'white' }}>Alteración del Estado Mental</strong>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Cualquier cambio agudo o escala de coma de Glasgow (GCS) &lt; 15</span>
                  </div>
                </label>

                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px',
                    borderRadius: '8px',
                    backgroundColor: qsofaInputs.lowBp ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${qsofaInputs.lowBp ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={qsofaInputs.lowBp}
                    onChange={(e) => setQsofaInputs(prev => ({ ...prev, lowBp: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block', color: 'white' }}>Presión Arterial Sistólica Baja (PAS ≤ 100 mmHg)</strong>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Presencia de hipotensión arterial sistémica</span>
                  </div>
                </label>

                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px',
                    borderRadius: '8px',
                    backgroundColor: qsofaInputs.highRr ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${qsofaInputs.highRr ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={qsofaInputs.highRr}
                    onChange={(e) => setQsofaInputs(prev => ({ ...prev, highRr: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block', color: 'white' }}>Taquipnea (Frecuencia Respiratoria ≥ 22/min)</strong>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Respiración rápida/aumentada</span>
                  </div>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'curb' && (
            <div className="card-glass">
              <h3 className="card-title">
                <Calculator size={18} style={{ color: 'var(--color-primary)' }} />
                CURB-65 Score
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
                Establece la gravedad de la neumonía adquirida en la comunidad para guiar la decisión de hospitalización.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: curbInputs.confusion ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${curbInputs.confusion ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={curbInputs.confusion}
                    onChange={(e) => setCurbInputs(prev => ({ ...prev, confusion: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block', color: 'white' }}>C - Confusión Mental</strong>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Desorientación temporal, espacial o de personas de inicio agudo</span>
                  </div>
                </label>

                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: curbInputs.highBun ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${curbInputs.highBun ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={curbInputs.highBun}
                    onChange={(e) => setCurbInputs(prev => ({ ...prev, highBun: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block', color: 'white' }}>U - Urea Sérica Alta (BUN &gt; 19 mg/dL)</strong>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Equivalente a Nitrógeno Ureico en Sangre &gt; 7 mmol/L</span>
                  </div>
                </label>

                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: curbInputs.highRr ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${curbInputs.highRr ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={curbInputs.highRr}
                    onChange={(e) => setCurbInputs(prev => ({ ...prev, highRr: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block', color: 'white' }}>R - Taquipnea Grave (FR ≥ 30 respiraciones/min)</strong>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Criterio fisiológico de estrés respiratorio agudo</span>
                  </div>
                </label>

                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: curbInputs.lowBp ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${curbInputs.lowBp ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={curbInputs.lowBp}
                    onChange={(e) => setCurbInputs(prev => ({ ...prev, lowBp: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block', color: 'white' }}>B - Hipotensión Arterial (PAS &lt; 90 o PAD ≤ 60 mmHg)</strong>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Compromiso hemodinámico sistémico</span>
                  </div>
                </label>

                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: curbInputs.elderly ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${curbInputs.elderly ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={curbInputs.elderly}
                    onChange={(e) => setCurbInputs(prev => ({ ...prev, elderly: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block', color: 'white' }}>65 - Edad ≥ 65 Años</strong>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Paciente de edad avanzada (factor de riesgo independiente)</span>
                  </div>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'chads' && (
            <div className="card-glass">
              <h3 className="card-title">
                <Calculator size={18} style={{ color: 'var(--color-primary)' }} />
                CHA₂DS₂-VASc Score
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
                Estima el riesgo anual de accidente cerebrovascular (Ictus) en pacientes con Fibrilación Auricular no valvular.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                
                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    backgroundColor: chadsInputs.chf ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${chadsInputs.chf ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={chadsInputs.chf}
                    onChange={(e) => setChadsInputs(prev => ({ ...prev, chf: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '13px', display: 'block', color: 'white' }}>Insuficiencia Cardíaca Congestiva (+1)</strong>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>O disfunción ventricular izquierda moderada-severa comprobada</span>
                  </div>
                </label>

                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    backgroundColor: chadsInputs.htn ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${chadsInputs.htn ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={chadsInputs.htn}
                    onChange={(e) => setChadsInputs(prev => ({ ...prev, htn: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '13px', display: 'block', color: 'white' }}>Hipertensión (+1)</strong>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Incluso bajo control farmacológico activo</span>
                  </div>
                </label>

                {/* Age selector */}
                <div 
                  style={{
                    padding: '10px 12px',
                    borderRadius: '8px',
                    backgroundColor: chadsInputs.ageGroup !== '0' ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${chadsInputs.ageGroup !== '0' ? 'var(--color-primary)' : 'var(--border-light)'}`,
                  }}
                >
                  <strong style={{ fontSize: '13px', display: 'block', color: 'white', marginBottom: '8px' }}>Rango de Edad</strong>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
                      <input 
                        type="radio" 
                        name="ageRadio" 
                        value="0"
                        checked={chadsInputs.ageGroup === '0'}
                        onChange={(e) => setChadsInputs(prev => ({ ...prev, ageGroup: e.target.value }))}
                        style={{ accentColor: 'var(--color-primary)' }}
                      />
                      &lt; 65 Años (+0)
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
                      <input 
                        type="radio" 
                        name="ageRadio" 
                        value="1"
                        checked={chadsInputs.ageGroup === '1'}
                        onChange={(e) => setChadsInputs(prev => ({ ...prev, ageGroup: e.target.value }))}
                        style={{ accentColor: 'var(--color-primary)' }}
                      />
                      65-74 Años (+1)
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
                      <input 
                        type="radio" 
                        name="ageRadio" 
                        value="2"
                        checked={chadsInputs.ageGroup === '2'}
                        onChange={(e) => setChadsInputs(prev => ({ ...prev, ageGroup: e.target.value }))}
                        style={{ accentColor: 'var(--color-primary)' }}
                      />
                      ≥ 75 Años (+2)
                    </label>
                  </div>
                </div>

                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    backgroundColor: chadsInputs.diabetes ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${chadsInputs.diabetes ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={chadsInputs.diabetes}
                    onChange={(e) => setChadsInputs(prev => ({ ...prev, diabetes: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '13px', display: 'block', color: 'white' }}>Diabetes Mellitus (+1)</strong>
                  </div>
                </label>

                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    backgroundColor: chadsInputs.stroke ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${chadsInputs.stroke ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={chadsInputs.stroke}
                    onChange={(e) => setChadsInputs(prev => ({ ...prev, stroke: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '13px', display: 'block', color: 'white' }}>Ictus / AIT / Tromboembolismo Previo (+2)</strong>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Cualquier evento de accidente isquémico transitorio o embolismo</span>
                  </div>
                </label>

                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    backgroundColor: chadsInputs.vascular ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${chadsInputs.vascular ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={chadsInputs.vascular}
                    onChange={(e) => setChadsInputs(prev => ({ ...prev, vascular: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '13px', display: 'block', color: 'white' }}>Enfermedad Vascular (+1)</strong>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Infarto de miocardio previo, enfermedad arterial periférica o placa aórtica</span>
                  </div>
                </label>

                <label 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    backgroundColor: chadsInputs.female ? 'rgba(6, 182, 212, 0.08)' : 'rgba(255,255,255,0.01)',
                    border: `1px solid ${chadsInputs.female ? 'var(--color-primary)' : 'var(--border-light)'}`,
                    cursor: 'pointer'
                  }}
                  className="card-interactive"
                >
                  <input 
                    type="checkbox" 
                    checked={chadsInputs.female}
                    onChange={(e) => setChadsInputs(prev => ({ ...prev, female: e.target.checked }))}
                    style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }}
                  />
                  <div>
                    <strong style={{ fontSize: '13px', display: 'block', color: 'white' }}>Categoría de Sexo: Femenino (+1)</strong>
                  </div>
                </label>

              </div>
            </div>
          )}
        </div>

        {/* Right Column: Dynamic Results Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {activeTab === 'qsofa' && (
            <div className="card-glass animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>CÁLCULO EN TIEMPO REAL</span>
                <h3 style={{ fontSize: '20px', marginTop: '2px' }}>Resultado qSOFA</h3>
              </div>

              {/* Big Score Visual */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ fontSize: '56px', fontWeight: '800', lineHeight: 1, color: qsofaResult.color }}>
                  {qsofaResult.score}
                </span>
                <span style={{ fontSize: '20px', color: 'var(--color-text-dim)' }}>/ 3 Puntos</span>
              </div>

              {/* Risk Level Badge */}
              <div 
                style={{ 
                  padding: '8px 12px', 
                  borderRadius: '6px', 
                  fontSize: '13px', 
                  fontWeight: '700',
                  backgroundColor: `${qsofaResult.color}15`,
                  color: qsofaResult.color,
                  border: `1px solid ${qsofaResult.color}33`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                {qsofaResult.score >= 2 ? <AlertTriangle size={16} /> : <ShieldCheck size={16} />}
                {qsofaResult.level}
              </div>

              <div style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--color-text-muted)' }}>
                {qsofaResult.message}
              </div>

              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', fontSize: '11px', color: 'var(--color-text-dim)' }}>
                <strong>Nota Clínica:</strong> El puntaje qSOFA simplifica la identificación de pacientes que pueden cursar con sepsis. No reemplaza un juicio clínico exhaustivo ni los criterios SOFA formales de laboratorio.
              </div>
            </div>
          )}

          {activeTab === 'curb' && (
            <div className="card-glass animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>CÁLCULO EN TIEMPO REAL</span>
                <h3 style={{ fontSize: '20px', marginTop: '2px' }}>Resultado CURB-65</h3>
              </div>

              {/* Big Score Visual */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ fontSize: '56px', fontWeight: '800', lineHeight: 1, color: curbResult.color }}>
                  {curbResult.score}
                </span>
                <span style={{ fontSize: '20px', color: 'var(--color-text-dim)' }}>/ 5 Puntos</span>
              </div>

              {/* Risk Level Badge */}
              <div 
                style={{ 
                  padding: '8px 12px', 
                  borderRadius: '6px', 
                  fontSize: '13px', 
                  fontWeight: '700',
                  backgroundColor: `${curbResult.color}15`,
                  color: curbResult.color,
                  border: `1px solid ${curbResult.color}33`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                {curbResult.score >= 3 ? <AlertTriangle size={16} /> : curbResult.score === 2 ? <AlertTriangle size={16} /> : <ShieldCheck size={16} />}
                {curbResult.risk}
              </div>

              <div>
                <strong style={{ fontSize: '13px', display: 'block', color: 'white', marginBottom: '4px' }}>Recomendación del DSS:</strong>
                <p style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--color-text-muted)' }}>
                  {curbResult.recommendation}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', fontSize: '11px', color: 'var(--color-text-dim)' }}>
                <strong>Criterios Evaluados:</strong> Confusión, Urea &gt; 19 mg/dL (7 mmol/L), Frecuencia respiratoria ≥ 30/min, PAS &lt; 90 o PAD ≤ 60 mmHg, Edad ≥ 65 años.
              </div>
            </div>
          )}

          {activeTab === 'chads' && (
            <div className="card-glass animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>CÁLCULO EN TIEMPO REAL</span>
                <h3 style={{ fontSize: '20px', marginTop: '2px' }}>Resultado CHA₂DS₂-VASc</h3>
              </div>

              {/* Big Score Visual */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ fontSize: '56px', fontWeight: '800', lineHeight: 1, color: chadsResult.color }}>
                  {chadsResult.score}
                </span>
                <span style={{ fontSize: '20px', color: 'var(--color-text-dim)' }}>/ 9 Puntos</span>
              </div>

              {/* Risk Level Badge */}
              <div 
                style={{ 
                  padding: '8px 12px', 
                  borderRadius: '6px', 
                  fontSize: '13px', 
                  fontWeight: '700',
                  backgroundColor: `${chadsResult.color}15`,
                  color: chadsResult.color,
                  border: `1px solid ${chadsResult.color}33`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <Heart size={16} />
                Riesgo de Ictus Anual Estimado: {chadsResult.risk}
              </div>

              <div>
                <strong style={{ fontSize: '13px', display: 'block', color: 'white', marginBottom: '4px' }}>Recomendación Antitrombótica:</strong>
                <p style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--color-text-muted)' }}>
                  {chadsResult.treatment}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', fontSize: '11px', color: 'var(--color-text-dim)' }}>
                <strong>Interpretación:</strong> Un puntaje ≥ 1 en hombres o ≥ 2 en mujeres indica que se debe considerar fuertemente el uso de terapia anticoagulante oral para mitigar el riesgo embólico.
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
