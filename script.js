// SCRIPT.JS — website data, rendering, navigation, search and interactions.
// Sections are objects: id is the internal page key, name is the visible label, icon is a symbol, desc and source are text metadata.
const sections = [
    {
        id: 'home',
        name: 'Overview',
        icon: '⌂'
    },
    {
        id: 'training',
        name: 'Workout split',
        icon: '▦',
        desc: 'Five-day PPL / Upper–Lower program, sets and rep ranges.',
        source: 'gym routine.pdf'
    },
    {
        id: 'exercises',
        name: 'Exercise library',
        icon: '◎',
        desc: 'Movements grouped by muscle and target area, plus lifting technique notes.',
        source: 'gym routine.pdf'
    },
    {
        id: 'carbs',
        name: 'Carbs & recovery',
        icon: '◈',
        desc: 'Glycogen, workout fuel, recovery, protein and nutrient timing.',
        source: 'Carbs.pdf'
    },
    {
        id: 'bulk',
        name: 'Muscle gain',
        icon: '↗',
        desc: 'Bulking principles, recovery, food ideas and progressive overload.',
        source: 'How to bulk .pdf'
    },
    {
        id: 'cut',
        name: 'Fat loss',
        icon: '◉',
        desc: 'Sustainable body-composition principles, training and balanced food choices.',
        source: 'How to cut.pdf'
    },
    {
        id: 'supplements',
        name: 'Amino acids',
        icon: '✳',
        desc: 'The nine essential amino acids, BCAAs and other supplement notes.',
        source: 'BCAA_EAA notes.pdf'
    }
];

