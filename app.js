// Test data from the application
const testData = {
    "studentName": "SHUBH",
    "testDate": "2025-09-24",
    "testName": "JEE Main Mock Test - 15",
    "overall": {
        "totalScore": 285,
        "maxScore": 360,
        "percentile": 97.8,
        "accuracy": 79.2,
        "totalQuestions": 90,
        "attempted": 82,
        "correct": 65,
        "incorrect": 17,
        "unattempted": 8,
        "markedForReview": 12,
        "totalTime": 180,
        "timeUsed": 168
    },
    "subjects": {
        "physics": {
            "name": "Physics",
            "score": 95,
            "maxScore": 120,
            "accuracy": 79.2,
            "totalQuestions": 30,
            "correct": 19,
            "incorrect": 8,
            "unattempted": 3,
            "timeSpent": 52,
            "optimalTime": 60,
            "topics": {
                "strong": ["Mechanics", "Thermodynamics"],
                "weak": ["Optics", "Modern Physics"]
            }
        },
        "chemistry": {
            "name": "Chemistry",
            "score": 98,
            "maxScore": 120,
            "accuracy": 81.7,
            "totalQuestions": 30,
            "correct": 21,
            "incorrect": 5,
            "unattempted": 4,
            "timeSpent": 58,
            "optimalTime": 60,
            "topics": {
                "strong": ["Organic Chemistry", "Physical Chemistry"],
                "weak": ["Inorganic Chemistry"]
            }
        },
        "mathematics": {
            "name": "Mathematics",
            "score": 92,
            "maxScore": 120,
            "accuracy": 76.7,
            "totalQuestions": 30,
            "correct": 25,
            "incorrect": 4,
            "unattempted": 1,
            "timeSpent": 58,
            "optimalTime": 60,
            "topics": {
                "strong": ["Algebra", "Calculus"],
                "weak": ["Coordinate Geometry", "Probability"]
            }
        }
    },
    "difficultyAnalysis": {
        "easy": {"total": 30, "correct": 28, "accuracy": 93.3},
        "medium": {"total": 45, "correct": 30, "accuracy": 66.7},
        "hard": {"total": 15, "correct": 7, "accuracy": 46.7}
    },
    "previousTests": [
        {"testNumber": 11, "score": 245, "percentile": 89.2},
        {"testNumber": 12, "score": 258, "percentile": 92.1},
        {"testNumber": 13, "score": 270, "percentile": 94.8},
        {"testNumber": 14, "score": 278, "percentile": 96.2},
        {"testNumber": 15, "score": 285, "percentile": 97.8}
    ]
};

// Generate detailed question data
function generateQuestionData() {
    const questions = [];
    let questionId = 1;
    
    const subjects = ['Physics', 'Chemistry', 'Mathematics'];
    const topics = {
        'Physics': ['Mechanics', 'Thermodynamics', 'Optics', 'Modern Physics', 'Waves', 'Electricity'],
        'Chemistry': ['Organic Chemistry', 'Physical Chemistry', 'Inorganic Chemistry', 'Chemical Bonding'],
        'Mathematics': ['Algebra', 'Calculus', 'Coordinate Geometry', 'Probability', 'Trigonometry', 'Statistics']
    };
    const difficulties = ['Easy', 'Medium', 'Hard'];
    const statuses = ['correct', 'incorrect', 'unattempted', 'marked'];
    const answers = ['A', 'B', 'C', 'D'];

    for (let subject of subjects) {
        for (let i = 0; i < 30; i++) {
            const difficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
            const topic = topics[subject][Math.floor(Math.random() * topics[subject].length)];
            
            // Distribute statuses based on test data
            let status;
            const rand = Math.random();
            if (subject === 'Physics') {
                if (rand < 0.63) status = 'correct'; // 19/30
                else if (rand < 0.90) status = 'incorrect'; // 8/30
                else status = 'unattempted'; // 3/30
            } else if (subject === 'Chemistry') {
                if (rand < 0.70) status = 'correct'; // 21/30
                else if (rand < 0.87) status = 'incorrect'; // 5/30
                else status = 'unattempted'; // 4/30
            } else { // Mathematics
                if (rand < 0.83) status = 'correct'; // 25/30
                else if (rand < 0.97) status = 'incorrect'; // 4/30
                else status = 'unattempted'; // 1/30
            }

            const yourAnswer = status === 'unattempted' ? '' : answers[Math.floor(Math.random() * answers.length)];
            const correctAnswer = answers[Math.floor(Math.random() * answers.length)];
            const timeSpent = status === 'unattempted' ? 0 : Math.random() * 4 + 0.5;

            questions.push({
                id: questionId++,
                subject: subject,
                topic: topic,
                difficulty: difficulty,
                status: status,
                timeSpent: parseFloat(timeSpent.toFixed(1)),
                yourAnswer: yourAnswer,
                correctAnswer: correctAnswer
            });
        }
    }
    
    return questions;
}

