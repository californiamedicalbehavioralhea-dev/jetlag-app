import React, { useState, useEffect } from 'react';
import { 
  Sun, Moon, Coffee, Utensils, Activity, Plane, 
  Clock, ChevronRight, Brain, Zap, Shield, Smartphone, Watch, 
  TrendingUp, ArrowRight, CheckCircle2, AlertCircle,
  Menu, X, Droplets, HeartPulse, Bell, User, Pill
} from 'lucide-react';

// ==================== DATA & CONTENT ====================

const PROTOCOL_SECTIONS = [
  {
    id: 'light',
    title: 'Light Therapy',
    icon: Sun,
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/20',
    description: 'The only proven SCN reset method — 1000× more potent than any other cue.',
    tips: [
      'Eastward: Bright light 6-8 AM (30-60 min)',
      'Westward: Bright light 8-10 PM (60-120 min)',
      'Blue-enriched 480nm wavelength optimal',
      'Avoid wrong-timing — can shift clock backward'
    ]
  },
  {
    id: 'sleep',
    title: 'Sleep Architecture',
    icon: Moon,
    color: 'from-indigo-500 to-purple-600',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/20',
    description: 'Anchor sleep, strategic naps, and pre-flight shifting protocols.',
    tips: [
      'Anchor sleep: 4-5h fixed block ~02:00-06:00',
      'Pre-shift: 1-2h/day for 2-3 days before travel',
      'Power naps: ≤20-30 min, before 15:00 only',
      'Avoid sleeping entire flight if misaligned'
    ]
  },
  {
    id: 'caffeine',
    title: 'Caffeine Intelligence',
    icon: Coffee,
    color: 'from-rose-500 to-pink-600',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/20',
    description: 'Strategic stimulant use with chronopharmacology awareness.',
    tips: [
      'Half-life = 5h. 09:00 espresso still 12% active at bedtime',
      'Eastward: 100-200mg on destination awakening',
      'Westward: Single 200mg dose on arrival evening',
      'Cutoff: Last 9h before bedtime'
    ]
  },
  {
    id: 'meals',
    title: 'Chrononutrition',
    icon: Utensils,
    color: 'from-emerald-500 to-teal-600',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20',
    description: 'Food-entrainable oscillator resets peripheral clocks.',
    tips: [
      '16-hour fast before destination breakfast',
      'Protein at breakfast, carbs at dinner',
      'First meal after fasting = strongest zeitgeber',
      'Skip in-flight meals not aligned to destination'
    ]
  },
  {
    id: 'exercise',
    title: 'Exercise PRC',
    icon: Activity,
    color: 'from-sky-500 to-blue-600',
    bgColor: 'bg-sky-500/10',
    borderColor: 'border-sky-500/20',
    description: 'Moderate exercise produces 30-60 min phase shifts.',
    tips: [
      'Advance windows: 07:00 and 13:00-16:00',
      'Delay window: 19:00-22:00',
      'Dead zones: ~02:00 and 16:00',
      'Outdoor > Indoor (light + exercise synergy)'
    ]
  },
  {
    id: 'hydration',
    title: 'Hydration & Cabin',
    icon: Droplets,
    color: 'from-cyan-500 to-blue-500',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/20',
    description: 'Treats travel fatigue (not jet lag) but critical for comfort.',
    tips: [
      '250mL water per flight hour',
      'Cabin humidity 10-20% drives 1.6-2.0L losses',
      'Avoid alcohol — sedates without restorative sleep',
      'Move every 60 min, compression socks 15-20mmHg'
    ]
  }
];

const TIMELINE_EVENTS = [
  { time: '2:30 AM IST / 9:00 PM London', label: 'Takeoff', action: 'Sleep Protocol', detail: 'Dim lights, no screens, melatonin if needed', icon: Moon, status: 'sleep' },
  { time: '6:00 AM IST / 12:30 AM London', label: 'Mid-Flight', action: 'Deep Sleep', detail: 'London is midnight — stay in dark, eye mask on', icon: Moon, status: 'sleep' },
  { time: '10:00 AM IST / 4:30 AM London', label: 'Pre-Wake', action: 'Approaching Dawn', detail: 'Prepare to wake, London morning approaching', icon: Sun, status: 'transition' },
  { time: '12:00 PM IST / 6:30 AM London', label: 'Wake Up', action: 'Bright Light Now', detail: 'Open window shade, drink water, no caffeine yet', icon: Sun, status: 'light' },
  { time: '2:30 PM IST / 9:00 AM London', label: 'Stay Active', action: 'Coffee OK', detail: 'Eat breakfast, stay active, body thinks noon', icon: Coffee, status: 'active' },
  { time: '7:00 AM London', label: 'Landing', action: 'Perfect Timing', detail: 'Awake 4 hours, ready for London day', icon: Plane, status: 'complete' }
];

