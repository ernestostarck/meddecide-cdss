'use client';

import { useState } from 'react';
import { SYMPTOMS, DRUGS, TRIAGE_LEVELS } from '@/data/clinical-db';
import { 
  HeartPulse, 
  Activity, 
  AlertTriangle, 
  FileText, 
  RefreshCw, 
  Clipboard, 
  Check, 
  ChevronRight, 
  AlertCircle
} from 'lucide-react';

export default function NewAssessment() {
  // Input states
  const [name, setName] = useState('');
  const [age, setAge] = useState('45');
  const [gender, setGender] = useState('M');
  
  // Vitals states
  const [vitals, setVitals] = useState({
    heartRate: '80',
    systolicBp: '120',
    diastolicBp: '80',
    temperature: '37.0',
    respRate: '16',
    spo2: '98'
  });

  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [selectedDrugs, setSelectedDrugs] = useState([]);

  // Results states from Serverless APIs
  const [loading, setLoading] = useState(false);
  const [triageResult, setTriageResult] = useState(null);
  const [diagnosisResult, setDiagnosisResult] = useState(null);
  const [interactionResult, setInteractionResult] = useState(null);
  const [copiedReport, setCopiedReport] = useState(false);

  const handleSymptomToggle = (id) => {
    setSelectedSymptoms(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleDrugToggle = (id) => {
    setSelectedDrugs(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleVitalChange = (field, val) => {
    setVitals(prev => ({ ...prev, [field]: val }));
  };

  const runDecisionSupport = async (e) => {
    e.preventDefault();
    setLoading(true);
    setTriageResult(null);
    setDiagnosisResult(null);
    setInteractionResult(null);

    const payload = {
      vitals,
      symptoms: selectedSymptoms,
      demographics: { name, age, gender }
    };

    try {
      // Trigger all 3 Serverless endpoints in parallel
      const [resTriage, resDiagnose, resInteractions] = await Promise.all([
        fetch('/api/triage', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }),
        fetch('/api/diagnose', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ symptoms: selectedSymptoms })
        }),
        fetch('/api/interactions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ selectedDrugs })
        })
      ]);

      const dataTriage = await resTriage.json();
      const dataDiagnose = await resDiagnose.json();
      const dataInteractions = await resInteractions.json();

      if (dataTriage.success) setTriageResult(dataTriage);
      if (dataDiagnose.success) setDiagnosisResult(dataDiagnose.diagnoses);
      if (dataInteractions.success) setInteractionResult(dataInteractions.interactions);

    } catch (err) {
      console.error("Decision Support calculation error:", err);
      alert("Error al comunicarse con los servicios serverless. Revisa la consola.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName('');
    setAge('45');
    setGender('M');
    setVitals({
      heartRate: '80',
      systolicBp: '120',
      diastolicBp: '80',
      temperature: '37.0',
      respRate: '16',
      spo2: '98'
    });
    setSelectedSymptoms([]);
    setSelectedDrugs([]);
    setTriageResult(null);
    setDiagnosisResult(null);
    setInteractionResult(null);
  };

  // Generate copyable EHR clinical report
  const handleCopyReport = () => {
    if (!triageResult) return;
    
    let text = `=========================================\n`;
    text += `REPORTE CLÍNICO DE DECISIONES - MEDDECIDE\n`;
    text += `=========================================\n`;
    text += `Paciente: ${name || 'N/D'} | Edad: ${age} | Género: ${gender}\n`;
    text += `VITALES:\n`;
    text += ` - Temperatura: ${vitals.temperature}°C\n`;
    text += ` - Frecuencia Cardíaca: ${vitals.heartRate} bpm\n`;
    text += ` - Presión Arterial: ${vitals.systolicBp}/${vitals.diastolicBp} mmHg\n`;
    text += ` - Frecuencia Respiratoria: ${vitals.respRate}/min\n`;
    text += ` - Saturación SpO2: ${vitals.spo2}%\n`;
    text += `\n`;
    text += `NIVEL DE TRIAJE CALCULADO:\n`;
    text += ` - Nivel: ${triageResult.triageDetails.name}\n`;
    text += ` - Criterio: ${triageResult.triageDetails.reason}\n`;
    text += ` - Tiempo Máximo Espera: ${triageResult.triageDetails.maxWait}\n`;
    text += `\n`;
    
    if (triageResult.scores.qsofa.score > 0) {
      text += `PUNTAJE QSOFA: ${triageResult.scores.qsofa.score}/3\n`;
      text += ` - Interpretación: ${triageResult.scores.qsofa.interpretation}\n`;
    }
    
    if (diagnosisResult && diagnosisResult.length > 0) {
      text += `\nDIAGNÓSTICOS DIFERENCIALES SUGERIDOS:\n`;
      diagnosisResult.forEach((d, idx) => {
        text += ` ${idx + 1}. ${d.name} (${d.confidence}% coincidencia)\n`;
        text += `    Recomendaciones: ${d.recommendations.join(', ')}\n`;
      });
    }

    if (interactionResult && interactionResult.length > 0) {
      text += `\nADVERTENCIAS DE INTERACCIÓN DE DROGAS:\n`;
      interactionResult.forEach((i, idx) => {
        text += ` ${idx + 1}. [${i.severity}] ${i.drugNames.join(' + ')}\n`;
        text += `    Riesgo: ${i.risk}\n`;
      });
    }
    
    navigator.clipboard.writeText(text);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2000);
  };

  return (
    <div className="animate-fade-in">
      <div className="header-container">
        <div>
          <h2 className="page-title">Nueva Evaluación Clínico-Terapéutica</h2>
          <p className="page-subtitle">Ingresa signos vitales y síntomas para activar el motor de soporte de decisiones.</p>
        </div>
        <button className="btn btn-secondary" onClick={resetForm}>
          <RefreshCw size={14} />
          <span>Reiniciar</span>
        </button>
      </div>

      <div className="grid-layout">
        
        {/* Left Column: Intake Forms */}
        <form onSubmit={runDecisionSupport} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Patient Details & Vitals */}
          <div className="card-glass">
            <h3 className="card-title">
              <HeartPulse size={18} style={{ color: 'var(--color-primary)' }} />
              Datos del Paciente y Constantes Vitales
            </h3>

            {/* Demographics Row */}
            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
              <div className="form-group" style={{ flex: 2, marginBottom: 0 }}>
                <label className="form-label">Nombre del Paciente</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Ej. Juan Pérez" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                <label className="form-label">Edad</label>
                <input 
                  type="number" 
                  className="form-input" 
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  min="0"
                  max="125"
                  required
                />
              </div>

              <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                <label className="form-label">Género</label>
                <select 
                  className="form-input" 
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="M">Masculino</option>
                  <option value="F">Femenino</option>
                  <option value="O">Otro</option>
                </select>
              </div>
            </div>

            {/* Vitals Input Grid */}
            <div className="grid-3" style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
              
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Frecuencia Cardíaca</span>
                  <strong style={{ color: parseInt(vitals.heartRate) > 100 || parseInt(vitals.heartRate) < 60 ? 'var(--color-orange)' : 'white' }}>
                    {vitals.heartRate} bpm
                  </strong>
                </label>
                <input 
                  type="range" 
                  min="30" 
                  max="200" 
                  value={vitals.heartRate} 
                  onChange={(e) => handleVitalChange('heartRate', e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--color-primary)' }}
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Temp. Corporal</span>
                  <strong style={{ color: parseFloat(vitals.temperature) >= 38.0 || parseFloat(vitals.temperature) < 36.0 ? 'var(--color-yellow)' : 'white' }}>
                    {vitals.temperature}°C
                  </strong>
                </label>
                <input 
                  type="range" 
                  min="34.0" 
                  max="42.0" 
                  step="0.1"
                  value={vitals.temperature} 
                  onChange={(e) => handleVitalChange('temperature', e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--color-primary)' }}
                />
              </div>

              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Sat. Oxígeno (SpO2)</span>
                  <strong style={{ color: parseInt(vitals.spo2) < 92 ? 'var(--color-red)' : 'var(--color-green)' }}>
                    {vitals.spo2}%
                  </strong>
                </label>
                <input 
                  type="range" 
                  min="70" 
                  max="100" 
                  value={vitals.spo2} 
                  onChange={(e) => handleVitalChange('spo2', e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--color-primary)' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Presión Sistólica</span>
                  <strong style={{ color: parseInt(vitals.systolicBp) < 90 || parseInt(vitals.systolicBp) > 140 ? 'var(--color-orange)' : 'white' }}>
                    {vitals.systolicBp} mmHg
                  </strong>
                </label>
                <input 
                  type="range" 
                  min="60" 
                  max="220" 
                  value={vitals.systolicBp} 
                  onChange={(e) => handleVitalChange('systolicBp', e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--color-primary)' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Presión Diastólica</span>
                  <strong style={{ color: parseInt(vitals.diastolicBp) < 60 || parseInt(vitals.diastolicBp) > 90 ? 'var(--color-orange)' : 'white' }}>
                    {vitals.diastolicBp} mmHg
                  </strong>
                </label>
                <input 
                  type="range" 
                  min="40" 
                  max="130" 
                  value={vitals.diastolicBp} 
                  onChange={(e) => handleVitalChange('diastolicBp', e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--color-primary)' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Frec. Respiratoria</span>
                  <strong style={{ color: parseInt(vitals.respRate) >= 22 || parseInt(vitals.respRate) < 12 ? 'var(--color-yellow)' : 'white' }}>
                    {vitals.respRate}/min
                  </strong>
                </label>
                <input 
                  type="range" 
                  min="6" 
                  max="45" 
                  value={vitals.respRate} 
                  onChange={(e) => handleVitalChange('respRate', e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--color-primary)' }}
                />
              </div>

            </div>
          </div>

          {/* Symptom Selector */}
          <div className="card-glass">
            <h3 className="card-title">
              <Activity size={18} style={{ color: 'var(--color-primary)' }} />
              Síntomas Presentados ({selectedSymptoms.length})
            </h3>
            
            <div 
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
                gap: '10px',
                maxHeight: '260px',
                overflowY: 'auto',
                paddingRight: '8px'
              }}
            >
              {SYMPTOMS.map((symptom) => {
                const isChecked = selectedSymptoms.includes(symptom.id);
                return (
                  <div 
                    key={symptom.id}
                    onClick={() => handleSymptomToggle(symptom.id)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '6px',
                      backgroundColor: isChecked ? 'var(--color-primary-glow)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${isChecked ? 'var(--color-primary)' : 'var(--border-light)'}`,
                      fontSize: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.2s ease',
                      userSelect: 'none'
                    }}
                    className="card-interactive"
                  >
                    <div style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '3px',
                      border: '1px solid var(--color-text-dim)',
                      display: 'flex',
                      alignItems: 'center',
                      justifycontent: 'center',
                      backgroundColor: isChecked ? 'var(--color-primary)' : 'transparent',
                      borderColor: isChecked ? 'var(--color-primary)' : 'var(--color-text-dim)'
                    }}>
                      {isChecked && <Check size={10} style={{ color: 'black', strokeWidth: '3' }} />}
                    </div>
                    <span>{symptom.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Current Medications Checkbox */}
          <div className="card-glass">
            <h3 className="card-title">
              <AlertTriangle size={18} style={{ color: 'var(--color-yellow)' }} />
              Historial de Medicación (Chequeo de Interacciones)
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '14px' }}>
              Selecciona fármacos activos para cruzar información en busca de sinergias peligrosas.
            </p>
            
            <div 
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
                gap: '10px'
              }}
            >
              {DRUGS.map((drug) => {
                const isChecked = selectedDrugs.includes(drug.id);
                return (
                  <div 
                    key={drug.id}
                    onClick={() => handleDrugToggle(drug.id)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '6px',
                      backgroundColor: isChecked ? 'rgba(234, 179, 8, 0.1)' : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${isChecked ? 'var(--color-yellow)' : 'var(--border-light)'}`,
                      fontSize: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.2s ease',
                      userSelect: 'none'
                    }}
                    className="card-interactive"
                  >
                    <div style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '3px',
                      border: '1px solid var(--color-text-dim)',
                      display: 'flex',
                      alignItems: 'center',
                      justifycontent: 'center',
                      backgroundColor: isChecked ? 'var(--color-yellow)' : 'transparent',
                      borderColor: isChecked ? 'var(--color-yellow)' : 'var(--color-text-dim)'
                    }}>
                      {isChecked && <Check size={10} style={{ color: 'black', strokeWidth: '3' }} />}
                    </div>
                    <div>
                      <div>{drug.name}</div>
                      <span style={{ fontSize: '9px', color: 'var(--color-text-dim)' }}>{drug.category}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', height: '48px', fontSize: '15px' }}
            disabled={loading}
          >
            {loading ? (
              <>
                <RefreshCw className="animate-spin" size={18} />
                <span>Analizando con API Serverless...</span>
              </>
            ) : (
              <span>Evaluar Paciente (Ejecutar DSS)</span>
            )}
          </button>

        </form>

        {/* Right Column: Dynamic Decision Support Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Default state */}
          {!triageResult && !loading && (
            <div 
              className="card-glass animate-fade-in" 
              style={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                textAlign: 'center',
                padding: '48px 24px',
                color: 'var(--color-text-dim)',
                borderStyle: 'dashed',
                borderWidth: '2px'
              }}
            >
              <FileText size={48} style={{ marginBottom: '16px', color: 'var(--color-text-dim)' }} />
              <h4>Esperando Entrada de Datos</h4>
              <p style={{ fontSize: '13px', marginTop: '8px', maxWidth: '240px' }}>
                Completa los signos vitales, selecciona síntomas y haz clic en "Evaluar Paciente".
              </p>
            </div>
          )}

          {/* Loader Placeholder */}
          {loading && (
            <div 
              className="card-glass animate-fade-in" 
              style={{ 
                height: '350px', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--color-text-muted)'
              }}
            >
              <RefreshCw className="animate-spin" size={32} style={{ color: 'var(--color-primary)', marginBottom: '16px' }} />
              <h4>Procesando Reglas Serverless...</h4>
              <p style={{ fontSize: '12px', marginTop: '6px' }}>
                Ejecutando cálculos de triage, cruces de síntomas y detección de interacciones farmacológicas.
              </p>
            </div>
          )}

          {/* Results dashboard section */}
          {triageResult && !loading && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Triage Alert card */}
              <div 
                className="card-glass" 
                style={{ 
                  borderLeft: `6px solid ${triageResult.triageDetails.color}`,
                  background: `linear-gradient(to right, ${triageResult.triageDetails.color}15, var(--bg-card))`
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>NIVEL DE GRAVEDAD</span>
                    <h3 style={{ color: triageResult.triageDetails.color, marginTop: '2px' }}>
                      {triageResult.triageDetails.name}
                    </h3>
                  </div>
                  <div style={{ 
                    fontSize: '11px', 
                    padding: '4px 8px', 
                    borderRadius: '4px',
                    fontWeight: '700',
                    backgroundColor: triageResult.triageDetails.color,
                    color: 'white'
                  }}>
                    ESPERA: {triageResult.triageDetails.maxWait}
                  </div>
                </div>
                
                <div style={{ fontSize: '13px', lineHeight: '1.6' }}>
                  <strong>Criterio de clasificación:</strong> {triageResult.triageDetails.reason}
                </div>

                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '8px' }}>
                  {triageResult.triageDetails.description}
                </div>
              </div>

              {/* Clinical Scores Indicator */}
              <div className="card-glass">
                <h4 style={{ fontSize: '14px', marginBottom: '16px', color: 'var(--color-text-muted)' }}>CÁLCULO DE PUNTUACIONES RÁPIDAS</h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  
                  {/* qSOFA */}
                  <div style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600' }}>qSOFA (Riesgo de Sepsis)</span>
                      <span style={{ 
                        fontSize: '13px', 
                        fontWeight: '700', 
                        color: triageResult.scores.qsofa.score >= 2 ? 'var(--color-red)' : 'var(--color-green)' 
                      }}>
                        {triageResult.scores.qsofa.score} / 3 Puntos
                      </span>
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                      {triageResult.scores.qsofa.interpretation}
                    </div>
                    {triageResult.scores.qsofa.details.length > 0 && (
                      <ul style={{ fontSize: '10px', color: 'var(--color-text-dim)', paddingLeft: '16px', marginTop: '6px' }}>
                        {triageResult.scores.qsofa.details.map((d, index) => <li key={index}>{d}</li>)}
                      </ul>
                    )}
                  </div>

                  {/* CURB-65 */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600' }}>CURB-65 (Severidad de Neumonía)</span>
                      <span style={{ 
                        fontSize: '13px', 
                        fontWeight: '700', 
                        color: triageResult.scores.curb65.score >= 3 ? 'var(--color-red)' : triageResult.scores.curb65.score === 2 ? 'var(--color-orange)' : 'var(--color-green)' 
                      }}>
                        {triageResult.scores.curb65.score} / 5 Puntos
                      </span>
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                      {triageResult.scores.curb65.interpretation}
                    </div>
                    {triageResult.scores.curb65.details.length > 0 && (
                      <ul style={{ fontSize: '10px', color: 'var(--color-text-dim)', paddingLeft: '16px', marginTop: '6px' }}>
                        {triageResult.scores.curb65.details.map((d, index) => <li key={index}>{d}</li>)}
                      </ul>
                    )}
                  </div>

                </div>
              </div>

              {/* Drug-Drug Interactions */}
              {interactionResult && (
                <div className="card-glass">
                  <h4 style={{ fontSize: '14px', marginBottom: '12px', color: 'var(--color-text-muted)' }}>ALERTAS DE INTERACCIONES</h4>
                  
                  {interactionResult.length === 0 ? (
                    <div style={{ fontSize: '12px', color: 'var(--color-green)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Check size={14} /> Sin interacciones críticas de medicamentos detectadas.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {interactionResult.map((item, idx) => (
                        <div 
                          key={idx} 
                          style={{ 
                            padding: '12px', 
                            borderRadius: '8px', 
                            backgroundColor: item.severity === 'CONTRAINDICATED' ? 'rgba(239, 68, 68, 0.08)' : 'rgba(249, 115, 22, 0.08)',
                            border: `1px solid ${item.severity === 'CONTRAINDICATED' ? 'var(--color-red)33' : 'var(--color-orange)33'}`
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                            <strong style={{ fontSize: '13px', color: 'white' }}>{item.drugNames.join(' + ')}</strong>
                            <span style={{ 
                              fontSize: '9px', 
                              fontWeight: '700', 
                              padding: '2px 6px', 
                              borderRadius: '4px',
                              backgroundColor: item.severity === 'CONTRAINDICATED' ? 'var(--color-red)' : 'var(--color-orange)',
                              color: 'white'
                            }}>
                              {item.severity}
                            </span>
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', lineHeight: '1.4' }}>
                            <strong>Mecanismo:</strong> {item.mechanism}
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', lineHeight: '1.4', marginTop: '4px' }}>
                            <strong>Riesgo:</strong> {item.risk}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Differential Diagnoses list */}
              {diagnosisResult && (
                <div className="card-glass">
                  <h4 style={{ fontSize: '14px', marginBottom: '12px', color: 'var(--color-text-muted)' }}>DIAGNÓSTICOS DIFERENCIALES SUGERIDOS</h4>
                  
                  {diagnosisResult.length === 0 ? (
                    <div style={{ fontSize: '12px', color: 'var(--color-text-dim)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <AlertCircle size={14} /> Ningún síntoma reportado coincide con los perfiles clínicos de la base de datos.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {diagnosisResult.map((diag) => (
                        <div key={diag.id} style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                            <strong style={{ fontSize: '14px', color: 'white' }}>{diag.name}</strong>
                            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--color-primary-light)' }}>
                              {diag.confidence}% coincidencia
                            </span>
                          </div>
                          
                          {/* Progress bar */}
                          <div style={{ width: '100%', height: '4px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '2px', marginBottom: '8px' }}>
                            <div style={{ 
                              width: `${diag.confidence}%`, 
                              height: '100%', 
                              backgroundColor: 'var(--color-primary)', 
                              borderRadius: '2px',
                              boxShadow: '0 0 8px var(--color-primary)'
                            }}></div>
                          </div>

                          <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', lineHeight: '1.4', marginBottom: '8px' }}>
                            {diag.description}
                          </p>

                          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                            <strong>Recomendaciones Directas DSS:</strong>
                            <ul style={{ paddingLeft: '16px', marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '2px', color: 'var(--color-text-muted)' }}>
                              {diag.recommendations.map((rec, index) => <li key={index}>{rec}</li>)}
                            </ul>
                          </div>

                          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '8px' }}>
                            <strong>Pruebas diagnósticas a solicitar:</strong> {diag.diagnosticTests.join(', ')}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Quick actions panel */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  className="btn btn-secondary animate-pulse" 
                  style={{ flex: 1, height: '42px' }}
                  onClick={handleCopyReport}
                >
                  <Clipboard size={14} />
                  <span>{copiedReport ? '¡Copiado!' : 'Copiar Informe EHR'}</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
