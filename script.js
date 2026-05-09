// Global state
let currentQuestion = 1;
let surveyAnswers = [];

// DOM elements
const questions = document.querySelectorAll('.question');
const results = document.querySelectorAll('.result');
const noStory = document.querySelector('.no-story');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const progressFillMusic = document.getElementById('progressFillMusic');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    initAudioPlayer();
    updateProgress();
});

// Survey navigation
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', handleAnswer);
});

function handleAnswer(e) {
    const answer = e.target.dataset.answer;
    surveyAnswers.push(answer);
    
    // Hide current question
    const currentQ = document.querySelector(`[data-question="${currentQuestion}"]`);
    currentQ.classList.remove('active');
    
    // Navigate based on flow
    if (currentQuestion === 1) {
        if (answer === 'no') {
            showNoStory();
        } else {
            goToNextQuestion();
        }
    } else if (currentQuestion === 2) {
        if (answer === 'yes') {
            goToNextQuestion();
        } else {
            showResult('B');
        }
    } else if (currentQuestion === 3) {
        if (answer === 'yes') {
            showResult('A');
        } else {
            showResult('B');
        }
    }
}

function goToNextQuestion() {
    currentQuestion++;
    const nextQ = document.querySelector(`[data-question="${currentQuestion}"]`);
    setTimeout(() => {
        nextQ.classList.add('active');
        updateProgress();
    }, 300);
}

function showResult(resultType) {
    const result = document.querySelector(`[data-result="${resultType}"]`);
    setTimeout(() => {
        result.classList.add('active');
        initResultAnimations(resultType);
        updateProgress();
    }, 300);
}

function showNoStory() {
    setTimeout(() => {
        noStory.classList.add('active');
    }, 300);
}

function updateProgress() {
    const totalSteps = 3;
    const progress = Math.min((currentQuestion / totalSteps) * 100, 100);
    progressFill.style.width = `${progress}%`;
    
    if (currentQuestion > 3) {
        progressText.textContent = 'Complete!';
    } else {
        progressText.textContent = `Question ${currentQuestion} of 3`;
    }
}

function restartSurvey() {
    // Reset state
    currentQuestion = 1;
    surveyAnswers = [];
    
    // Hide all screens
    questions.forEach(q => q.classList.remove('active'));
    results.forEach(r => r.classList.remove('active'));
    noStory.classList.remove('active');
    
    // Show first question
    setTimeout(() => {
        questions[0].classList.add('active');
        updateProgress();
    }, 300);
}

// Floating hearts background
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.background-hearts');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '💖';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }, 300);
}

// Result animations
function initResultAnimations(resultType) {
    if (resultType === 'A') {
        createCelebrationHearts();
        startTypingEffect('.result.active .typing-text');
    } else {
        createFallingPetals();
        startTypingEffect('.result.active .typing-text');
    }
}

function createCelebrationHearts() {
    const container = document.querySelector('.celebration-hearts');
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'celebration-heart';
            heart.innerHTML = ['💖', '💕', '💗', '💝'][Math.floor(Math.random() * 4)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 1 + 1.5) + 's';
            heart.style.animationDelay = Math.random() * 0.5 + 's';
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 2000);
        }, i * 100);
    }
}

function createFallingPetals() {
    const container = document.querySelector('.falling-petals');
    setInterval(() => {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.innerHTML = '❀';
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (Math.random() * 3 + 5) + 's';
        petal.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(petal);
        
        setTimeout(() => petal.remove(), 8000);
    }, 500);
}

function startTypingEffect(selector) {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el, index) => {
        const text = el.dataset.text;
        el.textContent = '';
        el.classList.add('typing');
        
        setTimeout(() => {
            typeWriter(el, text, 0);
        }, index * 500);
    });
}

function typeWriter(element, text, index) {
    if (index < text.length) {
        element.textContent += text.charAt(index);
        setTimeout(() => typeWriter(element, text, index + 1), 80);
    } else {
        element.classList.remove('typing');
    }
}

// Audio player
function initAudioPlayer() {
    playBtn.addEventListener('click', togglePlay);
    audioPlayer.addEventListener('timeupdate', updateMusicProgress);
    audioPlayer.addEventListener('loadedmetadata', updateDuration);
    audioPlayer.addEventListener('ended', () => {
        playBtn.classList.remove('playing');
    });
    
    const progressBarMusic = document.querySelector('.progress-bar-music');
    progressBarMusic.addEventListener('click', seek);
}

function togglePlay() {
    if (audioPlayer.paused) {
        audioPlayer.play();
        playBtn.classList.add('playing');
    } else {
        audioPlayer.pause();
        playBtn.classList.remove('playing');
    }
}

function updateMusicProgress() {
    if (audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressFillMusic.style.width = `${progress}%`;
        currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    }
}

function updateDuration() {
    durationEl.textContent = formatTime(audioPlayer.duration);
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function seek(e) {
    const progressBar = e.currentTarget;
    const clickX = e.offsetX;
    const width = progressBar.offsetWidth;
    const duration = audioPlayer.duration;
    
    audioPlayer.currentTime = (clickX / width) * duration;
}