// WORKOUT DATA: routine is referenced throughout the website. Each item is [exercise name, sets/reps, array of alternatives].
const routine = [
    {
        // Push workout: name and focus appear in the UI; items holds the exercise rows.
        name: 'Push',
        focus: 'Chest · Shoulders · Triceps',
        // Each row stores a short label, prescribed sets/reps, and a list for the dropdown.
        items: [
            ['Flat chest press', '4 × 6–8', [
                'Barbell bench press',
                'Dumbbell bench press',
                'Machine chest press'
            ]],
            ['Upper chest exercise', '3 × 8–10', [
                'Incline barbell press',
                'Incline dumbbell press',
                'Incline machine press',
                'Low-to-high cable fly'
            ]],
            ['Chest fly', '3 × 12', [
                'Dumbbell fly',
                'Cable fly',
                'Pec deck'
            ]],
            ['Shoulder press', '4 × 6–8', [
                'Seated dumbbell press',
                'Barbell shoulder press',
                'Machine shoulder press',
                'Smith machine shoulder press'
            ]],
            ['Lateral raise', '3 × 10-12', [
                'Dumbbell lateral raise',
                'Cable lateral raise',
                'Machine lateral raise'
            ]],
            ['Triceps pushdown', '3 × 10-12', [
                'Rope pushdown',
                'Straight-bar pushdown',
                'V-bar pushdown',
                'Single-arm cable pushdown'
            ]],
            ['Overhead triceps extension', '3 × 10-12', [
                'Dumbbell extension',
                'Cable extension',
                'Single-arm cable extension'
            ]]
        ]
    },
    {
        // Pull workout: name and focus appear in the UI; items holds the exercise rows.
        name: 'Pull',
        focus: 'Back · Biceps · Rear delts',
        // Each row stores a short label, prescribed sets/reps, and a list for the dropdown.
        items: [
            ['Pull-ups', '3 × AMRAP', [
                'Standard pull-ups',
                'Neutral-grip pull-ups',
                'Assisted pull-ups'
            ]],
            ['Compound row', '3 × 8–10', [
                'Landmine row',
                'T-bar row',
                'Barbell row',
                'Chest-supported row'
            ]],
            ['Close-grip row', '3 × 10', [
                'Seated cable row',
                'Close-grip machine row',
                'Single-arm cable row'
            ]],
            ['Lat pulldown', '3 × 10–12', [
                'Wide-grip pulldown',
                'Close-grip pulldown',
                'Neutral-grip pulldown',
                'Single-arm pulldown'
            ]],
            ['Rear delt exercise', '3 × 10-12', [
                'Cable face pull',
                'Reverse pec deck',
                'Dumbbell reverse fly',
                'Cable reverse fly'
            ]],
            ['Hammer curl', '3 × 10–12', [
                'Dumbbell hammer curl',
                'Rope cable hammer curl',
                'Cross-body hammer curl'
            ]],
            ['Lengthened biceps curl', '3 × 10-15', [
                'Incline dumbbell curl',
                'Bayesian cable curl'
            ]],
            ['Preacher curl', '3 × 10-15', [
                'EZ-bar preacher curl',
                'Dumbbell preacher curl',
                'Machine preacher curl',
                'Cable preacher curl'
            ]]
        ]
    },
    {
        // Legs workout: name and focus appear in the UI; items holds the exercise rows.
        name: 'Legs',
        focus: 'Quads · Hamstrings · Glutes · Calves · Abs',
        // Each row stores a short label, prescribed sets/reps, and a list for the dropdown.
        items: [
            ['Squat', '4 × 8', [
                'Barbell back squat',
                'Front squat',
                'Hack squat',
                'Smith machine squat',
                'Pendulum squat'
            ]],
            ['Leg press', '4 × 12', [
                '45-degree leg press',
                'Horizontal leg press',
                'Single-leg press'
            ]],
            ['Hamstring curl', '4 × 10', [
                'Seated leg curl',
                'Lying leg curl',
                'Standing leg curl'
            ]],
            ['Leg extension', '3 × 12', [
                'Bilateral leg extension',
                'Single-leg extension'
            ]],
            ['Standing calf raise', '3 × 12-15', [
                'Standing machine calf raise',
                'Smith machine calf raise',
                'Leg press calf raise',
                'Dumbbell calf raise'
            ]],
            ['Seated calf raise', '3 × 10–15', [
                'Seated machine calf raise',
                'Seated dumbbell calf raise'
            ]],
            ['Abdominal raise', '3 x AMRAP', [
                'Hanging leg raise',
                'Hanging knee raise',
                'Captain’s chair leg raise',
                'Lying leg raise'
            ]]
        ]
    },
    {
        // Upper workout: name and focus appear in the UI; items holds the exercise rows.
        name: 'Upper',
        focus: 'Power & compound focus',
        // Each row stores a short label, prescribed sets/reps, and a list for the dropdown.
        items: [
            ['Flat chest press', '4 × 5', [
                'Barbell bench press',
                'Dumbbell bench press',
                'Smith machine bench press',
                'Machine chest press'
            ]],
            ['Compound row', '4 × 6–8', [
                'Landmine row',
                'T-bar row',
                'Barbell row',
                'Chest-supported row'
            ]],
            ['Shoulder press', '3 × 8', [
                'Seated dumbbell press',
                'Barbell shoulder press',
                'Machine shoulder press',
                'Smith machine shoulder press'
            ]],
            ['Incline chest press', '3 × 10', [
                'Incline dumbbell press',
                'Incline barbell press',
                'Incline machine press',
                'Incline Smith machine press'
            ]],
            ['Lat pulldown', '3 × 10', [
                'Wide-grip pulldown',
                'Close-grip pulldown',
                'Neutral-grip pulldown',
                'Single-arm pulldown'
            ]],
            ['Biceps & triceps superset', '3 × 12 each', [
                'Rope pushdown + dumbbell curl',
                'Straight-bar pushdown + EZ-bar curl',
                'V-bar pushdown + cable curl',
                'Rope pushdown + hammer curl'
            ]]
        ]
    },
    {
        // Lower workout: name and focus appear in the UI; items holds the exercise rows.
        name: 'Lower',
        focus: 'Strength & volume mix',
        // Each row stores a short label, prescribed sets/reps, and a list for the dropdown.
        items: [
            ['Squat', '4 × 8', [
                'Barbell back squat',
                'Front squat',
                'Hack squat',
                'Smith machine squat',
                'Pendulum squat'
            ]],
            ['Leg press', '4 × 12', [
                '45-degree leg press',
                'Horizontal leg press',
                'Single-leg press'
            ]],
            ['Hamstring curl', '4 × 10', [
                'Seated leg curl',
                'Lying leg curl',
                'Standing leg curl'
            ]],
            ['Leg extension', '3 × 12', [
                'Bilateral leg extension',
                'Single-leg extension'
            ]],
            ['Standing calf raise', '3 × 15', [
                'Standing machine calf raise',
                'Smith machine calf raise',
                'Leg press calf raise',
                'Dumbbell calf raise'
            ]],
            ['Seated calf raise', '3 × 10–15', [
                'Seated machine calf raise',
                'Seated dumbbell calf raise'
            ]],
            ['Abdominal raise', '3 × AMRAP', [
                'Hanging leg raise',
                'Hanging knee raise',
                'Captain’s chair leg raise',
                'Lying leg raise'
            ]]
        ]
    }
];
// Exercise library: an object keyed by muscle group; each entry is [subgroup name, exercise description].
const muscles = {
    Chest: [
        ['Upper pecs', 'Incline barbell or dumbbell press; low-to-high cable fly'],
        ['Mid/chest overall', 'Flat bench (barbell, dumbbell, Smith or machine), push-ups, dumbbell flyes, pec deck, cable flyes'],
        ['Lower pecs', 'Dips, decline bench, high-to-low cable fly'],
        ['Pectoralis minor', 'Dips and incline presses involve shoulder-girdle stabilization; not isolation movements']
    ],

    Back: [
        ['Latissimus dorsi', 'Pull-ups, lat pulldowns, straight-arm pulldowns, close-grip seated rows, single-arm dumbbell rows'],
        ['Trapezius', 'Dumbbell/barbell shrugs, face pulls, seated, T-bar, landmine and machine rows'],
        ['Rhomboids', 'Face pulls and T-bar, landmine or machine rows'],
        ['Erector spinae', 'Deadlifts, Romanian deadlifts, good mornings, back extensions, bent-over rows']
    ],

    Legs: [
        ['Quadriceps', 'Squats, hack squats, Bulgarian split squats, leg extensions, leg press'],
        ['Hamstrings', 'Romanian deadlifts, seated and lying leg curls'],
        ['Glutes', 'Squats, RDLs, Bulgarian split squats, hip thrusts, leg press'],
        ['Calves', 'Standing raises emphasize gastrocnemius; seated raises emphasize soleus'],
        ['Adductors', 'Adductor machine, wide-stance leg press'],
        ['Abductors', 'Abductor machine']
    ],

    Shoulders: [
        ['Anterior deltoid', 'Seated dumbbell or machine shoulder press'],
        ['Lateral deltoid', 'Dumbbell, machine or cable lateral raise'],
        ['Posterior deltoid', 'Face pulls, reverse pec deck, rear-delt flyes, seated rows'],
        ['Serratus anterior', 'Overhead presses involve scapular upward rotation and stabilization']
    ],

    Triceps: [
        ['Long head', 'Overhead dumbbell, cable or EZ-bar triceps extension'],
        ['Lateral head', 'Rope, straight-bar or V-bar pushdowns; close-grip bench'],
        ['Medial head', 'Rope pushdowns, dips, close-grip bench (all heads contribute)']
    ],

    Biceps: [
        ['Long head', 'Barbell curls, Dumbbell curls, incline curls, behind-body cable curls'],
        ['Short head', 'Dumbbell and cable curls, machine or dumbbell preacher curls, spider curls'],
        ['Brachialis', 'Dumbbell, rope or cross-body hammer curls']
    ]
};

