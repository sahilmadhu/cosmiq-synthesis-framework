// CosmIQ Cross-System Synthesis Framework Interactive Application
document.addEventListener('DOMContentLoaded', function() {
    // Application data from the research
    const frameworkData = {
        "framework_overview": {
            "title": "CosmIQ Cross-System Synthesis Framework",
            "subtitle": "Combining Ancient Wisdom with Modern AI Intelligence",
            "key_innovation": "World's first platform integrating Vedic Astrology, Numerology, Palmistry, and Face Reading",
            "cultural_authenticity": "Based on traditional Samudrika Shastra and validated by certified experts",
            "technical_approach": "AI-driven synthesis with adaptive weighting and explainable intelligence"
        },
        "systems_analysis": [
            {
                "system": "Vedic Astrology",
                "accuracy": "95%+",
                "complexity": "Medium",
                "cultural_authority": "Highest",
                "key_components": ["Birth Chart (Kundali)", "Planetary Periods (Dasha)", "Transit Analysis", "Yogas & Combinations"],
                "data_inputs": ["Birth Date/Time", "Birth Location", "Current Date/Time"],
                "algorithms": ["Swiss Ephemeris", "Vimshottari Dasha", "Ayanamsa Correction"],
                "implementation_notes": "Use established libraries like PyEphem or Swiss Ephemeris for planetary calculations",
                "expert_validation": "Requires certified Jyotish practitioners for interpretation validation",
                "cultural_basis": "Parashari and Jaimini systems, authenticated by traditional authorities"
            },
            {
                "system": "Numerology", 
                "accuracy": "85%+",
                "complexity": "Low",
                "cultural_authority": "High",
                "key_components": ["Life Path Number", "Expression Number", "Soul Urge Number", "Personality Number"],
                "data_inputs": ["Full Birth Name", "Birth Date", "Commonly Used Name"],
                "algorithms": ["Chaldean Method (1-8)", "Pythagorean Method (1-9)", "Compound Numbers", "Master Numbers"],
                "implementation_notes": "Simple string-to-number conversion with special handling for compound numbers",
                "expert_validation": "Certified numerology practitioners for interpretation accuracy",
                "cultural_basis": "Traditional Chaldean system with Vedic sound vibration principles"
            },
            {
                "system": "Palmistry",
                "accuracy": "60-70%",
                "complexity": "High", 
                "cultural_authority": "Highest",
                "key_components": ["Major Lines (Life, Head, Heart)", "Minor Lines (Fate, Sun, Mercury)", "Mounts", "Hand Shape & Fingers"],
                "data_inputs": ["Palm Images (Both Hands)", "Hand Measurements", "Line Patterns"],
                "algorithms": ["Computer Vision (OpenCV)", "MediaPipe Hand Landmarks", "Line Detection", "Mount Analysis"],
                "implementation_notes": "Requires sophisticated image processing and pattern recognition",
                "expert_validation": "Traditional palmists for cultural authenticity and interpretation",
                "cultural_basis": "Hasta Samudrika Shastra and classical Indian palmistry texts"
            },
            {
                "system": "Face Reading",
                "accuracy": "80-90%",
                "complexity": "Medium",
                "cultural_authority": "Medium",
                "key_components": ["Facial Structure", "Eye Shape & Position", "Nose Characteristics", "Mouth & Lip Analysis"],
                "data_inputs": ["Facial Images", "Facial Measurements", "Feature Coordinates"],
                "algorithms": ["Facial Landmark Detection", "Feature Proportion Analysis", "Symmetry Measurement", "ML Personality Mapping"],
                "implementation_notes": "Combine modern AI with traditional Samudrika Shastra principles",
                "expert_validation": "Face reading experts and modern psychology validation",
                "cultural_basis": "Mukh Samudrika Shastra with contemporary personality research"
            }
        ],
        "integration_matrix": [
            {"use_case": "Life Events & Timing", "vedic": 60, "numerology": 25, "palmistry": 15, "face": 0, "reasoning": "Vedic astrology excels at timing through dasha systems", "confidence": "High"},
            {"use_case": "Personality Assessment", "vedic": 0, "numerology": 25, "palmistry": 35, "face": 40, "reasoning": "Physical features directly reflect personality traits", "confidence": "Medium-High"},
            {"use_case": "Career Guidance", "vedic": 45, "numerology": 25, "palmistry": 30, "face": 0, "reasoning": "10th house analysis combined with natural talents from palmistry", "confidence": "High"},
            {"use_case": "Relationship Compatibility", "vedic": 50, "numerology": 30, "palmistry": 0, "face": 20, "reasoning": "Traditional Guna Milan with numerological harmony", "confidence": "Medium"},
            {"use_case": "Health Insights", "vedic": 35, "numerology": 0, "palmistry": 50, "face": 15, "reasoning": "Palmistry traditionally strongest for health constitution", "confidence": "Medium"}
        ],
        "personalization_profiles": [
            {
                "user_type": "Traditional",
                "description": "Strong cultural connection to Vedic traditions",
                "weights": {"vedic": 50, "numerology": 15, "palmistry": 30, "face": 5},
                "characteristics": ["Prefers Sanskrit terminology", "Values traditional authority", "Familiar with cultural practices"],
                "ui_preferences": ["Traditional symbols", "Cultural references", "Expert authority emphasis"]
            },
            {
                "user_type": "Modern",
                "description": "Technology-forward approach to spirituality", 
                "weights": {"vedic": 20, "numerology": 30, "palmistry": 10, "face": 40},
                "characteristics": ["Seeks scientific backing", "Comfortable with AI", "Values innovation"],
                "ui_preferences": ["Clean modern design", "Scientific explanations", "Technology integration"]
            },
            {
                "user_type": "Balanced",
                "description": "Equal appreciation for tradition and innovation",
                "weights": {"vedic": 35, "numerology": 15, "palmistry": 25, "face": 25},
                "characteristics": ["Cultural bridge seeking", "Comprehensive analysis preference", "Both authenticity and accuracy valued"],
                "ui_preferences": ["Hybrid approach", "Multiple perspectives", "Balanced explanations"]
            }
        ],
        "technical_implementation": {
            "phase_1_mvp": {
                "timeline": "0-6 months",
                "budget": "$150-250K",
                "systems": ["Vedic Astrology Engine", "Basic Numerology Calculator"],
                "features": ["Birth chart generation", "Basic predictions", "Simple synthesis"],
                "technical_requirements": ["Swiss Ephemeris integration", "Database schema design", "Basic AI weighting"],
                "deliverables": ["Core calculation engines", "Basic UI", "Expert validation framework"]
            },
            "phase_2_growth": {
                "timeline": "6-18 months", 
                "budget": "$300-500K",
                "systems": ["Complete 4-system integration", "Advanced AI synthesis"],
                "features": ["Palm/face analysis", "Context-aware weighting", "Expert consultations"],
                "technical_requirements": ["Computer vision models", "ML training pipeline", "Advanced personalization"],
                "deliverables": ["Full synthesis engine", "Mobile camera integration", "Expert network platform"]
            },
            "phase_3_scale": {
                "timeline": "18+ months",
                "budget": "$500K-1M+", 
                "systems": ["ML optimization", "Predictive analytics"],
                "features": ["Intelligent personalization", "Accuracy tracking", "Global localization"],
                "technical_requirements": ["Deep learning models", "Analytics platform", "Localization framework"],
                "deliverables": ["Self-optimizing AI", "Global platform", "Research integration"]
            }
        },
        "expert_validation": {
            "quality_standards": {
                "vedic_astrology": "Minimum 5 years certified practice, traditional lineage verification",
                "numerology": "Certified practitioner with Chaldean and Pythagorean expertise", 
                "palmistry": "Traditional training in Hasta Samudrika with practical experience",
                "face_reading": "Mukh Samudrika knowledge with modern psychology understanding"
            },
            "validation_process": {
                "content_review": "All AI interpretations reviewed by certified experts",
                "cultural_authenticity": "Traditional authorities validate cultural representation",
                "accuracy_testing": "Longitudinal studies and user feedback for accuracy measurement",
                "continuous_improvement": "Regular expert feedback integration and model updates"
            }
        }
    };

    // Chart colors
    const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

    // Navigation functionality - FIXED
    function initNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                    const offsetPosition = elementPosition - navbarHeight - 20;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update active state
                    navLinks.forEach(nl => nl.classList.remove('active'));
                    this.classList.add('active');
                }
            });
        });

        // Scroll spy functionality
        function updateActiveNav() {
            const sections = document.querySelectorAll('.section');
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const scrollPos = window.scrollY + navbarHeight + 100;

            sections.forEach(section => {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;
                const id = section.getAttribute('id');

                if (scrollPos >= top && scrollPos <= bottom) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === '#' + id) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }
        
        window.addEventListener('scroll', updateActiveNav);
        
        // Set first nav item as active initially
        if (navLinks.length > 0) {
            navLinks[0].classList.add('active');
        }
    }

    // Populate systems grid - FIXED
    function populateSystemsGrid() {
        const container = document.getElementById('systemsGrid');
        if (!container) return;
        
        frameworkData.systems_analysis.forEach((system, index) => {
            const card = document.createElement('div');
            card.className = 'system-card';
            card.dataset.system = system.system.toLowerCase().replace(' ', '_');
            
            card.innerHTML = `
                <div class="system-header">
                    <div class="system-name">${system.system}</div>
                    <div class="system-stats">
                        <div class="stat-item">Accuracy: <span class="stat-value">${system.accuracy}</span></div>
                        <div class="stat-item">Complexity: <span class="stat-value">${system.complexity}</span></div>
                        <div class="stat-item">Authority: <span class="stat-value">${system.cultural_authority}</span></div>
                    </div>
                </div>
                <div class="system-body">
                    <p class="system-description">${system.cultural_basis}</p>
                    <div class="expand-indicator">Click to view implementation details</div>
                    <div class="system-details">
                        <div class="detail-section">
                            <h5>Key Components</h5>
                            <ul class="detail-list">
                                ${system.key_components.map(comp => `<li>${comp}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="detail-section">
                            <h5>Data Inputs</h5>
                            <ul class="detail-list">
                                ${system.data_inputs.map(input => `<li>${input}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="detail-section">
                            <h5>Algorithms</h5>
                            <ul class="detail-list">
                                ${system.algorithms.map(algo => `<li>${algo}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="detail-section">
                            <h5>Implementation Notes</h5>
                            <p>${system.implementation_notes}</p>
                        </div>
                        <div class="detail-section">
                            <h5>Expert Validation</h5>
                            <p>${system.expert_validation}</p>
                        </div>
                    </div>
                </div>
            `;
            
            // Add click handler for expanding - FIXED
            card.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                this.classList.toggle('expanded');
                const indicator = this.querySelector('.expand-indicator');
                if (this.classList.contains('expanded')) {
                    indicator.textContent = 'Click to collapse details';
                } else {
                    indicator.textContent = 'Click to view implementation details';
                }
            });
            
            container.appendChild(card);
        });
    }

    // Populate integration matrix - FIXED
    function populateIntegrationMatrix() {
        const container = document.getElementById('integrationMatrix');
        if (!container) return;
        
        // Create header
        const header = document.createElement('div');
        header.className = 'matrix-header';
        header.innerHTML = `
            <div class="matrix-cell">Use Case</div>
            <div class="matrix-cell">Vedic</div>
            <div class="matrix-cell">Numerology</div>
            <div class="matrix-cell">Palmistry</div>
            <div class="matrix-cell">Face</div>
            <div class="matrix-cell">Confidence</div>
        `;
        container.appendChild(header);

        // Create rows
        frameworkData.integration_matrix.forEach((row, index) => {
            const matrixRow = document.createElement('div');
            matrixRow.className = 'matrix-row';
            
            const confidenceClass = row.confidence === 'High' ? 'confidence-high' : 
                                  row.confidence === 'Medium-High' ? 'confidence-medium-high' : 'confidence-medium';
            
            matrixRow.innerHTML = `
                <div class="matrix-cell use-case-cell">${row.use_case}</div>
                <div class="matrix-cell weight-cell" data-use-case="${row.use_case}" data-system="vedic" data-weight="${row.vedic}">${row.vedic}%</div>
                <div class="matrix-cell weight-cell" data-use-case="${row.use_case}" data-system="numerology" data-weight="${row.numerology}">${row.numerology}%</div>
                <div class="matrix-cell weight-cell" data-use-case="${row.use_case}" data-system="palmistry" data-weight="${row.palmistry}">${row.palmistry}%</div>
                <div class="matrix-cell weight-cell" data-use-case="${row.use_case}" data-system="face" data-weight="${row.face}">${row.face}%</div>
                <div class="matrix-cell confidence-cell ${confidenceClass}">${row.confidence}</div>
            `;
            
            container.appendChild(matrixRow);
        });

        // Add click handlers for weight cells - FIXED
        setTimeout(() => {
            const weightCells = container.querySelectorAll('.weight-cell');
            weightCells.forEach(cell => {
                cell.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const useCase = this.dataset.useCase;
                    const system = this.dataset.system;
                    const weight = this.dataset.weight;
                    
                    const matrixData = frameworkData.integration_matrix.find(row => row.use_case === useCase);
                    showIntegrationModal(useCase, system, weight, matrixData);
                });
            });
        }, 100);
    }

    // Show integration modal - FIXED
    function showIntegrationModal(useCase, system, weight, matrixData) {
        const modal = document.getElementById('integrationModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        
        if (!modal || !modalTitle || !modalBody) return;
        
        modalTitle.textContent = `${useCase} - ${system.charAt(0).toUpperCase() + system.slice(1)} (${weight}%)`;
        
        modalBody.innerHTML = `
            <div class="modal-section">
                <h4>Weighting Rationale</h4>
                <p>${matrixData.reasoning}</p>
            </div>
            <div class="modal-section">
                <h4>Confidence Level</h4>
                <p><strong>${matrixData.confidence}</strong> - Based on traditional authorities and modern validation studies</p>
            </div>
            <div class="modal-section">
                <h4>Expert Validation Required</h4>
                <p>This weighting requires validation from certified practitioners in ${system} to ensure cultural authenticity and accuracy.</p>
            </div>
            <div class="modal-section">
                <h4>Implementation Notes</h4>
                <p>System weight of ${weight}% should be applied when processing ${useCase.toLowerCase()} queries. Consider user personalization adjustments.</p>
            </div>
        `;
        
        modal.classList.remove('hidden');
    }

    // Close modal functionality - FIXED
    function initModalHandlers() {
        const modal = document.getElementById('integrationModal');
        if (!modal) return;
        
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        
        function closeModal() {
            modal.classList.add('hidden');
        }
        
        if (closeBtn) {
            closeBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeModal();
            });
        }
        
        if (overlay) {
            overlay.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeModal();
            });
        }
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });
    }

    // Populate personalization profiles
    function populatePersonalizationProfiles() {
        const container = document.getElementById('profilesGrid');
        if (!container) return;
        
        frameworkData.personalization_profiles.forEach(profile => {
            const card = document.createElement('div');
            card.className = 'profile-card hover-lift';
            
            card.innerHTML = `
                <div class="profile-name">${profile.user_type}</div>
                <div class="profile-description">${profile.description}</div>
                <div class="profile-weights">
                    <div class="weight-item">
                        <div class="weight-value">${profile.weights.vedic}%</div>
                        <div>Vedic</div>
                    </div>
                    <div class="weight-item">
                        <div class="weight-value">${profile.weights.numerology}%</div>
                        <div>Numerology</div>
                    </div>
                    <div class="weight-item">
                        <div class="weight-value">${profile.weights.palmistry}%</div>
                        <div>Palmistry</div>
                    </div>
                    <div class="weight-item">
                        <div class="weight-value">${profile.weights.face}%</div>
                        <div>Face</div>
                    </div>
                </div>
                <div class="profile-characteristics">
                    <h5>Characteristics</h5>
                    <div class="characteristics-list">${profile.characteristics.join(', ')}</div>
                </div>
            `;
            
            container.appendChild(card);
        });
    }

    // Create weighting chart
    function createWeightingChart() {
        const ctx = document.getElementById('weightingChart');
        if (!ctx) return;
        
        const profileData = frameworkData.personalization_profiles;
        
        new Chart(ctx.getContext('2d'), {
            type: 'radar',
            data: {
                labels: ['Vedic Astrology', 'Numerology', 'Palmistry', 'Face Reading'],
                datasets: profileData.map((profile, index) => ({
                    label: profile.user_type,
                    data: [profile.weights.vedic, profile.weights.numerology, profile.weights.palmistry, profile.weights.face],
                    backgroundColor: chartColors[index] + '20',
                    borderColor: chartColors[index],
                    borderWidth: 2,
                    pointBackgroundColor: chartColors[index],
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }))
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 50,
                        ticks: {
                            stepSize: 10
                        }
                    }
                }
            }
        });
    }

    // Initialize technical tabs - FIXED
    function initTechnicalTabs() {
        const tabs = document.querySelectorAll('.tech-tab');
        const panels = document.querySelectorAll('.tech-panel');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const targetPanel = this.dataset.tab;
                
                // Update tab states
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Update panel states
                panels.forEach(panel => {
                    panel.classList.remove('active');
                    if (panel.id === targetPanel + '-panel') {
                        panel.classList.add('active');
                    }
                });
            });
        });
    }

    // Populate technical roadmap
    function populateTechnicalRoadmap() {
        const container = document.getElementById('technicalRoadmap');
        if (!container) return;
        
        const phases = [
            {
                name: 'Phase 1: MVP',
                data: frameworkData.technical_implementation.phase_1_mvp
            },
            {
                name: 'Phase 2: Growth',
                data: frameworkData.technical_implementation.phase_2_growth
            },
            {
                name: 'Phase 3: Scale',
                data: frameworkData.technical_implementation.phase_3_scale
            }
        ];
        
        phases.forEach(phase => {
            const phaseDiv = document.createElement('div');
            phaseDiv.className = 'roadmap-phase';
            
            phaseDiv.innerHTML = `
                <div class="phase-header">
                    <div class="phase-name">${phase.name}</div>
                    <div class="phase-timeline">${phase.data.timeline}</div>
                    <div class="phase-budget">Budget: ${phase.data.budget}</div>
                </div>
                <div class="phase-details">
                    <div class="phase-section">
                        <h5>Systems</h5>
                        <ul>
                            ${phase.data.systems.map(system => `<li>${system}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="phase-section">
                        <h5>Features</h5>
                        <ul>
                            ${phase.data.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="phase-section">
                        <h5>Technical Requirements</h5>
                        <ul>
                            ${phase.data.technical_requirements.map(req => `<li>${req}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="phase-section">
                        <h5>Deliverables</h5>
                        <ul>
                            ${phase.data.deliverables.map(deliverable => `<li>${deliverable}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `;
            
            container.appendChild(phaseDiv);
        });
    }

    // Populate API specifications
    function populateAPISpecs() {
        const container = document.getElementById('apiSpecs');
        if (!container) return;
        
        const apis = [
            {
                name: 'Vedic Astrology API',
                endpoints: [
                    'POST /api/vedic/birth-chart - Generate birth chart',
                    'GET /api/vedic/dasha/{user_id} - Get current dasha period',
                    'POST /api/vedic/transit - Analyze current transits',
                    'GET /api/vedic/yogas/{chart_id} - Identify yogas and combinations'
                ]
            },
            {
                name: 'Numerology API',
                endpoints: [
                    'POST /api/numerology/calculate - Calculate core numbers',
                    'GET /api/numerology/compatibility - Check name/date compatibility',
                    'POST /api/numerology/compound - Analyze compound numbers',
                    'GET /api/numerology/interpretation/{number} - Get interpretations'
                ]
            },
            {
                name: 'Palmistry API',
                endpoints: [
                    'POST /api/palmistry/analyze - Upload and analyze palm images',
                    'GET /api/palmistry/lines/{analysis_id} - Get line analysis',
                    'GET /api/palmistry/mounts/{analysis_id} - Get mount analysis',
                    'POST /api/palmistry/compare - Compare both hands'
                ]
            },
            {
                name: 'Face Reading API',
                endpoints: [
                    'POST /api/face/analyze - Upload and analyze facial features',
                    'GET /api/face/personality/{analysis_id} - Get personality mapping',
                    'GET /api/face/features/{analysis_id} - Get feature proportions',
                    'POST /api/face/symmetry - Analyze facial symmetry'
                ]
            },
            {
                name: 'Synthesis API',
                endpoints: [
                    'POST /api/synthesis/combine - Combine all system results',
                    'GET /api/synthesis/weights/{user_type} - Get personalized weights',
                    'POST /api/synthesis/confidence - Calculate confidence scores',
                    'GET /api/synthesis/explanation/{synthesis_id} - Get AI explanations'
                ]
            }
        ];
        
        apis.forEach(api => {
            const section = document.createElement('div');
            section.className = 'api-section';
            
            section.innerHTML = `
                <h4>${api.name}</h4>
                <div class="api-endpoints">
                    ${api.endpoints.map(endpoint => `<div class="api-endpoint">${endpoint}</div>`).join('')}
                </div>
            `;
            
            container.appendChild(section);
        });
    }

    // Populate database schema
    function populateDatabaseSchema() {
        const container = document.getElementById('databaseSchema');
        if (!container) return;
        
        const schemas = [
            {
                name: 'User Profiles',
                schema: `{
  "user_id": "uuid",
  "demographics": {
    "age_range": "string",
    "cultural_background": "string",
    "spiritual_inclination": "enum"
  },
  "preferences": {
    "user_type": "traditional|modern|balanced",
    "preferred_systems": ["vedic", "numerology", "palmistry", "face"],
    "ui_preferences": "object"
  },
  "usage_patterns": {
    "frequency": "string",
    "preferred_features": "array",
    "feedback_history": "array"
  }
}`
            },
            {
                name: 'Calculation Cache',
                schema: `{
  "cache_id": "uuid",
  "user_id": "uuid",
  "system_type": "vedic|numerology|palmistry|face",
  "input_data": "object",
  "results": {
    "raw_calculations": "object",
    "interpretations": "object",
    "confidence_score": "number",
    "expert_validated": "boolean"
  },
  "created_at": "timestamp",
  "expires_at": "timestamp"
}`
            },
            {
                name: 'Expert Network',
                schema: `{
  "expert_id": "uuid",
  "profile": {
    "name": "string",
    "specializations": ["vedic", "numerology", "palmistry", "face"],
    "certifications": "array",
    "experience_years": "number",
    "cultural_authority": "string"
  },
  "validation_history": {
    "total_validations": "number",
    "accuracy_rating": "number",
    "specialization_focus": "object"
  },
  "availability": "object"
}`
            }
        ];
        
        schemas.forEach(schema => {
            const section = document.createElement('div');
            section.className = 'schema-section';
            
            section.innerHTML = `
                <h4>${schema.name}</h4>
                <div class="code-block">${schema.schema}</div>
            `;
            
            container.appendChild(section);
        });
    }

    // Populate algorithm details
    function populateAlgorithmDetails() {
        const container = document.getElementById('algorithmDetails');
        if (!container) return;
        
        const algorithms = [
            {
                name: 'Adaptive Weighting Algorithm',
                description: 'Core algorithm that adjusts system weights based on user profile and use case',
                pseudocode: `function calculateWeights(userProfile, useCase) {
  baseWeights = getBaseWeights(useCase);
  userWeights = getUserTypeWeights(userProfile.type);
  
  // Apply personalization factor
  personalizedWeights = {};
  for (system in baseWeights) {
    personalizedWeights[system] = 
      (baseWeights[system] * 0.7) + 
      (userWeights[system] * 0.3);
  }
  
  // Normalize to 100%
  return normalizeWeights(personalizedWeights);
}`
            },
            {
                name: 'Confidence Scoring',
                description: 'Algorithm to calculate confidence levels for synthesis results',
                pseudocode: `function calculateConfidence(systemResults, weights) {
  totalConfidence = 0;
  weightSum = 0;
  
  for (system, result in systemResults) {
    systemConfidence = result.accuracy * result.dataQuality;
    totalConfidence += systemConfidence * weights[system];
    weightSum += weights[system];
  }
  
  // Expert validation bonus
  if (expertValidated) {
    totalConfidence *= 1.1;
  }
  
  return Math.min(totalConfidence / weightSum, 1.0);
}`
            },
            {
                name: 'Cultural Sensitivity Filter',
                description: 'Ensures culturally appropriate interpretations and terminology',
                pseudocode: `function applyCulturalFilter(interpretation, userProfile) {
  culturalContext = userProfile.cultural_background;
  sensitivityLevel = userProfile.cultural_sensitivity;
  
  filteredInterpretation = {};
  
  for (aspect in interpretation) {
    // Apply cultural terminology
    filteredInterpretation[aspect] = 
      translateToCulturalContext(
        interpretation[aspect], 
        culturalContext, 
        sensitivityLevel
      );
  }
  
  return addCulturalDisclaimer(filteredInterpretation);
}`
            }
        ];
        
        algorithms.forEach(algorithm => {
            const section = document.createElement('div');
            section.className = 'algorithm-section';
            
            section.innerHTML = `
                <h4>${algorithm.name}</h4>
                <p>${algorithm.description}</p>
                <div class="code-block">${algorithm.pseudocode}</div>
            `;
            
            container.appendChild(section);
        });
    }

    // Populate quality standards
    function populateQualityStandards() {
        const container = document.getElementById('standardsGrid');
        if (!container) return;
        
        const standards = [
            {
                system: 'Vedic Astrology',
                requirements: frameworkData.expert_validation.quality_standards.vedic_astrology
            },
            {
                system: 'Numerology',
                requirements: frameworkData.expert_validation.quality_standards.numerology
            },
            {
                system: 'Palmistry',
                requirements: frameworkData.expert_validation.quality_standards.palmistry
            },
            {
                system: 'Face Reading',
                requirements: frameworkData.expert_validation.quality_standards.face_reading
            }
        ];
        
        standards.forEach(standard => {
            const card = document.createElement('div');
            card.className = 'standard-card';
            
            card.innerHTML = `
                <div class="standard-system">${standard.system}</div>
                <div class="standard-requirements">${standard.requirements}</div>
            `;
            
            container.appendChild(card);
        });
    }

    // Populate validation process
    function populateValidationProcess() {
        const container = document.getElementById('validationProcess');
        if (!container) return;
        
        const processes = [
            {
                title: 'Content Review',
                description: frameworkData.expert_validation.validation_process.content_review
            },
            {
                title: 'Cultural Authenticity',
                description: frameworkData.expert_validation.validation_process.cultural_authenticity
            },
            {
                title: 'Accuracy Testing',
                description: frameworkData.expert_validation.validation_process.accuracy_testing
            },
            {
                title: 'Continuous Improvement',
                description: frameworkData.expert_validation.validation_process.continuous_improvement
            }
        ];
        
        const stepsContainer = document.createElement('div');
        stepsContainer.className = 'process-steps';
        
        processes.forEach(process => {
            const step = document.createElement('div');
            step.className = 'process-step';
            
            step.innerHTML = `
                <div class="step-title">${process.title}</div>
                <div class="step-description">${process.description}</div>
            `;
            
            stepsContainer.appendChild(step);
        });
        
        container.appendChild(stepsContainer);
    }

    // Expert feedback submission - FIXED
    window.submitFeedback = function() {
        const system = document.getElementById('feedbackSystem').value;
        const certification = document.getElementById('certification').value;
        const feedback = document.getElementById('feedback').value;
        
        if (!system || !certification || !feedback) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // In a real application, this would submit to a backend
        console.log('Expert Feedback Submitted:', {
            system,
            certification,
            feedback,
            timestamp: new Date().toISOString()
        });
        
        alert('Thank you for your expert feedback! Your input has been recorded and will be reviewed by our development team.');
        
        // Clear form
        document.getElementById('feedbackSystem').value = '';
        document.getElementById('certification').value = '';
        document.getElementById('feedback').value = '';
    };

    // Initialize all components
    function init() {
        // Core functionality
        initNavigation();
        initModalHandlers();
        initTechnicalTabs();
        
        // Content population
        populateSystemsGrid();
        populateIntegrationMatrix();
        populatePersonalizationProfiles();
        populateTechnicalRoadmap();
        populateAPISpecs();
        populateDatabaseSchema();
        populateAlgorithmDetails();
        populateQualityStandards();
        populateValidationProcess();
        
        // Charts
        setTimeout(() => {
            createWeightingChart();
        }, 500);
        
        console.log('CosmIQ Cross-System Synthesis Framework initialized successfully');
    }

    // Start the application
    init();
});