const ADAPTATION_DATA = [
  { day: 'Day 1', adapted: 25, sleep: '9:00 PM', coffee: '7-10 AM', melatonin: '0.5mg', status: 'Critical' },
  { day: 'Day 2', adapted: 40, sleep: '9:00 PM', coffee: '7-10 AM', melatonin: 'Optional', status: 'Improving' },
  { day: 'Day 3', adapted: 55, sleep: '10:00 PM', coffee: '7-11 AM', melatonin: 'Optional', status: 'Stabilizing' },
  { day: 'Day 5', adapted: 82, sleep: '10:30 PM', coffee: 'Until 12 PM', melatonin: 'None', status: 'Near Normal' },
  { day: 'Day 7', adapted: 95, sleep: '11:00 PM', coffee: 'Normal', melatonin: 'None', status: 'Recovered' }
];

// ==================== COMPONENTS ====================

const Card = ({ children, className = '', hover = true }) => (
  <div className={`bg-slate-900/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 ${hover ? 'hover:border-slate-500/50 hover:bg-slate-800/50 transition-all duration-300' : ''} ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, color = 'blue' }) => {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20'
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${colors[color] || colors.blue}`}>
      {children}
    </span>
  );
};

const ProgressBar = ({ value, color = 'from-blue-500 to-cyan-400', height = 'h-2' }) => (
  <div className={`w-full ${height} bg-slate-800 rounded-full overflow-hidden`}>
    <div 
      className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-1000 ease-out`}
      style={{ width: `${value}%` }}
    />
  </div>
);

const MetricCard = ({ label, value, unit, icon: Icon, trend, color }) => (
  <Card className="relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
      <Icon size={64} className={color} />
    </div>
    <div className="relative z-10">
      <div className="flex items-center gap-2 mb-2">
        <Icon size={18} className={color} />
        <span className="text-slate-400 text-sm font-medium">{label}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-white">{value}</span>
        <span className="text-slate-500 text-sm">{unit}</span>
      </div>
      {trend && (
        <div className="mt-2 flex items-center gap-1 text-xs">
          <TrendingUp size={14} className="text-emerald-400" />
          <span className="text-emerald-400">{trend}</span>
        </div>
      )}
    </div>
  </Card>
);

// ==================== MAIN APP ====================

export default function JetLagApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedProtocol, setSelectedProtocol] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adaptationScore, setAdaptationScore] = useState(63);

  // Simulate live adaptation score animation
  useEffect(() => {
    const interval = setInterval(() => {
      setAdaptationScore(prev => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const next = prev + change;
        return Math.max(0, Math.min(100, next));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const renderDashboard = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Hero Status */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700/50 p-8">
        <div className="absolute inset-0 opacity-5 bg-cover bg-center" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop")'}} />
        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Badge color="purple">Active Trip</Badge>
            <h1 className="text-4xl font-bold text-white mt-4 mb-2">Delhi → London</h1>
            <p className="text-slate-400 text-lg mb-6">Eastward Phase Advance • 5.5 Hour Shift</p>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 bg-slate-800/80 backdrop-blur rounded-xl px-4 py-3 border border-slate-700">
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                  <Clock size={20} className="text-indigo-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Local Time</div>
                  <div className="text-white font-semibold">7:00 PM GMT</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/80 backdrop-blur rounded-xl px-4 py-3 border border-slate-700">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                  <Brain size={20} className="text-amber-400" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Body Thinks</div>
                  <div className="text-white font-semibold">12:30 AM IST</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-300 font-medium">Circadian Alignment</span>
              <span className="text-2xl font-bold text-white">{adaptationScore}%</span>
            </div>
            <ProgressBar value={adaptationScore} color="from-indigo-500 via-purple-500 to-pink-500" height="h-3" />
            <div className="mt-4 flex justify-between text-xs text-slate-500">
              <span>Jet Lagged</span>
              <span>Fully Adapted</span>
            </div>
            <div className="mt-4 p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
              <div className="flex items-start gap-2">
                <Zap size={16} className="text-indigo-400 mt-0.5" />
                <p className="text-sm text-indigo-200">
                  {adaptationScore < 30 ? "Critical phase misalignment. Prioritize anchor sleep and morning light." :
                   adaptationScore < 60 ? "Moderate adaptation in progress. Maintain strict caffeine cutoff." :
                   "Strong alignment. Resume normal schedule with light monitoring."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="Recovery Score" value={adaptationScore} unit="/100" icon={Activity} trend="+12% vs yesterday" color="text-emerald-400" />
        <MetricCard label="Sleep Debt" value="2.5" unit="hrs" icon={Moon} trend="Reducing" color="text-indigo-400" />
        <MetricCard label="Light Exposure" value="45" unit="min" icon={Sun} trend="On target" color="text-amber-400" />
        <MetricCard label="Next Dose" value="0.5" unit="mg melatonin" icon={Pill} trend="8:00 PM" color="text-rose-400" />
      </div>

      {/* Active Protocols */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Active Protocols</h2>
          <button className="text-sm text-slate-400 hover:text-white transition-colors">View All</button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROTOCOL_SECTIONS.map((section) => {
            const Icon = section.icon;
            const isActive = selectedProtocol === section.id;
            return (
              <Card 
                key={section.id} 
                className={`cursor-pointer ${isActive ? 'ring-2 ring-indigo-500/50 bg-slate-800/80' : ''}`}
                onClick={() => setSelectedProtocol(isActive ? null : section.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${section.color} bg-opacity-10`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  {isActive && <CheckCircle2 size={20} className="text-indigo-400" />}
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{section.title}</h3>
                <p className="text-sm text-slate-400 mb-3 line-clamp-2">{section.description}</p>
                {isActive && (
                  <div className="mt-3 pt-3 border-t border-slate-700/50 space-y-2 animate-in slide-in-from-top-2">
                    {section.tips.map((tip, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <ChevronRight size={14} className="text-slate-500 mt-1 shrink-0" />
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      {/* Today's Timeline */}
      <Card className="border-l-4 border-l-indigo-500">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">Today's Timeline</h2>
            <p className="text-sm text-slate-400">Hour-by-hour guidance for London arrival</p>
          </div>
          <Badge color="blue">Live</Badge>
        </div>
        
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-800" />
          <div className="space-y-6">
            {TIMELINE_EVENTS.map((event, i) => {
              const Icon = event.icon;
              const isCurrent = i === 3;
              return (
                <div key={i} className={`relative flex gap-4 ${isCurrent ? 'opacity-100' : 'opacity-60'}`}>
                  <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2 ${
                    isCurrent ? 'bg-indigo-500 border-indigo-400 shadow-lg shadow-indigo-500/30' : 'bg-slate-900 border-slate-700'
                  }`}>
                    <Icon size={14} className={isCurrent ? 'text-white' : 'text-slate-500'} />
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-slate-500">{event.time}</span>
                      {isCurrent && <Badge color="blue">Current</Badge>}
                    </div>
                    <h4 className="text-white font-medium">{event.label}</h4>
                    <p className={`text-sm font-medium ${isCurrent ? 'text-indigo-400' : 'text-slate-400'}`}>{event.action}</p>
                    <p className="text-xs text-slate-500 mt-1">{event.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );

  const renderPlanner = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Eastward Card */}
        <Card className="border-l-4 border-l-rose-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-rose-500/10 rounded-lg">
              <ArrowRight size={20} className="text-rose-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Eastward Travel</h2>
              <p className="text-sm text-slate-400">Delhi → London • Phase Advance</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-400">Difficulty</span>
                <Badge color="rose">Hard</Badge>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-400">Pre-Flight</span>
                <span className="text-white font-medium">3 Days Required</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Recovery</span>
                <span className="text-white font-medium">5-7 Days</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Pre-Flight Protocol</h3>
              {[
                { day: 'Day -3', action: 'Wake 5:30 AM IST, Bright light 6-8 AM, No caffeine after 1 PM, Sleep 9:30 PM', shift: '1h / 5.5h' },
                { day: 'Day -2', action: 'Wake 4:30 AM IST, Bright light 5-7 AM, Melatonin 0.5mg 7 PM, Sleep 8:30 PM', shift: '2h / 5.5h' },
                { day: 'Day -1', action: 'Wake 3:30 AM IST, Bright light 4-6 AM, Melatonin 0.5mg 6 PM, Sleep 7:30 PM', shift: '3h / 5.5h' }
              ].map((item, i) => (
                <div key={i} className="flex gap-3 p-3 bg-slate-800/30 rounded-lg border border-slate-700/30">
                  <div className="w-16 shrink-0 text-xs font-bold text-rose-400 pt-1">{item.day}</div>
                  <div>
                    <p className="text-sm text-slate-300">{item.action}</p>
                    <p className="text-xs text-emerald-400 mt-1 font-medium">{item.shift} shifted</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Westward Card */}
        <Card className="border-l-4 border-l-emerald-500">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <ArrowRight size={20} className="text-emerald-400 transform rotate-180" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Westward Travel</h2>
              <p className="text-sm text-slate-400">London → Delhi • Phase Delay</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-400">Difficulty</span>
                <Badge color="emerald">Easier</Badge>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-slate-400">Pre-Flight</span>
                <span className="text-white font-medium">2 Days Recommended</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Recovery</span>
                <span className="text-white font-medium">3-5 Days</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Pre-Flight Protocol</h3>
              {[
                { day: 'Day -2', action: 'Wake 8:00 AM BST, Evening light 8-10 PM, Caffeine OK until 5 PM, Sleep 12:00 AM', shift: '1h / 5.5h' },
                { day: 'Day -1', action: 'Wake 9:00 AM BST, Evening light 9-11 PM, Caffeine OK until 6 PM, Sleep 1:00 AM', shift: '2h / 5.5h' },
                { day: 'Departure', action: 'Wake 10:00 AM BST, Evening light 10 PM-12 AM, Caffeine OK until 7 PM, Sleep 2:00 AM', shift: '3h / 5.5h' }
              ].map((item, i) => (
                <div key={i} className="flex gap-3 p-3 bg-slate-800/30 rounded-lg border border-slate-700/30">
                  <div className="w-20 shrink-0 text-xs font-bold text-emerald-400 pt-1">{item.day}</div>
                  <div>
                    <p className="text-sm text-slate-300">{item.action}</p>
                    <p className="text-xs text-emerald-400 mt-1 font-medium">{item.shift} shifted</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Comparison Table */}
      <Card>
        <h3 className="text-lg font-bold text-white mb-4">Eastward vs Westward Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Parameter</th>
                <th className="text-left py-3 px-4 text-rose-400 font-medium">Eastward (Delhi→London)</th>
                <th className="text-left py-3 px-4 text-emerald-400 font-medium">Westward (London→Delhi)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                ['Time Shift', 'Advance clock (earlier)', 'Delay clock (later)'],
                ['Natural Drift', 'Fights the ~24.18h drift', 'Rides the natural drift'],
                ['Light Strategy', 'Morning bright light (6-8 AM)', 'Evening bright light (8-10 PM)'],
                ['Caffeine Cutoff', '1-2 PM (strict)', '3-4 PM (more forgiving)'],
                ['Melatonin', 'More helpful (0.5mg daily)', 'Less needed (optional)'],
                ['Key Challenge', 'Staying awake until local bedtime', 'Falling asleep at local bedtime']
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/30">
                  <td className="py-3 px-4 text-slate-300">{row[0]}</td>
                  <td className="py-3 px-4 text-slate-400">{row[1]}</td>
                  <td className="py-3 px-4 text-slate-400">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  const renderRecovery = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid md:grid-cols-5 gap-4">
        {ADAPTATION_DATA.map((day, i) => (
          <Card key={i} className={`${i === 1 ? 'ring-2 ring-indigo-500/30 bg-slate-800/80' : ''}`}>
            <div className="text-center">
              <div className="text-xs text-slate-500 mb-1">{day.day}</div>
              <div className="text-2xl font-bold text-white mb-2">{day.adapted}%</div>
              <ProgressBar value={day.adapted} color={day.adapted > 80 ? 'from-emerald-500 to-teal-400' : day.adapted > 50 ? 'from-blue-500 to-indigo-400' : 'from-amber-500 to-orange-400'} height="h-1.5" />
              <div className="mt-3 space-y-1 text-xs">
                <div className="text-slate-400">Sleep: <span className="text-slate-200">{day.sleep}</span></div>
                <div className="text-slate-400">Coffee: <span className="text-slate-200">{day.coffee}</span></div>
                <div className="text-slate-400">Melatonin: <span className="text-slate-200">{day.melatonin}</span></div>
              </div>
              <Badge color={day.adapted > 80 ? 'green' : day.adapted > 50 ? 'blue' : 'amber'} className="mt-3 inline-block">
                {day.status}
              </Badge>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Coffee size={20} className="text-rose-400" />
            Caffeine Intelligence Engine
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <div className="flex justify-between mb-2">
                <span className="text-slate-300 font-medium">Current Status</span>
                <Badge color="rose">BLOCKED</Badge>
              </div>
              <p className="text-sm text-slate-400 mb-3">
                It's 3 PM London time. Your body thinks it's 8:30 PM — coffee now will delay adaptation by 2 hours.
              </p>
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm text-white transition-colors">Switch to Decaf</button>
                <button className="flex-1 py-2 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-lg text-sm text-rose-400 transition-colors">Override</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-700/30">
                <div className="text-xs text-slate-500 mb-1">Coffee Window</div>
                <div className="text-white font-medium">7:00 - 10:00 AM</div>
                <div className="text-xs text-slate-500 mt-1">80-100mg caffeine</div>
              </div>
              <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-700/30">
                <div className="text-xs text-slate-500 mb-1">Tea Window</div>
                <div className="text-white font-medium">Until 2:00 PM</div>
                <div className="text-xs text-slate-500 mt-1">30-50mg caffeine + L-theanine</div>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Pill size={20} className="text-indigo-400" />
            Supplement Protocol
          </h3>
          <div className="space-y-3">
            {[
              { name: 'Melatonin', dose: '0.5mg', time: '8:00 PM', status: 'Recommended', color: 'indigo', desc: 'Low-dose, near-physiological phase shifting' },
              { name: 'Magnesium', dose: '500mg', time: 'With dinner', status: 'Optional', color: 'emerald', desc: 'Glycinate form for sleep onset support' },
              { name: 'L-Theanine', dose: '200mg', time: 'Afternoon tea', status: 'Active', color: 'amber', desc: 'Calming without sedation' }
            ].map((supp, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-slate-800/30 rounded-lg border border-slate-700/30">
                <div className="w-10 h-10 rounded-full bg-slate-700/50 flex items-center justify-center shrink-0">
                  <Pill size={18} className="text-slate-300" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="text-white font-medium">{supp.name}</h4>
                    <Badge color={supp.color}>{supp.status}</Badge>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{supp.dose} • {supp.time}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{supp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );

  const renderScience = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="md:col-span-2">
          <h3 className="text-lg font-bold text-white mb-4">Phase Response Curve (PRC)</h3>
          <div className="relative h-64 bg-slate-800/50 rounded-xl border border-slate-700/50 p-4 flex items-end justify-between gap-2">
            {[...Array(24)].map((_, i) => {
              const height = i < 6 ? 20 + i * 15 : i < 12 ? 100 - (i-6) * 10 : i < 18 ? 30 : 10 + (i-18) * 5;
              const isAdvance = i >= 18 || i <= 6;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div 
                    className={`w-full rounded-t-sm ${isAdvance ? 'bg-indigo-500/60' : 'bg-amber-500/60'}`}
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[10px] text-slate-500">{i}h</span>
                </div>
              );
            })}
            <div className="absolute top-4 left-4 bg-slate-900/80 px-3 py-1 rounded-lg border border-slate-700">
              <span className="text-xs text-slate-300">CBTmin Reference Point</span>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-indigo-500" />
              <span className="text-xs text-slate-400">Phase Advance (Eastward)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-xs text-slate-400">Phase Delay (Westward)</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-bold text-white mb-4">SCN Master Clock</h3>
          <div className="space-y-4">
            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <div className="text-xs text-slate-500 mb-1">Neurons</div>
              <div className="text-xl font-bold text-white">50,000</div>
              <div className="text-xs text-slate-400">Suprachiasmatic nucleus</div>
            </div>
            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <div className="text-xs text-slate-500 mb-1">Endogenous Period</div>
              <div className="text-xl font-bold text-white">24.18h</div>
              <div className="text-xs text-slate-400">Why delay feels easier</div>
            </div>
            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <div className="text-xs text-slate-500 mb-1">Natural Shift Rate</div>
              <div className="text-xl font-bold text-white">~1h/day</div>
              <div className="text-xs text-slate-400">Untreated eastward</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-lg font-bold text-white mb-4">Key Principles</h3>
          <div className="space-y-3">
            {[
              { num: '01', title: 'Light beats everything', desc: 'Only intervention that consistently shifts SCN 1.5-2h/day' },
              { num: '02', title: 'Direction trumps duration', desc: 'Wrong-timed light shifts clock backward' },
              { num: '03', title: 'Pre-shift before flying', desc: '3 days of 1h/day pre-shifting halves arrival deficit' },
              { num: '04', title: 'For Δ ≥ 12h, choose shorter', desc: 'Long shifts best handled as phase delay' },
              { num: '05', title: 'First meal is second clock', desc: '16h fast + destination breakfast resets FEO' }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-3 bg-slate-800/30 rounded-lg border border-slate-700/30">
                <span className="text-lg font-bold text-slate-600 shrink-0">{item.num}</span>
                <div>
                  <h4 className="text-white font-medium text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-bold text-white mb-4">Edge Cases</h3>
          <div className="space-y-4">
            <div className="p-4 bg-amber-500/5 rounded-xl border border-amber-500/20">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle size={16} className="text-amber-400" />
                <span className="text-amber-400 font-medium text-sm">Delhi → Los Angeles (-13.5h)</span>
              </div>
              <p className="text-xs text-slate-400">
                Advance 10.5h vs Delay 13.5h. Body prefers delay (rides the 24.18h drift). 
                Treat as westward biological shift despite eastward geography.
              </p>
            </div>
            <div className="p-4 bg-indigo-500/5 rounded-xl border border-indigo-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Brain size={16} className="text-indigo-400" />
                <span className="text-indigo-400 font-medium text-sm">London → Sydney (+10h)</span>
              </div>
              <p className="text-xs text-slate-400">
                Advance 10h vs Delay 14h. Advance is shorter but consider split treatment 
                for ultra-long haul given cumulative sleep debt.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'planner', label: 'Travel Planner', icon: Plane },
    { id: 'recovery', label: 'Recovery', icon: HeartPulse },
    { id: 'science', label: 'Science', icon: Brain }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Clock size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Jet Lag<span className="text-indigo-400">Smart</span></span>
            </div>

            {/* Desktop Tabs */}
            <div className="hidden md:flex items-center gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab.id 
                        ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
              </button>
              <div className="w-8 h-8 bg-gradient-to-br from-slate-700 to-slate-600 rounded-full flex items-center justify-center border border-slate-500">
                <User size={16} className="text-white" />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-slate-400"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl">
            <div className="px-4 py-3 space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id); setMobileMenuOpen(false); }}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium ${
                      activeTab === tab.id ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-400'
                    }`}
                  >
                    <Icon size={18} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'planner' && renderPlanner()}
        {activeTab === 'recovery' && renderRecovery()}
        {activeTab === 'science' && renderScience()}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 mt-12 py-8 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-slate-500">
            Evidence-based circadian protocol • Based on NEJM, Cochrane, and AASM guidelines
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <span className="flex items-center gap-1"><Shield size={14} /> HIPAA Compliant</span>
            <span className="flex items-center gap-1"><Smartphone size={14} /> Offline Mode</span>
            <span className="flex items-center gap-1"><Watch size={14} /> Wearable Ready</span>
          </div>
        </div>
      </footer>
    </div>
  );
}