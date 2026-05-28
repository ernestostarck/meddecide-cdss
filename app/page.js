'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Users, 
  Activity, 
  AlertTriangle, 
  Clock, 
  Search, 
  Plus, 
  ChevronRight, 
  ShieldAlert,
  ArrowUpRight
} from 'lucide-react';

// Mock active clinical patient cases
const INITIAL_CASES = [
  {
    id: "case-101",
    name: "Alejandro Ruiz",
    age: 68,
    gender: "M",
    timeAdded: "Hace 12 mins",
    triageLevel: "Orange",
    triageReason: "Hipoxia significativa (SpO2 88%) y disnea aguda.",
    vitals: { temp: "38.2°C", hr: "104", bp: "115/70", rr: "24", spo2: "88%" },
    symptoms: ["Tos", "Fiebre", "Shortness of Breath"]
  },
  {
    id: "case-102",
    name: "Sofía Gómez",
    age: 28,
    gender: "F",
    timeAdded: "Hace 22 mins",
    triageLevel: "Red",
    triageReason: "Angioedema (inflamación de labios/lengua) con urticaria generalizada.",
    vitals: { temp: "36.8°C", hr: "118", bp: "94/56", rr: "22", spo2: "94%" },
    symptoms: ["Hives", "Swelling", "Wheezing"]
  },
  {
    id: "case-103",
    name: "Mateo Silva",
    age: 45,
    gender: "M",
    timeAdded: "Hace 35 mins",
    triageLevel: "Red",
    triageReason: "Dolor torácico opresivo con irradiación a mandíbula y diaforesis.",
    vitals: { temp: "37.0°C", hr: "98", bp: "135/88", rr: "18", spo2: "97%" },
    symptoms: ["Chest Pain", "Radiating Pain", "Sweating"]
  },
  {
    id: "case-104",
    name: "Elena Castro",
    age: 19,
    gender: "F",
    timeAdded: "Hace 1 hora",
    triageLevel: "Yellow",
    triageReason: "Dolor en fosa ilíaca derecha con náuseas y fiebre.",
    vitals: { temp: "38.4°C", hr: "92", bp: "118/72", rr: "16", spo2: "99%" },
    symptoms: ["Abdominal Pain RLQ", "Nausea", "Fiebre"]
  },
  {
    id: "case-105",
    name: "Carlos Mendoza",
    age: 72,
    gender: "M",
    timeAdded: "Hace 2 horas",
    triageLevel: "Yellow",
    triageReason: "Paciente geriátrico con confusión mental aguda (qSOFA positivo).",
    vitals: { temp: "37.5°C", hr: "88", bp: "98/60", rr: "22", spo2: "95%" },
    symptoms: ["Confusion"]
  },
  {
    id: "case-106",
    name: "Lucía Díaz",
    age: 34,
    gender: "F",
    timeAdded: "Hace 3 horas",
    triageLevel: "Green",
    triageReason: "Síntomas gripales leves con signos vitales hemodinámicamente estables.",
    vitals: { temp: "37.6°C", hr: "80", bp: "120/80", rr: "16", spo2: "98%" },
    symptoms: ["Tos", "Runny Nose"]
  }
];

const TRIAGE_COLORS = {
  Red: "#ef4444",
  Orange: "#f97316",
  Yellow: "#eab308",
  Green: "#10b981",
  Blue: "#3b82f6"
};

