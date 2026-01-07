// Youth Stress Checker - Mental Health Assessment Tool
// For ages 8-22

let currentQuestion = 0;
let answers = [];
let userAge = 0;

// Assessment questions - age-appropriate and covering different stress domains
const questions = [
    {
        id: 1,
        text: "How often do you feel worried or anxious?",
        hint: "Think about the past 2 weeks",
        options: [
            { text: "Rarely or never", value: 0 },
            { text: "Sometimes", value: 1 },
            { text: "Often", value: 2 },
            { text: "Almost all the time", value: 3 }
        ]
    },
    {
        id: 2,
        text: "How well are you sleeping?",
        hint: "Do you have trouble falling asleep or staying asleep?",
        options: [
            { text: "Sleeping well", value: 0 },
            { text: "Some trouble sleeping", value: 1 },
            { text: "Often have trouble sleeping", value: 2 },
            { text: "Very difficult to sleep", value: 3 }
        ]
    },
    {
        id: 3,
        text: "How do you feel about school or work?",
        hint: "Think about homework, tests, or job responsibilities",
        options: [
            { text: "I can handle it well", value: 0 },
            { text: "Sometimes feel overwhelmed", value: 1 },
            { text: "Often feel overwhelmed", value: 2 },
            { text: "Feel very overwhelmed", value: 3 }
        ]
    },
    {
        id: 4,
        text: "How often do you feel sad or down?",
        hint: "More than just a bad day",
        options: [
            { text: "Rarely", value: 0 },
            { text: "Sometimes", value: 1 },
            { text: "Often", value: 2 },
            { text: "Most of the time", value: 3 }
        ]
    },
    {
        id: 5,
        text: "Do you enjoy activities you used to like?",
        hint: "Hobbies, sports, hanging out with friends, etc.",
        options: [
            { text: "Yes, I still enjoy them", value: 0 },
            { text: "Enjoy them a little less", value: 1 },
            { text: "Don't enjoy them much", value: 2 },
            { text: "Don't enjoy anything anymore", value: 3 }
        ]
    },
    {
        id: 6,
        text: "How often do you feel tired or have low energy?",
        hint: "Even after resting",
        options: [
            { text: "I feel energetic", value: 0 },
            { text: "Sometimes tired", value: 1 },
            { text: "Often tired", value: 2 },
            { text: "Always exhausted", value: 3 }
        ]
    },
    {
        id: 7,
        text: "How do you feel about your friendships and relationships?",
        hint: "With friends, family, or others",
        options: [
            { text: "Good and supportive", value: 0 },
            { text: "Okay, some issues", value: 1 },
            { text: "Stressed about relationships", value: 2 },
            { text: "Very stressed or lonely", value: 3 }
        ]
    },
    {
        id: 8,
        text: "How often do you feel irritable or angry?",
        hint: "Getting upset easily",
        options: [
            { text: "Rarely", value: 0 },
            { text: "Sometimes", value: 1 },
            { text: "Often", value: 2 },
            { text: "Very often", value: 3 }
        ]
    },
    {
        id: 9,
        text: "Can you concentrate on tasks?",
        hint: "Like homework, reading, or watching a movie",
        options: [
            { text: "Yes, easily", value: 0 },
            { text: "Sometimes distracted", value: 1 },
            { text: "Hard to focus", value: 2 },
            { text: "Very hard to concentrate", value: 3 }
        ]
    },
    {
        id: 10,
        text: "How is your appetite?",
        hint: "Eating more or less than usual",
        options: [
            { text: "Normal appetite", value: 0 },
            { text: "Slight change", value: 1 },
            { text: "Eating much more or less", value: 2 },
            { text: "Big changes in appetite", value: 3 }
        ]
    },
    {
        id: 11,
        text: "Do you feel hopeful about the future?",
        hint: "About things getting better",
        options: [
            { text: "Yes, hopeful", value: 0 },
            { text: "Somewhat hopeful", value: 1 },
            { text: "Not very hopeful", value: 2 },
            { text: "Feel hopeless", value: 3 }
        ]
    },
    {
        id: 12,
        text: "How often do you worry about what others think of you?",
        hint: "Social pressure or fitting in",
        options: [
            { text: "Not much", value: 0 },
            { text: "Sometimes", value: 1 },
            { text: "Often worry", value: 2 },
            { text: "Constantly worry", value: 3 }
        ]
    },
    {
        id: 13,
        text: "Do you feel you have someone to talk to when you're upset?",
        hint: "A trusted person who listens",
        options: [
            { text: "Yes, several people", value: 0 },
            { text: "Yes, at least one person", value: 1 },
            { text: "Not really", value: 2 },
            { text: "No one to talk to", value: 3 }
        ]
    },
    {
        id: 14,
        text: "How often do you feel physical symptoms when stressed?",
        hint: "Headaches, stomach aches, muscle tension",
        options: [
            { text: "Rarely", value: 0 },
            { text: "Sometimes", value: 1 },
            { text: "Often", value: 2 },
            { text: "Very often", value: 3 }
        ]
    },
    {
        id: 15,
        text: "Overall, how stressed do you feel right now?",
        hint: "Your honest feeling about your stress level",
        options: [
            { text: "Not stressed", value: 0 },
            { text: "A little stressed", value: 1 },
            { text: "Very stressed", value: 2 },
            { text: "Extremely stressed", value: 3 }
        ]
    }
];

