import React, { useState, useMemo, useEffect } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { ChevronRight, CheckCircle, AlertCircle, Moon, Sun } from 'lucide-react';
import { QUALITY_CHARACTERISTICS, METRICS, SCENARIOS } from './data';
import { calculateScore, getInterpretation } from './utils';

export default function App() {
  const [step, setStep] = useState(1);
  const [scenario, setScenario] = useState(null);
  const [selectedChars, setSelectedChars] = useState([]);
  const [weights, setWeights] = useState({});
  const [metricValues, setMetricValues] = useState({});
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const handleScenarioSelect = (scen) => {
    setScenario(scen);
    setSelectedChars(scen.defaults.selected);
    setWeights(scen.defaults.weights);
  };

  const toggleChar = (id) => {
    if (scenario) setScenario(null); 
    setSelectedChars(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const totalWeight = Object.values(weights).reduce((a, b) => a + Number(b), 0);
  const isWeightsValid = totalWeight === 100;

  const results = useMemo(() => {
    let totalWeightedScore = 0;
    const charScores = [];

    selectedChars.forEach(charId => {
      const charDef = QUALITY_CHARACTERISTICS.find(c => c.id === charId);
      const charWeight = weights[charId] || 0;
      let subScores = 0;
      let count = 0;
      
      charDef.sub.forEach(sub => {
        const val = metricValues[sub];
        const metricDef = METRICS[sub] || { target: 100, inverse: false, maxAcceptable: 0 };
        if (val !== undefined) {
          subScores += calculateScore(val, metricDef.target, metricDef.inverse, metricDef.maxAcceptable);
          count++;
        }
      });

      const avgScore = count > 0 ? subScores / count : 0;
      const interpretation = getInterpretation(avgScore);
      
      charScores.push({ 
        subject: charDef.name, 
        A: Math.round(avgScore), 
        fullMark: 100,
        interpretation 
      });

      totalWeightedScore += (avgScore * (charWeight / 100));
    });

    return { charScores, totalWeightedScore: Math.round(totalWeightedScore) };
  }, [selectedChars, weights, metricValues]);

  const NextButton = ({ disabled, onClick }) => (
    <button 
      onClick={onClick || (() => setStep(s => s + 1))}
      disabled={disabled}
      className={`flex items-center px-6 py-2 rounded-lg font-bold text-white transition-all
        ${disabled ? (darkMode ? 'bg-slate-600 cursor-not-allowed' : 'bg-gray-300 cursor-not-allowed') : 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-lg'}`}
    >
      Next <ChevronRight className="ml-2 w-4 h-4" />
    </button>
  );

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 p-4 md:p-8 flex justify-center ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      <div className="w-full max-w-5xl">
        
        <header className="mb-10 text-center flex items-center justify-between">
          <div className="flex-1">
            <h1 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>ISO 15939 Simulator</h1>
            <p className={`text-base ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Software Quality Measurement Tool (ITISQS)</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-slate-800 text-amber-300 hover:bg-slate-700' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
            title={darkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {darkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </header>

        {/* Stepper UI */}
        <div className="flex justify-between mb-12 relative px-4 md:px-10">
          <div className={`absolute top-1/2 left-0 right-0 h-1 -z-10 -translate-y-1/2 ${darkMode ? 'bg-slate-600' : 'bg-gray-400'}`} />
          {['Define', 'Plan', 'Collect', 'Analyze'].map((label, idx) => {
            const num = idx + 1;
            const isActive = step === num;
            const isCompleted = step > num;
            return (
              <div key={label} className={`flex flex-col items-center px-2 md:px-4 ${darkMode ? 'bg-slate-950' : 'bg-slate-50'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition-colors border-4 ${darkMode ? 'border-slate-950' : 'border-slate-50'}
                  ${isActive ? 'bg-indigo-600 text-white' : isCompleted ? 'bg-green-500 text-white' : darkMode ? 'bg-slate-600 text-slate-100' : 'bg-gray-300 text-gray-600'}`}>
                  {isCompleted ? <CheckCircle size={20} /> : num}
                </div>
                <span className={`text-xs md:text-sm font-semibold ${isActive ? 'text-indigo-600' : darkMode ? 'text-slate-300' : 'text-gray-500'}`}>{label}</span>
              </div>
            );
          })}
        </div>

        <div className={`rounded-xl shadow-xl p-4 sm:p-6 md:p-8 min-h-[600px] border flex flex-col transition-colors duration-300 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'}`}>
          {step === 1 && (
            <div className="space-y-4 md:space-y-6 flex flex-col flex-grow">
              <h2 className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Step 1: Define Quality Dimensions</h2>
              <p className={`text-base ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Select the ISO 25010 quality characteristics you want to measure, or choose a predefined case study.</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 gap-2 md:gap-3">
                {SCENARIOS.map(s => (
                  <div key={s.id} 
                    onClick={() => handleScenarioSelect(s)}
                    className={`p-3 md:p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md
                    ${scenario?.id === s.id ? (darkMode ? 'border-indigo-500 bg-indigo-900/40' : 'border-indigo-600 bg-indigo-50') : darkMode ? 'border-slate-600 hover:border-indigo-500' : 'border-gray-200 hover:border-indigo-300'}`}>
                    <h3 className={`font-bold text-sm md:text-base mb-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>{s.name}</h3>
                    <p className={`text-xs ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{s.description}</p>
                  </div>
                ))}
              </div>
              
              {/* EKLENDİ: Ayırıcı Çizgi */}
              <hr className={`my-2 ${darkMode ? 'border-slate-600' : 'border-gray-200'}`} />
              
              <h3 className={`font-bold text-base md:text-lg mb-3 md:mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>Or Select Dimensions Manually</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {QUALITY_CHARACTERISTICS.map(char => (
                  <button key={char.id}
                    onClick={() => toggleChar(char.id)}
                    className={`p-3 md:p-4 rounded-lg text-sm md:text-base font-medium text-left transition-colors border
                    ${selectedChars.includes(char.id) ? 'bg-indigo-600 text-white border-indigo-600' : darkMode ? 'bg-slate-700 text-slate-100 border-slate-600 hover:bg-slate-600' : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'}`}>
                    {char.name}
                  </button>
                ))}
              </div>
              <div className="mt-6 md:mt-8 flex justify-end flex-grow items-end"><NextButton disabled={selectedChars.length === 0} /></div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 md:space-y-6 flex flex-col flex-grow">
              <h2 className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Step 2: Plan - Assign Weights</h2>
              <p className={`text-base ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Assign percentage weights to each selected dimension. Total must equal 100%.</p>

              {/* DEĞİŞİKLİK: Ayrı kutular olarak göstermek için grid layout */}
              <div className="grid grid-cols-1 gap-3 md:gap-4">
                {selectedChars.map(charId => {
                  const char = QUALITY_CHARACTERISTICS.find(c => c.id === charId);
                  return (
                    <div key={charId} className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 p-4 md:p-5 rounded-lg border transition-colors ${darkMode ? 'bg-slate-700 border-slate-600 hover:bg-slate-600' : 'bg-slate-50 border-gray-200 hover:bg-white'}`}>
                      <label className={`font-semibold text-sm md:text-base ${darkMode ? 'text-slate-100' : 'text-slate-700'}`}>{char.name}</label>
                      <div className="flex items-center">
                        <input type="number" value={weights[charId] || ''}
                          onChange={(e) => setWeights({...weights, [charId]: Number(e.target.value)})}
                          className={`w-16 md:w-20 p-2 border rounded-lg text-center font-mono text-sm transition-colors ${darkMode ? 'bg-slate-600 border-slate-500 text-slate-100' : 'bg-white border-gray-300 text-slate-800'}`} />
                        <span className={`ml-2 text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>%</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className={`p-3 md:p-4 rounded-lg flex flex-col sm:flex-row sm:justify-between sm:items-center font-bold text-base md:text-lg gap-2 ${isWeightsValid ? (darkMode ? 'bg-green-900/40 text-green-300' : 'bg-green-100 text-green-800') : (darkMode ? 'bg-red-900/40 text-red-300' : 'bg-red-100 text-red-800')}`}>
                <span>Total Weight:</span><span>{totalWeight}%</span>
              </div>
              <div className={`mt-8 flex flex-col sm:flex-row gap-3 justify-between flex-grow items-end`}>
                <button onClick={() => setStep(1)} className={`font-semibold transition-colors text-sm md:text-base ${darkMode ? 'text-slate-300 hover:text-slate-100' : 'text-gray-400 hover:text-gray-600'}`}>Previous</button>
                <NextButton disabled={!isWeightsValid} />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 md:space-y-6 flex flex-col flex-grow">
              <h2 className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Step 3: Collect - Enter Metric Values</h2>
              <p className={`text-base ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Enter measurement values for each sub-characteristic based on ISO 25023 metrics.</p>

              <div className="grid gap-4 md:gap-6 overflow-y-auto">
                {selectedChars.map(charId => {
                  const char = QUALITY_CHARACTERISTICS.find(c => c.id === charId);
                  return (
                    <div key={charId} className={`border rounded-xl overflow-hidden shadow-sm ${darkMode ? 'border-slate-600' : 'border-gray-200'}`}>
                      <div className={`p-4 border-b ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-gray-200'}`}>
                        <h3 className={`font-bold text-base md:text-lg ${darkMode ? 'text-indigo-400' : 'text-indigo-700'}`}>{char.name}</h3>
                      </div>
                      
                      {/* DEĞİŞİKLİK: İç metrikler için çizgili liste yapısı (divide-y) */}
                      <div className={`divide-y ${darkMode ? 'divide-slate-600' : 'divide-gray-200'}`}>
                        {char.sub.map(subName => {
                          const metricDef = METRICS[subName];
                          if(!metricDef) return null;
                          return (
                            <div key={subName} className={`grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 items-start md:items-center p-4 ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
                              <div>
                                <div className={`font-semibold text-sm md:text-base ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>{subName}</div>
                                <div className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Target: {metricDef.target} {metricDef.unit} {metricDef.inverse ? '(Lower is better)' : '(Higher is better)'}</div>
                              </div>
                              <div className="flex items-center justify-end">
                                <input type="number" placeholder="0" value={metricValues[subName] || ''}
                                  onChange={(e) => setMetricValues({...metricValues, [subName]: e.target.value})}
                                  className={`w-16 md:w-24 p-2 border rounded-md text-right text-sm transition-colors ${darkMode ? 'bg-slate-700 border-slate-500 text-slate-100' : 'bg-gray-50 border-gray-300 text-slate-800'}`} />
                                <span className={`ml-2 w-10 md:w-12 text-xs md:text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>{metricDef.unit}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className={`mt-8 flex flex-col sm:flex-row gap-3 justify-between flex-grow items-end`}>
                <button onClick={() => setStep(2)} className={`font-semibold transition-colors text-sm md:text-base ${darkMode ? 'text-slate-300 hover:text-slate-100' : 'text-gray-500 hover:text-gray-700'}`}>Previous</button>
                <NextButton onClick={() => setStep(4)} />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 md:space-y-8 flex flex-col flex-grow overflow-y-auto">
              <h2 className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Step 4: Analyse - Results</h2>
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-4 md:p-8 text-white text-center shadow-lg">
                <h3 className="text-indigo-100 font-medium text-base md:text-lg uppercase tracking-wide">Overall Weighted Quality Score</h3>
                <div className="text-4xl md:text-6xl font-bold my-3 md:my-4">{results.totalWeightedScore} <span className="text-lg md:text-2xl opacity-50">/ 100</span></div>
                <div className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-semibold">{getInterpretation(results.totalWeightedScore).label} Quality</div>
              </div>
              <div className="grid grid-cols-1 gap-4 md:gap-8">
                <div className={`rounded-xl p-3 md:p-4 border h-[450px] md:h-[500px] ${darkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-200'}`}>
                  <h4 className={`font-bold text-center mb-2 text-sm md:text-base ${darkMode ? 'text-white' : 'text-slate-700'}`}>Quality Dimensions Radar Chart</h4>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="60%" data={results.charScores}>
                      <PolarGrid /><PolarAngleAxis dataKey="subject" tick={{fontSize: 12}} /><PolarRadiusAxis angle={30} domain={[0, 100]} />
                      <Radar name="Quality" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.6} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3 md:space-y-4">
                  <h4 className={`font-bold flex items-center gap-2 text-sm md:text-base ${darkMode ? 'text-white' : 'text-slate-700'}`}><AlertCircle className="text-amber-500" size={18}/> Gap Analysis</h4>
                  
                  {/* DEĞİŞİKLİK: Gap Analysis için çizgili liste (divide-y) */}
                  <div className={`border rounded-xl overflow-hidden divide-y ${darkMode ? 'bg-slate-800 border-slate-600 divide-slate-600' : 'bg-white border-gray-200 divide-gray-200'}`}>
                    {results.charScores.map((score, i) => (
                      <div key={i} className={`p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 transition-colors ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-50'}`}>
                        <div>
                          <div className={`font-bold text-sm md:text-base ${darkMode ? 'text-white' : 'text-slate-800'}`}>{score.subject}</div>
                          <div className={`text-xs px-2 py-0.5 rounded-full inline-block mt-1 ${score.interpretation.bg} ${score.interpretation.color} font-bold`}>{score.interpretation.label}</div>
                        </div>
                        <div className="text-right">
                          <div className={`text-xl md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-700'}`}>{score.A}</div>
                          {score.A < 60 && <div className={`text-xs font-semibold ${darkMode ? 'text-red-400' : 'text-red-500'}`}>Critical Gap</div>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className={`mt-6 md:mt-8 pt-4 md:pt-6 border-t ${darkMode ? 'border-slate-600' : 'border-gray-200'}`}>
                <button onClick={() => { setStep(1); setMetricValues({}); setWeights({}); setSelectedChars([]); }}
                  className={`w-full py-2 md:py-3 rounded-lg hover:opacity-90 transition-colors font-bold text-sm md:text-base ${darkMode ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-800 text-white hover:bg-black'}`}>Start New Measurement</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}