export default function Dashboard() {
  const [cases, setCases] = useState(INITIAL_CASES);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterLevel, setFilterLevel] = useState("All");

  const filteredCases = cases.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.triageReason.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterLevel === "All" || item.triageLevel === filterLevel;
    return matchesSearch && matchesFilter;
  });

  // Calculate statistics
  const totalPatients = cases.length;
  const criticalPatients = cases.filter(c => c.triageLevel === 'Red' || c.triageLevel === 'Orange').length;
  const interactionWarningsCaught = 4; // Mock statistic
  const avgWaitTime = "6.5 min";

  // Calculate triage distribution for custom visual SVG chart
  const distribution = cases.reduce((acc, c) => {
    acc[c.triageLevel] = (acc[c.triageLevel] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="header-container">
        <div>
          <h2 className="page-title">Monitoreo Clínico & Triaje</h2>
          <p className="page-subtitle">Panel de soporte para la toma de decisiones médicas en tiempo real.</p>
        </div>
        <Link href="/new-assessment" className="btn btn-primary">
          <Plus size={18} />
          <span>Nueva Evaluación</span>
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid-4" style={{ marginBottom: '32px' }}>
        <div className="card-glass" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', padding: '12px', borderRadius: '8px', color: '#6366f1' }}>
            <Users size={24} />
          </div>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Evaluaciones Hoy</div>
            <div style={{ fontSize: '24px', fontWeight: '700', marginTop: '2px' }}>{totalPatients}</div>
          </div>
        </div>

        <div className="card-glass" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.12)', padding: '12px', borderRadius: '8px', color: 'var(--color-red)' }}>
            <ShieldAlert size={24} />
          </div>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Casos Críticos / Alta Urgencia</div>
            <div style={{ fontSize: '24px', fontWeight: '700', marginTop: '2px', color: 'var(--color-red)' }}>{criticalPatients}</div>
          </div>
        </div>

        <div className="card-glass" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ backgroundColor: 'rgba(234, 179, 8, 0.12)', padding: '12px', borderRadius: '8px', color: 'var(--color-yellow)' }}>
            <AlertTriangle size={24} />
          </div>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Alertas de Medicación</div>
            <div style={{ fontSize: '24px', fontWeight: '700', marginTop: '2px', color: 'var(--color-yellow)' }}>{interactionWarningsCaught}</div>
          </div>
        </div>

        <div className="card-glass" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ backgroundColor: 'rgba(6, 182, 212, 0.15)', padding: '12px', borderRadius: '8px', color: 'var(--color-primary)' }}>
            <Clock size={24} />
          </div>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Tiempo Promedio Triaje</div>
            <div style={{ fontSize: '24px', fontWeight: '700', marginTop: '2px' }}>{avgWaitTime}</div>
          </div>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid-layout">
        
        {/* Left Column: Active Cases Table/List */}
        <div className="card-glass" style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <h3 className="card-title" style={{ margin: 0 }}>
              <Activity size={18} style={{ color: 'var(--color-primary)' }} />
              Cola de Pacientes Activos ({filteredCases.length})
            </h3>
            
            {/* Search and Filters */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-dim)' }} />
                <input 
                  type="text" 
                  placeholder="Buscar paciente o síntoma..." 
                  className="form-input" 
                  style={{ paddingLeft: '36px', fontSize: '13px', width: '220px', height: '36px' }}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <select 
                className="form-input" 
                style={{ fontSize: '13px', width: '130px', height: '36px', padding: '0 12px' }}
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value)}
              >
                <option value="All">Prioridad: Todos</option>
                <option value="Red">Nivel 1: Rojo</option>
                <option value="Orange">Nivel 2: Naranja</option>
                <option value="Yellow">Nivel 3: Amarillo</option>
                <option value="Green">Nivel 4: Verde</option>
              </select>
            </div>
          </div>

          {filteredCases.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--color-text-dim)' }}>
              No se encontraron registros activos bajo los criterios seleccionados.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filteredCases.map((c) => (
                <div 
                  key={c.id} 
                  className="card-glass card-interactive" 
                  style={{ 
                    padding: '16px', 
                    background: 'rgba(10, 15, 28, 0.4)',
                    borderLeft: `4px solid ${TRIAGE_COLORS[c.triageLevel]}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: '600', fontSize: '16px' }}>{c.name}</span>
                        <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>{c.age} años ({c.gender})</span>
                        <span 
                          style={{ 
                            fontSize: '11px', 
                            padding: '2px 8px', 
                            borderRadius: '4px',
                            fontWeight: '600',
                            backgroundColor: `${TRIAGE_COLORS[c.triageLevel]}22`,
                            color: TRIAGE_COLORS[c.triageLevel],
                            border: `1px solid ${TRIAGE_COLORS[c.triageLevel]}44`
                          }}
                        >
                          {c.triageLevel === 'Red' && 'CRÍTICO'}
                          {c.triageLevel === 'Orange' && 'MUY URGENTE'}
                          {c.triageLevel === 'Yellow' && 'URGENTE'}
                          {c.triageLevel === 'Green' && 'ESTÁNDAR'}
                        </span>
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                        <strong>Criterio Triaje:</strong> {c.triageReason}
                      </div>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-dim)' }}>{c.timeAdded}</span>
                  </div>

                  {/* Vitals Ribbon */}
                  <div 
                    style={{ 
                      display: 'flex', 
                      gap: '16px', 
                      backgroundColor: 'rgba(255, 255, 255, 0.02)',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      flexWrap: 'wrap',
                      border: '1px solid var(--border-light)'
                    }}
                  >
                    <div><span style={{ color: 'var(--color-text-dim)' }}>T°:</span> <span style={{ color: parseFloat(c.vitals.temp) >= 38 ? 'var(--color-yellow)' : 'white', fontWeight: '500' }}>{c.vitals.temp}</span></div>
                    <div><span style={{ color: 'var(--color-text-dim)' }}>FC:</span> <span style={{ color: parseInt(c.vitals.hr) > 100 ? 'var(--color-orange)' : 'white', fontWeight: '500' }}>{c.vitals.hr} bpm</span></div>
                    <div><span style={{ color: 'var(--color-text-dim)' }}>PA:</span> <span style={{ color: parseInt(c.vitals.bp) < 100 ? 'var(--color-red)' : 'white', fontWeight: '500' }}>{c.vitals.bp}</span></div>
                    <div><span style={{ color: 'var(--color-text-dim)' }}>FR:</span> <span style={{ color: parseInt(c.vitals.rr) >= 22 ? 'var(--color-orange)' : 'white', fontWeight: '500' }}>{c.vitals.rr}/min</span></div>
                    <div><span style={{ color: 'var(--color-text-dim)' }}>SpO2:</span> <span style={{ color: parseInt(c.vitals.spo2) < 92 ? 'var(--color-red)' : 'var(--color-green)', fontWeight: '600' }}>{c.vitals.spo2}</span></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Sidebar Statistics & Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Custom SVG Distribution Chart */}
          <div className="card-glass">
            <h3 className="card-title">
              Distribución de Triage
            </h3>
            <div style={{ display: 'flex', justifyContent: 'center', padding: '16px 0', position: 'relative' }}>
              
              {/* Custom SVG Donut Chart */}
              <svg width="180" height="180" viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)' }}>
                {/* Background Ring */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />
                
                {/* Red Slice (Level 1) - count: 2, total: 6 = 33% */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke={TRIAGE_COLORS.Red} strokeWidth="3" 
                  strokeDasharray="33.3 66.7" strokeDashoffset="100" />
                
                {/* Orange Slice (Level 2) - count: 1, total: 6 = 16.7% */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke={TRIAGE_COLORS.Orange} strokeWidth="3" 
                  strokeDasharray="16.7 83.3" strokeDashoffset="66.7" />
                
                {/* Yellow Slice (Level 3) - count: 2, total: 6 = 33.3% */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke={TRIAGE_COLORS.Yellow} strokeWidth="3" 
                  strokeDasharray="33.3 66.7" strokeDashoffset="50" />
                
                {/* Green Slice (Level 4) - count: 1, total: 6 = 16.7% */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke={TRIAGE_COLORS.Green} strokeWidth="3" 
                  strokeDasharray="16.7 83.3" strokeDashoffset="16.7" />
              </svg>
              
              {/* Text indicator inside the circle */}
              <div 
                style={{ 
                  position: 'absolute', 
                  top: '50%', 
                  left: '50%', 
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center'
                }}
              >
                <span style={{ fontSize: '24px', fontWeight: '700' }}>{totalPatients}</span>
                <div style={{ fontSize: '10px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>En Cola</div>
              </div>
            </div>

            {/* Chart Legend */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px', fontSize: '13px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: TRIAGE_COLORS.Red }}></span>
                  Nivel 1 (Rojo) - Resucitación
                </span>
                <span style={{ fontWeight: '600' }}>{distribution.Red || 0}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: TRIAGE_COLORS.Orange }}></span>
                  Nivel 2 (Naranja) - Emergencia
                </span>
                <span style={{ fontWeight: '600' }}>{distribution.Orange || 0}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: TRIAGE_COLORS.Yellow }}></span>
                  Nivel 3 (Amarillo) - Urgencia
                </span>
                <span style={{ fontWeight: '600' }}>{distribution.Yellow || 0}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: TRIAGE_COLORS.Green }}></span>
                  Nivel 4 (Verde) - Estándar
                </span>
                <span style={{ fontWeight: '600' }}>{distribution.Green || 0}</span>
              </div>
            </div>
          </div>

          {/* Quick Info Serverless Card */}
          <div 
            className="card-glass" 
            style={{ 
              background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)',
              borderColor: 'rgba(6, 182, 212, 0.15)'
            }}
          >
            <h4 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '8px', color: 'var(--color-primary-light)' }}>
              ¿Cómo funciona MedDecide?
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: '1.6', marginBottom: '12px' }}>
              Este sistema utiliza un motor de inferencia rule-based alojado en <strong>Serverless API Routes</strong> para evaluar en tiempo real la gravedad del paciente y proponer guías clínicas.
            </p>
            <Link 
              href="/architecture" 
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '4px', 
                fontSize: '13px', 
                color: 'var(--color-primary-light)',
                textDecoration: 'none',
                fontWeight: '600'
              }}
            >
              Ver diagrama de arquitectura <ArrowUpRight size={14} />
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
