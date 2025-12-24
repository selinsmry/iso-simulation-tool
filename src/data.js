// ISO 25010 Quality Characteristics (Full Standard)
export const QUALITY_CHARACTERISTICS = [
  { 
    id: 'func', 
    name: 'Functional Suitability', 
    sub: ['Functional Completeness', 'Functional Correctness', 'Functional Appropriateness'] 
  },
  { 
    id: 'perf', 
    name: 'Performance Efficiency', 
    sub: ['Time Behaviour', 'Resource Utilization', 'Capacity'] 
  },
  { 
    id: 'compat', 
    name: 'Compatibility', 
    sub: ['Co-existence', 'Interoperability'] 
  },
  { 
    id: 'usab', 
    name: 'Usability', 
    sub: ['Appropriateness Recognizability', 'Learnability', 'Operability', 'User Error Protection', 'User Interface Aesthetics', 'Accessibility'] 
  },
  { 
    id: 'rel', 
    name: 'Reliability', 
    sub: ['Maturity', 'Availability', 'Fault Tolerance', 'Recoverability'] 
  },
  { 
    id: 'sec', 
    name: 'Security', 
    sub: ['Confidentiality', 'Integrity', 'Non-repudiation', 'Accountability', 'Authenticity'] 
  },
  { 
    id: 'maint', 
    name: 'Maintainability', 
    sub: ['Modularity', 'Reusability', 'Analysability', 'Modifiability', 'Testability'] 
  },
  { 
    id: 'port', 
    name: 'Portability', 
    sub: ['Adaptability', 'Installability', 'Replaceability'] 
  },
];

// ISO 25023 Metrics Definitions
export const METRICS = {
  // --- Functional Suitability ---
  'Functional Completeness': { unit: '%', target: 100, inverse: false, maxAcceptable: 100 },
  'Functional Correctness': { unit: '%', target: 99, inverse: false, maxAcceptable: 100 }, // Dokümanda 0.95 örneği var
  'Functional Appropriateness': { unit: 'score', target: 5, inverse: false, maxAcceptable: 5 }, // 1-5 Scale

  // --- Performance Efficiency ---
  'Time Behaviour': { unit: 'ms', target: 200, inverse: true, maxAcceptable: 5000 }, // Response Time [cite: 41]
  'Resource Utilization': { unit: '%', target: 50, inverse: true, maxAcceptable: 100 },
  'Capacity': { unit: 'TPS', target: 1000, inverse: false, maxAcceptable: 10000 }, // Transactions Per Second

  // --- Compatibility ---
  'Co-existence': { unit: 'conflicts', target: 0, inverse: true, maxAcceptable: 5 },
  'Interoperability': { unit: '%', target: 100, inverse: false, maxAcceptable: 100 },

  // --- Usability ---
  'Appropriateness Recognizability': { unit: '%', target: 90, inverse: false, maxAcceptable: 100 },
  'Learnability': { unit: 'min', target: 10, inverse: true, maxAcceptable: 60 },
  'Operability': { unit: 'clicks', target: 3, inverse: true, maxAcceptable: 10 }, // [cite: 27]
  'User Error Protection': { unit: '%', target: 95, inverse: false, maxAcceptable: 100 }, // User Error Rate [cite: 43]
  'User Interface Aesthetics': { unit: 'score', target: 90, inverse: false, maxAcceptable: 100 },
  'Accessibility': { unit: '%', target: 100, inverse: false, maxAcceptable: 100 },

  // --- Reliability ---
  'Maturity': { unit: 'hours', target: 720, inverse: false, maxAcceptable: 10000 }, // Mean Time To Failure (MTTF) [cite: 66]
  'Availability': { unit: '%', target: 99.9, inverse: false, maxAcceptable: 100 },
  'Fault Tolerance': { unit: '%', target: 100, inverse: false, maxAcceptable: 100 }, // [cite: 27]
  'Recoverability': { unit: 'sec', target: 30, inverse: true, maxAcceptable: 300 }, // Mean Time To Recover

  // --- Security ---
  'Confidentiality': { unit: 'vuln', target: 0, inverse: true, maxAcceptable: 10 }, // Vulnerability Density [cite: 68]
  'Integrity': { unit: '%', target: 100, inverse: false, maxAcceptable: 100 },
  'Non-repudiation': { unit: '%', target: 100, inverse: false, maxAcceptable: 100 },
  'Accountability': { unit: '%', target: 100, inverse: false, maxAcceptable: 100 },
  'Authenticity': { unit: '%', target: 100, inverse: false, maxAcceptable: 100 },

  // --- Maintainability ---
  'Modularity': { unit: '%', target: 80, inverse: false, maxAcceptable: 100 },
  'Reusability': { unit: '%', target: 50, inverse: false, maxAcceptable: 100 },
  'Analysability': { unit: '/KLOC', target: 0.1, inverse: true, maxAcceptable: 5 }, // Defect Density [cite: 42]
  'Modifiability': { unit: 'hours', target: 4, inverse: true, maxAcceptable: 48 }, // Change Turnaround Time
  'Testability': { unit: '%', target: 85, inverse: false, maxAcceptable: 100 }, // Code Coverage

  // --- Portability ---
  'Adaptability': { unit: 'platforms', target: 5, inverse: false, maxAcceptable: 20 }, // [cite: 27]
  'Installability': { unit: 'sec', target: 60, inverse: true, maxAcceptable: 300 },
  'Replaceability': { unit: 'hours', target: 1, inverse: true, maxAcceptable: 24 },
};

export const SCENARIOS = [
  {
    id: 'iot',
    name: 'IoT System',
    description: 'Internet of Things device with resource constraints.',
    defaults: {
      selected: ['perf', 'compat', 'rel', 'sec'], 
      weights: { perf: 30, compat: 25, rel: 25, sec: 20 }
    }
  },
  {
    id: 'health',
    name: 'Safety Critical (Health)',
    description: 'Healthcare system where reliability and accuracy are life-critical.',
    defaults: {
      selected: ['rel', 'sec', 'func', 'usab'],
      weights: { rel: 40, sec: 30, func: 20, usab: 10 }
    }
  },
  {
    id: 'mobile-app',
    name: 'Mobile Application',
    description: 'Consumer mobile app focused on user experience.',
    defaults: {
      selected: ['usab', 'port', 'perf', 'func'],
      weights: { usab: 40, port: 25, perf: 20, func: 15 }
    }
  },
  {
    id: 'student-portal',
    name: 'Student Portal',
    description: 'Web-based portal focused on usability and functionality.',
    defaults: {
      selected: ['func', 'usab', 'rel', 'perf', 'sec'],
      weights: { func: 30, usab: 25, rel: 20, perf: 15, sec: 10 }
    }
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Platform',
    description: 'Online shopping site requiring high security and concurrency.',
    defaults: {
      selected: ['sec', 'usab', 'rel', 'perf'],
      weights: { sec: 35, usab: 25, rel: 20, perf: 20 }
    }
  },
  {
    id: 'banking',
    name: 'Mobile Banking App',
    description: 'Financial app with high security requirements.',
    defaults: {
      selected: ['sec', 'rel', 'func', 'usab'],
      weights: { sec: 40, rel: 30, func: 15, usab: 15 }
    }
  }
];