// Training technique notes: each pair is [heading, paragraph] used by the panels() helper.
const technique = [
    ['Progressive overload', 'Increase reps, load or quality of movement gradually as form and recovery allow.'],
    ['Exercise selection', 'Your notes suggest switching dumbbell, cable or machine variations after 6–8 weeks or a plateau; keep effective movements when progressing.'],
    ['Tempo & form', 'Control the lowering portion; use a comfortable, controlled range of motion. Keep wrists aligned on presses.'],
    ['Rest periods', 'Rest around 60–90 seconds for isolation exercises and about 2 minutes for compounds; rest longer when needed.'],
    ['Training effort', 'Training hard is useful, but failure on every set is not required. Leave reps in reserve when form or fatigue warrants it.'],
    ['Triceps', 'Fully extend within a comfortable range on rope pushdowns. Lean slightly forward and use a manageable load.'],
    ['Curls', 'Recorded range: 8–15 reps. Stand upright and close to the cable for cable curls.'],
    ['Legs', 'Hack squat: prioritize depth and form with a manageable weight. Leg extension note: 6–8 bilateral reps, then 2–3 sets of 12–15 single-leg reps as an optional technique.'],
    ['Rows & presses', 'Adjust torso angle for the intended row path; brace the torso and plant feet on chest and shoulder presses.']
];

// Amino-acid table rows: [name, category, role description].
const amino = [
    ['Leucine', 'BCAA', 'Signals muscle protein synthesis; essential for building proteins.'],
    ['Isoleucine', 'BCAA', 'Participates in protein synthesis and energy metabolism.'],
    ['Valine', 'BCAA', 'Supports protein synthesis and metabolism.'],
    ['Lysine', 'EAA', 'Used in protein and collagen synthesis; contributes to carnitine production.'],
    ['Phenylalanine', 'EAA', 'Precursor to tyrosine and neurotransmitter-related compounds.'],
    ['Histidine', 'EAA', 'Used in proteins and as a precursor to histamine.'],
    ['Threonine', 'EAA', 'Supports protein structure and normal metabolic function.'],
    ['Tryptophan', 'EAA', 'Precursor to serotonin and melatonin.'],
    ['Methionine', 'EAA', 'Involved in protein synthesis, methylation and antioxidant-related pathways.']
];

// Nutrition information grouped by page id. Each array contains [card heading, card description] pairs.
const cards = {

    // Cards for the carbohydrate and recovery section.
    carbs: [
        ['Training fuel', 'Carbohydrates are broken down into glucose. Some is stored as glycogen in muscles, where it supports resistance-training performance across sets.'],
        ['Recovery between workouts', 'Training uses muscle glycogen. Carbohydrates help replenish energy stores before the next workout; protein supplies amino acids for tissue repair.'],
        ['Insulin & muscle', 'Carbs stimulate insulin, helping glucose enter cells and supporting nutrient use. A large insulin spike is not required for muscle growth.'],
        ['Protein sparing', 'Adequate energy helps the body use amino acids for their structural roles. Lower-carbohydrate intake does not automatically cause muscle loss.'],
        ['Timing', 'Carbohydrates around training can help fuel exercise and replenish glycogen. Total daily intake, protein and recovery matter more than a strict immediate post-workout window.'],
        ['Carb amount', 'Your needs vary with training volume, energy needs, preferences and health. There is no single fixed target for everyone.']
    ],

    // Cards for the muscle-gain section.
    bulk: [
        ['Maintenance & muscle gain', 'Maintenance estimates are approximate and change with activity, body size and other factors.'],
        ['Training progression', 'Keep progressive overload central. Add exercise volume, sets or occasional drop sets only if they fit recovery and form.'],
        ['Recovery & cardio', 'Keep cardio in your routine for health; match intensity to recovery. Fasted cardio and supplemental amino acids are not necessary to build or preserve muscle.'],
        ['Food ideas', 'Whole eggs, beef, salmon, chicken thighs, Greek yogurt, peanut butter, rice, granola, potatoes, avocado and protein shakes. Include varied fruit, vegetables, grains and fats.'],
        ['Transitioning after a diet', 'Reverse dieting describes gradually increasing food intake after restriction. A gradual increase is not a mandatory or proven metabolism-reset strategy.'],
        ['Metabolism', 'Resting energy expenditure varies with body size, lean mass, age and other factors. Difficulty gaining weight or feeling tired is not by itself proof of a fast or slow metabolism.'],
        ['Supplements', 'Creatine, protein powder and EAAs are optional and cannot replace enough food, sleep or consistent training.']
    ],

    // Cards for the fat-loss section.
    cut: [
        ['When to start cutting',
            'When reducing body fat aligns with your health and fitness goals, while maintaining adequate nutrition, strength and recovery.'],
        ['When to stop cutting',
            'When you reach a sustainable goal or notice declining strength, persistent fatigue, or poor recovery. Prioritize maintaining muscle mass and overall health.'],
        ['Body composition', 'Prioritize health, strength, adequate nutrition and sustainable habits rather than appearance-based thresholds.'],
        ['Maintain the training foundation', 'Preserve your resistance-training routine when possible and adapt load or volume to recovery. Progressive overload remains a reference principle, not an obligation to increase load every session.'],
        ['Cardio', 'Incline treadmill walking is one cardio option. Choose timing around your energy, enjoyment and schedule rather than treating fasted or early-morning exercise as required.'],
        ['Protein and balanced meals', 'Food ideas include fish, eggs, chicken, lean beef, turkey, yogurt, shrimp and tuna. Pair with rice, potatoes, fruit, vegetables and dietary fats.'],
        ['Flavor options', 'Honey mustard, sriracha and coconut aminos are condiment ideas. Use whichever fits your tastes.'],
        ['Supplements', 'Creatine, protein powder, EAAs and multivitamins are optional, and amino acids are not required to prevent muscle loss during cardio.'],
        ['Health & recovery', 'If eating or training leaves you persistently fatigued, dizzy, preoccupied with weight or unable to recover, reassess your routine and speak with a qualified health professional.']
    ]

};