const questions = generateQuestionData();

// Chart colors
const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    populateBasicInfo();
    createCharts();
    populateQuestionsGrid();
    setupEventListeners();
    addAnimations();
});

function populateBasicInfo() {
    document.getElementById('studentName').textContent = testData.studentName;
    document.getElementById('testDetails').textContent = `${testData.testName} | ${new Date(testData.testDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`;
    document.getElementById('overallScore').textContent = `${testData.overall.totalScore}/${testData.overall.maxScore}`;
    document.getElementById('totalScore').textContent = `${testData.overall.totalScore}/${testData.overall.maxScore}`;
    document.getElementById('percentile').textContent = `${testData.overall.percentile}%`;
    document.getElementById('accuracy').textContent = `${testData.overall.accuracy}%`;
    document.getElementById('attempts').textContent = `${testData.overall.attempted}/${testData.overall.totalQuestions}`;
}

function createCharts() {
    createStatusChart();
    createSubjectChart();
    createDifficultyChart();
    createTrendChart();
}

function createStatusChart() {
    const ctx = document.getElementById('statusChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Correct', 'Incorrect', 'Unattempted', 'Marked for Review'],
            datasets: [{
                data: [testData.overall.correct, testData.overall.incorrect, testData.overall.unattempted, testData.overall.markedForReview],
                backgroundColor: [chartColors[0], chartColors[2], chartColors[3], chartColors[6]],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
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
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = testData.overall.totalQuestions;
                            const percentage = ((context.raw / total) * 100).toFixed(1);
                            return `${context.label}: ${context.raw} (${percentage}%)`;
                        }
                    }
                }
            },
            animation: {
                animateRotate: true,
                duration: 1000
            }
        }
    });
}

function createSubjectChart() {
    const ctx = document.getElementById('subjectChart').getContext('2d');
    const subjects = Object.keys(testData.subjects);
    const scores = subjects.map(subject => testData.subjects[subject].score);
    const maxScores = subjects.map(subject => testData.subjects[subject].maxScore);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: subjects.map(s => testData.subjects[s].name),
            datasets: [{
                label: 'Your Score',
                data: scores,
                backgroundColor: chartColors[0],
                borderColor: chartColors[0],
                borderWidth: 1
            }, {
                label: 'Max Score',
                data: maxScores,
                backgroundColor: chartColors[3],
                borderColor: chartColors[3],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 120
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        afterLabel: function(context) {
                            if (context.datasetIndex === 0) {
                                const subject = subjects[context.dataIndex];
                                const accuracy = testData.subjects[subject].accuracy;
                                return `Accuracy: ${accuracy}%`;
                            }
                        }
                    }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        }
    });
}