// Initialize the assessment
function startAssessment() {
    const ageInput = document.getElementById('age');
    userAge = parseInt(ageInput.value);

    if (!userAge || userAge < 8 || userAge > 22) {
        document.getElementById('age-error').style.display = 'block';
        return;
    }

    document.getElementById('age-error').style.display = 'none';
    switchScreen('welcome-screen', 'question-screen');
    displayQuestion();
}

// Display current question
function displayQuestion() {
    const question = questions[currentQuestion];

    document.getElementById('question-text').textContent = question.text;
    document.getElementById('question-hint').textContent = question.hint;
    document.getElementById('progress-text').textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

    // Update progress bar
    const progress = ((currentQuestion) / questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';

    // Display options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        if (answers[currentQuestion] === option.value) {
            optionDiv.classList.add('selected');
        }
        optionDiv.textContent = option.text;
        optionDiv.onclick = () => selectOption(option.value, optionDiv);
        optionsContainer.appendChild(optionDiv);
    });

    // Update button states
    document.getElementById('prev-btn').disabled = currentQuestion === 0;
    document.getElementById('next-btn').disabled = answers[currentQuestion] === undefined;
}

// Select an option
function selectOption(value, element) {
    // Remove previous selection
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');

    // Save answer
    answers[currentQuestion] = value;

    // Enable next button
    document.getElementById('next-btn').disabled = false;
}

// Navigate to next question
function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        showResults();
    }
}

// Navigate to previous question
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

// Calculate stress level and show results
function showResults() {
    const totalScore = answers.reduce((sum, val) => sum + val, 0);
    const maxScore = questions.length * 3;
    const percentage = (totalScore / maxScore) * 100;

    switchScreen('question-screen', 'results-screen');

    // Update stress meter
    document.getElementById('meter-fill').style.width = percentage + '%';

    let level, title, description, strategies, meterColor;

    if (percentage < 25) {
        level = 'low';
        meterColor = '#4CAF50';
        title = '✅ Low Stress Level';
        description = 'Great news! Your stress levels appear to be manageable. You seem to be coping well with daily challenges. Keep up the good habits that help you stay balanced!';
        strategies = [
            'Keep doing what you\'re doing! Your current coping methods are working',
            'Maintain healthy sleep habits (8-10 hours for teens, 7-9 for young adults)',
            'Stay connected with friends and family',
            'Continue physical activities you enjoy',
            'Practice gratitude - notice good things each day'
        ];
    } else if (percentage < 50) {
        level = 'moderate';
        meterColor = '#FFC107';
        title = '⚠️ Moderate Stress Level';
        description = 'You\'re experiencing some stress, which is normal. However, it\'s important to pay attention to these feelings and take steps to manage them before they increase.';
        strategies = [
            'Talk to someone you trust about how you\'re feeling',
            'Try relaxation techniques: deep breathing, meditation, or yoga',
            'Get regular exercise - even a 15-minute walk helps',
            'Set aside time for activities you enjoy',
            'Create a regular sleep schedule',
            'Break large tasks into smaller, manageable steps',
            'Limit screen time and social media if it adds stress'
        ];
    } else if (percentage < 75) {
        level = 'high';
        meterColor = '#FF9800';
        title = '🔶 High Stress Level';
        description = 'Your stress levels are quite high. This can affect your health, sleep, and daily life. It\'s really important to reach out for support and try some stress-management strategies.';
        strategies = [
            'Talk to a trusted adult (parent, teacher, school counselor) about how you\'re feeling',
            'Consider seeing a mental health professional',
            'Practice self-care: regular meals, sleep, and physical activity',
            'Use relaxation apps like Calm, Headspace, or Insight Timer',
            'Write in a journal about your feelings',
            'Identify specific stressors and make a plan to address them',
            'Say "no" to extra commitments when you\'re overwhelmed',
            'Connect with supportive friends or join a support group'
        ];
    } else {
        level = 'very-high';
        meterColor = '#f44336';
        title = '🚨 Very High Stress Level';
        description = 'Your stress levels are very high, and this needs attention. Please know that you don\'t have to deal with this alone. Reaching out for professional help is a sign of strength, not weakness.';
        strategies = [
            '🔴 IMPORTANT: Talk to an adult you trust TODAY - parent, teacher, school counselor, or doctor',
            '🔴 Consider calling a crisis helpline (numbers listed below)',
            'Schedule an appointment with a mental health professional',
            'Focus on basic self-care: eating, sleeping, staying safe',
            'Remove yourself from dangerous or extremely stressful situations if possible',
            'Practice grounding techniques when feeling overwhelmed (5-4-3-2-1: name 5 things you see, 4 you hear, 3 you feel, 2 you smell, 1 you taste)',
            'Be patient with yourself - recovery takes time',
            'Remember: This is temporary, and help is available'
        ];
    }

    document.getElementById('meter-fill').style.backgroundColor = meterColor;
    document.getElementById('stress-level-title').textContent = title;
    document.getElementById('stress-level-description').textContent = description;

    const strategiesList = document.getElementById('strategies-list');
    strategiesList.innerHTML = '';
    strategies.forEach(strategy => {
        const li = document.createElement('li');
        li.textContent = strategy;
        strategiesList.appendChild(li);
    });
}

// Switch between screens
function switchScreen(fromScreen, toScreen) {
    document.getElementById(fromScreen).classList.remove('active');
    document.getElementById(toScreen).classList.add('active');
}

// Restart assessment
function restartAssessment() {
    currentQuestion = 0;
    answers = [];
    userAge = 0;
    document.getElementById('age').value = '';
    switchScreen('results-screen', 'welcome-screen');
}

// Print/save results
function printResults() {
    window.print();
}