// Navigation and page elements

// Store references to existing DOM elements rather than looking them up repeatedly.
const nav = document.getElementById('nav');
const content = document.getElementById('content');
const search = document.getElementById('search');
const crumb = document.getElementById('crumb');

// State variables remember the selected page, zero-based workout day and muscle filter. let allows them to change.
let page = 'home';
let day = 0;
let muscle = 'All';


// Escape HTML characters

// Convert a value to a string and replace special HTML characters so content is shown as text, not interpreted as markup.
const esc = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]));


// Generate page headers

// A template literal (backticks) builds HTML; ${...} inserts an expression. The header helper returns a reusable topic banner.
const header = (title, desc, src) => `
    <div class="pagehead" data-topic="${esc(page)}">
        <div class="headcopy">
            <h1>${esc(title)}</h1>
            <p class="sub">${esc(desc)}</p>
        </div>
        ${page !== 'home' 
            ? '<div class="headphoto" aria-hidden="true"></div>' 
            : ''}
    </div>
`;


// Generate information panels

// map() converts each [heading, body] pair to HTML; join('') merges those strings without commas.
// Generate information cards with optional clickable links
const panels = arr => `
    <div class="two">
        ${arr.map(([h, b, link]) => `
            <article class="panel">
                <h3>${esc(h)}</h3>
                <p>${esc(b)}</p>

                ${link ? `
                    <a class="resource-link"
                       href="${esc(link)}"
                       target="_blank"
                       rel="noopener noreferrer">
                        Open Calculator ↗
                    </a>
                ` : ''}
            </article>
        `).join('')}
    </div>
`;


// Generate filter buttons

// Return a filter button with a data-* attribute for click routing and aria-pressed for the selected state.
const chip = (label, action, val, active) => `
    <button class="chip ${active ? 'active' : ''}"
        data-${action}="${esc(val)}"
        aria-pressed="${active}">
        ${esc(label)}
    </button>
`;


// Render website content
// Generate the calorie and macronutrient calculator
function nutritionCalculator() {
    return `
        <div class="panel nutrition-calculator">

            <h2>Calorie & Macronutrient Calculator</h2>

            <p>
                Estimate your daily energy expenditure
                and explore an example macro distribution.
            </p>

            <form id="nutrition-form"
                  oninput="updateNutritionInputs(this)"
                  onsubmit="calculateNutrition(event)">

                <label>Sex</label>

                <select name="sex">
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select>

                <label>
                    Age
                    <output id="age-value">30 years</output>
                </label>

                <input type="range" name="age"
                       min="19" max="78" value="30">

                <label>
                    Height
                    <output id="height-value">5 ft 8 in</output>
                </label>

                <input type="range" name="height"
                       min="56" max="84" value="68">

                <label>
                    Weight
                    <output id="weight-value">175 lbs</output>
                </label>

                <input type="range" name="weight"
                       min="100" max="350" value="175">

                <label>Activity Level</label>

                <select name="activity">
                    <option value="1.2">
                        Sedentary
                    </option>

                    <option value="1.375">
                        Lightly Active
                    </option>

                    <option value="1.55" selected>
                        Moderately Active
                    </option>

                    <option value="1.725">
                        Very Active
                    </option>

                    <option value="1.9">
                        Extremely Active
                    </option>
                </select>

                <button type="submit" class="calculate-btn">
                    Calculate Calories & Macros
                </button>

                <div id="nutrition-results"
                     class="nutrition-results"
                     aria-live="polite" hidden>

                    <div class="calorie-result">
                        <span>Estimated Maintenance Calories</span>

                        <h2 id="calorie-result">0</h2>

                        <span>kcal / day</span>
                    </div>

                    <div class="macro-bar">
                        <div class="protein-bar"></div>
                        <div class="carbs-bar"></div>
                        <div class="fats-bar"></div>
                    </div>

                    <div class="macro-grid">

                        <div class="macro-card protein">
                            <h3>Protein</h3>
                            <strong id="protein-result">0g</strong>
                            <span>25%</span>
                        </div>

                        <div class="macro-card carbs">
                            <h3>Carbohydrates</h3>
                            <strong id="carbs-result">0g</strong>
                            <span>50%</span>
                        </div>

                        <div class="macro-card fats">
                            <h3>Fats</h3>
                            <strong id="fats-result">0g</strong>
                            <span>25%</span>
                        </div>

                    </div>

                    <p>
                        Illustrative macro distribution based on
                        estimated maintenance energy needs.
                    </p>

                </div>

            </form>

            <p class="muted">
                For adults. Results are approximate estimates,
                not personalized dietary prescriptions.
            </p>

        </div>
    `;
}