function createDifficultyChart() {
    const ctx = document.getElementById('difficultyChart').getContext('2d');
    const difficulties = Object.keys(testData.difficultyAnalysis);
    const correctData = difficulties.map(diff => testData.difficultyAnalysis[diff].correct);
    const totalData = difficulties.map(diff => testData.difficultyAnalysis[diff].total);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: difficulties.map(d => d.charAt(0).toUpperCase() + d.slice(1)),
            datasets: [{
                label: 'Correct',
                data: correctData,
                backgroundColor: chartColors[0]
            }, {
                label: 'Incorrect',
                data: difficulties.map((diff, i) => totalData[i] - correctData[i]),
                backgroundColor: chartColors[2]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    stacked: true
                },
                y: {
                    stacked: true,
                    beginAtZero: true
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        afterBody: function(context) {
                            const diffIndex = context[0].dataIndex;
                            const diff = difficulties[diffIndex];
                            const accuracy = testData.difficultyAnalysis[diff].accuracy;
                            return [`Accuracy: ${accuracy}%`];
                        }
                    }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        }
    });
}

function createTrendChart() {
    const ctx = document.getElementById('trendChart').getContext('2d');
    const testNumbers = testData.previousTests.map(test => `Test ${test.testNumber}`);
    const scores = testData.previousTests.map(test => test.score);
    const percentiles = testData.previousTests.map(test => test.percentile);

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: testNumbers,
            datasets: [{
                label: 'Score',
                data: scores,
                borderColor: chartColors[0],
                backgroundColor: chartColors[0] + '20',
                tension: 0.4,
                yAxisID: 'y'
            }, {
                label: 'Percentile',
                data: percentiles,
                borderColor: chartColors[1],
                backgroundColor: chartColors[1] + '20',
                tension: 0.4,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Score'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Percentile (%)'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeOutQuart'
            }
        }
    });
}

function populateQuestionsGrid() {
    const grid = document.getElementById('questionsGrid');
    grid.innerHTML = '';

    questions.forEach(question => {
        const questionBox = document.createElement('div');
        questionBox.className = `question-box ${question.status}`;
        questionBox.textContent = question.id;
        questionBox.dataset.questionId = question.id;
        questionBox.addEventListener('click', () => openQuestionModal(question));
        grid.appendChild(questionBox);
    });
}

function openQuestionModal(question) {
    document.getElementById('modalQuestionNumber').textContent = `Question ${question.id}`;
    document.getElementById('modalSubject').textContent = question.subject;
    document.getElementById('modalTopic').textContent = question.topic;
    document.getElementById('modalDifficulty').textContent = question.difficulty;
    document.getElementById('modalTimeSpent').textContent = question.timeSpent ? `${question.timeSpent} min` : 'Not attempted';
    document.getElementById('modalYourAnswer').textContent = question.yourAnswer || 'Not answered';
    document.getElementById('modalCorrectAnswer').textContent = question.correctAnswer;
    
    const modal = document.getElementById('questionModal');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('questionModal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function setupEventListeners() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            filterQuestions(filter);
        });
    });

    // Modal close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    // Click outside modal to close
    document.getElementById('questionModal').addEventListener('click', (e) => {
        if (e.target.id === 'questionModal') {
            closeModal();
        }
    });
}

function filterQuestions(filter) {
    const questionBoxes = document.querySelectorAll('.question-box');
    
    questionBoxes.forEach(box => {
        if (filter === 'all') {
            box.style.display = 'flex';
        } else {
            const hasClass = box.classList.contains(filter);
            box.style.display = hasClass ? 'flex' : 'none';
        }
    });
}

function addAnimations() {
    // Add fade-in animation to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });

    // Add slide-up animation to sections
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-up');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        observer.observe(section);
    });
}

// Export functionality (visual only as specified)
function exportResults() {
    alert('Export functionality would be implemented here. This would generate a PDF report with all the analytics.');
}

function shareResults() {
    if (navigator.share) {
        navigator.share({
            title: 'JEE Test Results',
            text: `Check out my JEE test performance: ${testData.overall.totalScore}/${testData.overall.maxScore} (${testData.overall.percentile}% percentile)`,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            alert('Link copied to clipboard!');
        });
    }
}

// Global functions for HTML onclick handlers
window.closeModal = closeModal;
window.exportResults = exportResults;
window.shareResults = shareResults;