// Update the displayed numbers when sliders move
function updateNutritionInputs(form) {

    const age = Number(form.elements.age.value);
    const height = Number(form.elements.height.value);
    const weight = Number(form.elements.weight.value);

    // Convert total inches into feet and inches
    const feet = Math.floor(height / 12);
    const inches = height % 12;

    document.getElementById('age-value').textContent =
        age + ' years';

    document.getElementById('height-value').textContent =
        feet + ' ft ' + inches + ' in';

    document.getElementById('weight-value').textContent =
        weight + ' lbs';

    // Hide the previous calculation when inputs change
    document.getElementById('nutrition-results').hidden = true;
}


// Calculate estimated maintenance calories and example macros
function calculateNutrition(event) {

    // Prevent the form from refreshing the website
    event.preventDefault();

    const form = event.target;

    // Retrieve the user's input values
    const age = Number(form.elements.age.value);
    const sex = form.elements.sex.value;
    const activity = Number(form.elements.activity.value);

    // Convert pounds to kilograms
    const weight =
        Number(form.elements.weight.value) * 0.45359237;

    // Convert inches to centimeters
    const height =
        Number(form.elements.height.value) * 2.54;

    // Estimate resting energy expenditure
    // using the Mifflin-St Jeor equation
    const bmr =
        (10 * weight) +
        (6.25 * height) -
        (5 * age) +
        (sex === 'male' ? 5 : -161);

    // Estimate total daily energy expenditure
    // Round to the nearest 100 calories
    const calories =
        Math.round((bmr * activity) / 100) * 100;

    // Example macronutrient distribution
    const protein = Math.round((calories * 0.25) / 4);
    const carbs = Math.round((calories * 0.50) / 4);
    const fats = Math.round((calories * 0.25) / 9);

    // Display the calculated results
    document.getElementById('calorie-result').textContent =
        calories.toLocaleString();

    document.getElementById('protein-result').textContent =
        protein + 'g';

    document.getElementById('carbs-result').textContent =
        carbs + 'g';

    document.getElementById('fats-result').textContent =
        fats + 'g';

    // Reveal the results section
    document.getElementById('nutrition-results').hidden = false;
}
// render() rebuilds the navigation and the current content from state. It does not fetch a different HTML file.
function render() {

    // Apply the topic attribute used by the CSS theme selectors.
    content.dataset.topic = page;

    // Convert the section objects into navigation buttons and mark the selected page as active.
    nav.innerHTML = sections.map(s => `
        <button data-page="${s.id}"
            class="${page === s.id ? 'active' : ''}"
            ${page === s.id ? 'aria-current="page"' : ''}>
            <span class="navicon" aria-hidden="true">${s.icon}</span>
            ${s.name}
        </button>
    `).join('');

    // find() returns the section whose id matches page; display its name in the breadcrumb.
    crumb.textContent = 'My notebook / ' 
        + sections.find(s => s.id === page).name;


    // Homepage

    // Only the matching page branch runs. Assigning innerHTML replaces the visible content.
    if (page === 'home') {

        content.innerHTML = `
            <!-- Homepage hero: main title, description, call-to-action and background photo. -->
            <section class="hero">
                <div>
                    <div class="eyebrow">Training & nutrition</div>

                    <h1>Guide for Muscle Growth/Fat Loss</h1>

                    <p>
                        A single place for my workouts, exercise library,
                        recovery, nutrition and amino acid notes.
                    </p>

                    <!-- data-page tells the shared click handler where this button should navigate. -->
                    <button class="primary" data-page="training">
                        Open workout split
                    </button>
                </div>

                <!-- The actual photo is supplied by CSS; this label describes it for screen readers. -->
                <div class="hero-visual"
                    role="img"
                    aria-label="Dumbbells and gym equipment">
                </div>
            </section>

            <!-- Heading for the topic-card area. -->
            <div class="section-head">
                <div>
                    <h2>My notes</h2>
                    <p class="sub">Choose a topic to explore your reference material.</p>
                </div>
            </div>

            <!-- slice(1, 7) skips Overview and selects six topics; map builds one button per topic. -->
            <div class="grid">
                ${sections.slice(1, 7).map(s => `
                    <button class="tile"
                        data-topic="${s.id}"
                        data-page="${s.id}">

                        <!-- The image and icon layers are decorative, so they are hidden from assistive technology. -->
                        <span class="tile-photo" aria-hidden="true"></span>
                        <span class="tileicon" aria-hidden="true">${s.icon}</span>

                        <div class="tilebody">
                            <h3>${s.name}</h3>
                            <p>${s.desc}</p>

                            <!-- Conditional expressions choose the appropriate count or default label. -->
                            <span class="meta">
                                ${s.id === 'training' ? '5 workout days' :
                                  s.id === 'exercises' ? '6 muscle groups' :
                                  s.id === 'supplements' ? '9 essential amino acids' :
                                  'View notes'}
                            </span>
                        </div>
                    </button>
                `).join('')}
            </div>

            <div class="section-head">
                <h2>Workout split</h2>
            </div>

            <!-- Summary table: one row per workout day; i is the zero-based array index. -->
            <div class="panel tablewrap">
                <table>
                    <thead>
                        <tr>
                            <th>Session</th>
                            <th>Focus</th>
                            <th>Exercises</th>
                        </tr>
                    </thead>

                    <tbody>
                         <!-- The map below fills each row with the day name, muscle focus and exercise count. -->
                        ${routine.map((r, i) => `
                            <tr>
                                <td>
                                    <button class="chip" data-day="${i}">
                                        ${r.name}
                                    </button>
                                </td>
                                <td>${r.focus}</td>
                                <td>${r.items.length}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }


    // Workout split

    // The training page reads the selected day from the routine array.
    if (page === 'training') {

        // day is an index: 0 = Push, 1 = Pull, 2 = Legs, 3 = Upper, 4 = Lower.
        let r = routine[day];

        // Calculate the total number of sets for the selected workout
const totalSets = r.items.reduce((total, [name, sets]) => {

    // Extract the number of sets from the sets and reps string
    const count = parseInt(sets, 10);

    // Skip exercises without a specified set count
    if (isNaN(count)) return total;

    // Count both exercises in a superset
    if (name.toLowerCase().includes('superset')
        && sets.includes('each')) {
        return total + (count * 2);
    }

    return total + count;

}, 0);

// Check whether any exercises have unspecified sets
const unspecifiedSets = r.items.some(
    ([name, sets]) => isNaN(parseInt(sets, 10))
);

        // Combine the shared page header with the workout controls and table.
        content.innerHTML = header(
            'Workout split',
            'Five sessions from a PPL / Upper–Lower routine.',
            'gym routine.pdf'
        ) + `

            <!-- Generate workout-day chips from the routine array; i === day highlights the selected day. -->
            <div class="chips">
                ${routine.map((d, i) =>
                    chip(d.name, 'day', i, i === day)
                ).join('')}
            </div>

            <div class="panel">

                <!-- Display the selected workout name and target muscles. -->
                <h2>${r.name}</h2>
                <p class="muted">${r.focus}</p>

                <!-- Workout statistics -->
<div class="workout-stats">

    <div class="workout-stat">
        <span>TOTAL SETS</span>
        <strong>
            ${totalSets}${unspecifiedSets ? '+' : ''} sets
        </strong>
    </div>

    <div class="workout-stat">
        <span>EXERCISES</span>
        <strong>${r.items.length} exercises</strong>
    </div>

</div>

                <!-- Two-column table: exercise details and sets/reps. -->
                <div class="tablewrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Exercise</th>
                                <th>Sets × reps</th>
                            </tr>
                        </thead>

                        <!-- Each array entry is unpacked into name, sets and variations; missing variations default to an empty array. -->
                        <tbody>
${r.items.map(([name, sets, variations = []]) => `
    <tr>
        <td>
            <!-- Native details/summary lets the browser handle expanding and collapsing without extra JavaScript. -->
            <details class="exercise-dropdown">
                <summary>
                    ${esc(name)}
                    <span class="variation-count">
                        ${variations.length} variations
                    </span>
                </summary>

                <!-- Map each alternative to a list item. esc() safely displays its name as text. -->
                <ul class="exercise-variations">
                    ${variations.map(v => `
                        <li>${esc(v)}</li>
                    `).join('')}
                </ul>
            </details>
        </td>
        <td>${esc(sets)}</td>
    </tr>
`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Explain the AMRAP abbreviation. -->
            <div class="callout">
                AMRAP = as many quality repetitions as possible.
            </div>

            <div class="section-head">
                <h2>Training principles & technique</h2>
            </div>

            <!-- Reuse panels() to display technique note cards. -->
            ${panels(technique)}
        `;
    }


    // Exercise library

    // The library page uses the muscle state variable to show all groups or just one group.
    if (page === 'exercises') {

        content.innerHTML = header(
            'Exercise library',
            'Browse exercises for each muscle group.',
            'gym routine.pdf'
        ) + `

            <!-- Object.keys() gets muscle group names; ... spreads them into the filter list. -->
            <div class="chips">
                ${['All', ...Object.keys(muscles)].map(x =>
                    chip(x, 'muscle', x, x === muscle)
                ).join('')}
            </div>

            <!-- Object.entries() returns [group, exercises] pairs; filter keeps selected groups, map generates their panels. -->
            <div class="two">
                ${Object.entries(muscles)
                    .filter(([k]) => muscle === 'All' || k === muscle)
                    .map(([k, arr]) => `
                        <article class="panel">
                            <h2>${k}</h2>

                             <!-- Nested map generates one subgroup and exercise description at a time. -->
                            ${arr.map(([n, v]) => `
                                <div class="group">
                                    <strong>${esc(n)}</strong>
                                    <p>${esc(v)}</p>
                                </div>
                            `).join('')}
                        </article>
                    `).join('')}
            </div>

            
        `;
    }


    // Carbohydrates

    // Render the carbohydrate page using a shared header, a diagram and information cards.
    if (page === 'carbs') {

        content.innerHTML = header(
            'Carbs & recovery',
            'How carbohydrates support resistance training and muscle recovery.',
            'Carbs.pdf'
        ) + `

            <div class="panel">

                <h2>From food to workout fuel</h2>

                <!-- Each child is a step in the four-column diagram, styled by .flow. -->
                <div class="flow">
                    <div>
                        Carbs
                        <small>Rice, oats, potatoes</small>
                    </div>

                    <div>
                        Glucose
                        <small>Broken down by digestion</small>
                    </div>

                    <div>
                        Glycogen
                        <small>Stored in muscles</small>
                    </div>

                    <div>
                        Training
                        <small>Available energy</small>
                    </div>
                </div>

                <!-- Related nutrition explanations are arranged in a two-column layout. -->
                <div class="two">
                    <div>
                        <span class="tag">Carbohydrates</span>
                        <p>Provide energy and help restore glycogen.</p>
                    </div>

                    <div>
                        <span class="tag">Protein</span>
                        <p>Provides amino acids for tissue repair and muscle building.</p>
                    </div>
                </div>
            </div>

            ${panels(cards.carbs)}
        `;
    }


    // Muscle gain and fat loss

    // The muscle-gain and fat-loss pages share the same layout and choose content by page id.
    if (page === 'bulk' || page === 'cut') {

        // b is a boolean. A ternary (condition ? yes : no) selects the appropriate text.
        const b = page === 'bulk';

        content.innerHTML = header(
            b ? 'Muscle gain ' : 'Fat loss ',
            b ? 'Principles for supporting strength, training and recovery.'
              : 'Body composition notes organized around sustainable health and training.',
            b ? 'How to bulk .pdf' : 'How to cut.pdf'
        )+ nutritionCalculator() + panels(cards[page]);
    }


    // Amino acids

    // Display the amino-acid comparison and the table of nine entries.
    if (page === 'supplements') {

        content.innerHTML = header(
            'Amino acids',
            'Essential amino acids, BCAAs and related supplement concepts.',
            'BCAA_EAA notes.pdf'
        ) + `

            <!-- Overview panel compares the two amino-acid categories. -->
            <div class="panel">
                <h2>EAAs vs. BCAAs</h2>

                <p>
                    Amino acids are building blocks of protein.
                    Essential amino acids must come from food.
                </p>

                <div class="two">
                    <div>
                        <span class="tag">9 EAAs</span>
                        <p>All nine are needed for normal protein synthesis.</p>
                    </div>

                    <div>
                        <span class="tag">3 BCAAs</span>
                        <p>Leucine, isoleucine and valine are a subset of the nine EAAs.</p>
                    </div>
                </div>
            </div>

            <!-- Generate the table from the amino array: a[0] = name, a[1] = group, a[2] = role. -->
            <div class="panel tablewrap">
                <h2>The nine essential amino acids</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Amino acid</th>
                            <th>Group</th>
                            <th>Role</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${amino.map(a => `
                            <tr>
                                <td>${a[0]}</td>
                                <td><span class="tag">${a[1]}</span></td>
                                <td>${a[2]}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <!-- Additional notes reuse the same card-generating helper. -->
            ${panels([
                ['L-carnitine', 'Involved in transport of fatty acids into mitochondria. This does not mean supplementation reliably causes fat loss.'],
                ['Supplement context', 'A varied diet with enough protein can provide the essential amino acids. BCAA and EAA supplements are not universally needed.']
            ])}
        `;
    }
}


// Navigate between pages

// go(id) changes the current page, clears search, rebuilds content, scrolls to the top and updates the URL hash.
function go(id) {
    // Update the selected page state and reset the search field and its clear button.
    page = id;
    search.value = '';

    document.getElementById('clear').hidden = true;

    // Refresh the visible UI using the new page state.
    render();

    // Return the viewport to the top of the selected page.
    window.scrollTo({
        top: 0,
        behavior: 'instant'
    });

    // Update the URL fragment (for example #training) without loading another file.
    location.hash = id;
}


// Search index

// Build a searchable array of objects. ... spreads the results of map() and flatMap() into one combined list.
const index = [

    // Index each workout, including its variations (nested arrays are converted to text by join).
    ...routine.map((r, i) => ({
        title: r.name + ' workout',
        desc: r.focus + ' · ' + r.items.map(a => a.join(' ')).join(' | '),
        page: 'training',
        day: i
    })),

    // flatMap() creates results for every muscle subgroup and flattens them into one list.
    ...Object.entries(muscles).flatMap(([m, a]) =>
        a.map(([t, d]) => ({
            title: m + ' / ' + t,
            desc: d,
            page: 'exercises',
            muscle: m
        }))
    ),

    // Index every technique note.
    ...technique.map(([title, desc]) => ({
        title,
        desc,
        page: 'training'
    })),

    // Index every nutrition card and remember its page key.
    ...Object.entries(cards).flatMap(([page, arr]) =>
        arr.map(([title, desc]) => ({
            title,
            desc,
            page
        }))
    ),

    // Index the individual amino acids and their group labels.
    ...amino.map(([title, g, desc]) => ({
        title,
        desc: g + ' · ' + desc,
        page: 'supplements'
    })),

    // Add a general search entry for common supplement terminology.
    {
        title: 'EAAs and BCAAs',
        desc: 'Essential amino acids and branched-chain amino acids; leucine, isoleucine, valine; L-carnitine',
        page: 'supplements'
    }
];


// Search functionality

// find() runs whenever the search input changes. It filters the prebuilt index and renders matching links.
function find() {

    // trim removes leading/trailing whitespace; toLowerCase makes matching case-insensitive.
    const q = search.value.trim().toLowerCase();

    // Hide the clear button when the query is empty.
    document.getElementById('clear').hidden = !q;

    // An empty search restores the normal page instead of showing a results screen.
    if (!q) {
        render();
        return;
    }

    // Split the query into words at one or more whitespace characters.
    const terms = q.split(/\s+/);

    // filter keeps entries containing every search term in the title, description or page id.
    const matches = index.filter(x =>
        terms.every(t =>
            (x.title + ' ' + x.desc + ' ' + x.page)
                .toLowerCase()
                .includes(t)
        )
    );

    // Update the breadcrumb and show the number of search results.
    crumb.textContent = 'My notebook / Search';

    content.innerHTML = header(
        'Search results',
        matches.length + ' matches for “' + search.value.trim() + '”',
        'Search all notes'
    ) + (

        // A ternary displays result buttons when there are matches; otherwise show a no-results message.
        matches.length

        ? matches.map(x => `
            <button class="result" data-result="${index.indexOf(x)}">

                <span class="tag">
                    ${sections.find(s => s.id === x.page).name}
                </span>

                <strong>${esc(x.title)}</strong>

                <div class="muted">
                    ${esc(x.desc.length > 260
                        ? x.desc.slice(0, 257) + '…'
                        : x.desc)}
                </div>
            </button>
        `).join('')

        : '<div class="panel">No results. Try a muscle, exercise, nutrient or technique.</div>'
    );
}


// Handle button clicks

// Event delegation: one listener handles clicks on buttons even when their HTML is generated later.
document.addEventListener('click', e => {

    // closest() finds the button clicked (or its parent button); ignore other elements.
    const b = e.target.closest('button');

    if (!b) return;

    // data-page routes navigation buttons to their destination.
    if (b.dataset.page) {
        go(b.dataset.page);
    }

    // data-day identifies the workout index; Number() converts the attribute string into a number.
    else if (b.dataset.day !== undefined) {
        day = Number(b.dataset.day);
        go('training');
    }

    // data-muscle updates the library filter.
    else if (b.dataset.muscle !== undefined) {
        muscle = b.dataset.muscle;
        go('exercises');
    }

    // data-result stores the index of a search entry; restore its day/muscle selection, then navigate.
    else if (b.dataset.result !== undefined) {

        const x = index[Number(b.dataset.result)];

        if (x.day !== undefined) {
            day = x.day;
        }

        if (x.muscle) {
            muscle = x.muscle;
        }

        go(x.page);
    }
});


// Listen for search input

// The input event fires as the user types, so results update live.
search.addEventListener('input', find);

// Clear the input, restore the page, and return keyboard focus to the search box.
document.getElementById('clear').addEventListener('click', () => {
    search.value = '';
    find();
    search.focus();
});


// Handle URL changes

// The hashchange event supports browser Back/Forward and direct links to a section.
window.addEventListener('hashchange', () => {

    // slice(1) removes the leading #. some() checks that the requested page exists.
    const h = location.hash.slice(1);

    if (sections.some(s => s.id === h) && h !== page) {
        page = h;
        search.value = '';
        render();
    }
});


// Load initial page

// Read the URL hash on initial load. Unknown hashes leave the default Overview page selected.
if (sections.some(s => s.id === location.hash.slice(1))) {
    page = location.hash.slice(1);
}

// Finally build the initial visible page after all variables and helper functions have been defined.
render();
// End of original JavaScript.
// =========================================
// LIGHT / DARK MODE FUNCTIONALITY
// =========================================

// Retrieve the theme toggle button from HTML
const themeToggle = document.getElementById('theme-toggle');

// Default to dark mode
let currentTheme = 'dark';

// Retrieve the previously saved theme
try {
    currentTheme = localStorage.getItem('fitness-theme') === 'light'
        ? 'light'
        : 'dark';
} catch (error) {
    // Use the default if localStorage is unavailable
}

// Apply the selected theme
function applyTheme() {

    // Update the body's theme attribute
    document.body.dataset.theme = currentTheme;

    // Update the button's icon and text
    themeToggle.textContent = currentTheme === 'dark'
        ? '☀ Light Mode'
        : '☾ Dark Mode';

    // Save the selected theme
    try {
        localStorage.setItem('fitness-theme', currentTheme);
    } catch (error) {
        // The toggle still works without localStorage
    }
}

// Switch themes whenever the button is clicked
themeToggle.addEventListener('click', () => {

    currentTheme = currentTheme === 'dark'
        ? 'light'
        : 'dark';

    applyTheme();
});

// Apply the saved theme when the website first loads
applyTheme();
