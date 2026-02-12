// ===== DATA STORAGE - SIMPLIFIED FOR 2 SUBJECTS =====
let appData = {
    currentClass: 7,
    progress: {
        matematika: { kelas7: 75, kelas8: 45, kelas9: 20 },
        ppkn: { kelas7: 30, kelas8: 20, kelas9: 10 }
    },
    completedLessons: {
        matematika: { kelas7: ['lesson-0', 'lesson-1'], kelas8: ['lesson-0'], kelas9: [] },
        ppkn: { kelas7: ['lesson-0'], kelas8: [], kelas9: [] }
    },
    quizBabScores: {
        matematika: {
            kelas7: {
                bab1: { score: 85, date: '2024-01-15', passed: true },
                bab2: { score: 70, date: '2024-01-20', passed: true },
                bab3: { score: 55, date: '2024-01-25', passed: false }
            },
            kelas8: {
                bab1: { score: 90, date: '2024-02-01', passed: true },
                bab2: null,
                bab3: null
            },
            kelas9: {
                bab1: null,
                bab2: null,
                bab3: null
            }
        },
        ppkn: {
            kelas7: {
                bab1: { score: 75, date: '2024-01-10', passed: true },
                bab2: { score: 80, date: '2024-01-18', passed: true },
                bab3: null
            },
            kelas8: {
                bab1: null,
                bab2: null,
                bab3: null
            },
            kelas9: {
                bab1: null,
                bab2: null,
                bab3: null
            }
        }
    },
    quizScores: {
        matematika: { kelas7: 85, kelas8: null, kelas9: null },
        ppkn: { kelas7: 55, kelas8: null, kelas9: null }
    },
    studyTime: 245,
    achievements: ['pemula', 'rajin'],
    streakDays: 7,
    lastStudyDate: new Date().toDateString(),
    profile: {
        name: 'Siswa EduNusantara',
        email: 'siswa@edunusantara.id',
        kelas: '7',
        jurusan: 'SMP'
    }
};

// ===== QUIZ STATE =====
let currentQuiz = {
    subject: '',
    kelas: 0,
    bab: 0,
    questions: [],
    currentQuestionIndex: 0,
    userAnswers: [],
    startTime: null,
    timer: null,
    timeLeft: 600 // 10 minutes in seconds
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎓 EduNusantara SMP Platform Initialized - 2 Mapel (MTK & PPKN)');
    
    // Initialize with animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    loadData();
    highlightActiveNav();
    
    // Setup untuk semua halaman
    setupCommonFeatures();
    
    // Halaman spesifik initialization
    initializePage();
    
    // Setup keyboard shortcuts
    setupKeyboardShortcuts();
});

function initializePage() {
    const currentPage = getCurrentPage();
    
    const pageInitializers = {
        'index': initializeDashboard,
        'matematika': () => initializeSubject('matematika'),
        'ppkn': () => initializeSubject('ppkn'),
        'profile': initializeProfile,
        'fungames': initializeFunGames
    };
    
    if (pageInitializers[currentPage]) {
        pageInitializers[currentPage]();
    }
}

function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().split('.')[0];
    return page || 'index';
}

// ===== DATA MANAGEMENT =====
function loadData() {
    try {
        const saved = localStorage.getItem('edunusantara_smp_simplified');
        if (saved) {
            const parsed = JSON.parse(saved);
            // Merge dengan data default, jangan timpa seluruh objek
            appData = { 
                ...appData, 
                ...parsed,
                // Pastikan properti yang penting tetap ada
                profile: { ...appData.profile, ...(parsed.profile || {}) }
            };
            console.log('📂 Data loaded from localStorage');
        }
    } catch (error) {
        console.error('Error loading data:', error);
        showToast('Menggunakan data demo', 'warning');
    }
}

function saveData() {
    try {
        localStorage.setItem('edunusantara_smp_simplified', JSON.stringify(appData));
        console.log('💾 Data saved to localStorage');
    } catch (error) {
        console.error('Error saving data:', error);
    }
}

// ===== NAVIGATION =====
function highlightActiveNav() {
    const currentPage = getCurrentPage();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        if ((currentPage === 'index' || currentPage === '') && href === 'index.html') {
            link.classList.add('active');
        } else if (href && href.includes(currentPage + '.html')) {
            link.classList.add('active');
        }
    });
}

// ===== COMMON FEATURES =====
function setupCommonFeatures() {
    setupNotificationSystem();
    setupThemeSystem();
    setupMobileNavigation();
    setupInteractiveElements();
    setupHeroAnimations();
    animateProgressBars();
}

function setupNotificationSystem() {
    const notificationBtn = document.getElementById('notification-btn');
    const notificationPanel = document.getElementById('notification-panel');
    const closeNotifications = document.getElementById('close-notifications');
    const markAllReadBtn = document.getElementById('mark-all-read');
    
    if (notificationBtn && notificationPanel) {
        notificationBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationPanel.classList.toggle('show');
            
            if (notificationPanel.classList.contains('show')) {
                animateNotificationPanel();
            }
        });
        
        if (closeNotifications) {
            closeNotifications.addEventListener('click', () => {
                notificationPanel.classList.remove('show');
            });
        }
        
        document.addEventListener('click', (e) => {
            if (!notificationPanel.contains(e.target) && !notificationBtn.contains(e.target)) {
                notificationPanel.classList.remove('show');
            }
        });
        
        if (markAllReadBtn) {
            markAllReadBtn.addEventListener('click', () => {
                const notificationItems = document.querySelectorAll('.notification-item.new');
                
                notificationItems.forEach(item => {
                    item.classList.remove('new');
                });
                
                updateNotificationBadge(0);
                showToast('Semua notifikasi ditandai telah dibaca', 'success');
            });
        }
    }
}

function updateNotificationBadge(count) {
    const badge = document.getElementById('notification-count');
    if (!badge) return;
    
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
}

function animateNotificationPanel() {
    const notificationItems = document.querySelectorAll('.notification-item');
    notificationItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('slide-in');
    });
}

// ===== THEME SYSTEM =====
function setupThemeSystem() {
    const themeToggles = document.querySelectorAll('#theme-toggle');

    const savedTheme = localStorage.getItem('edunusantara_theme') || 'dark';
    applyTheme(savedTheme);

    if (themeToggles && themeToggles.length) {
        updateThemeIcon(savedTheme);

        themeToggles.forEach(themeToggle => {
            themeToggle.addEventListener('click', function() {
                const currentTheme = document.body.classList.contains('light-mode') ? 'light' : 'dark';
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';

                applyTheme(newTheme);
                localStorage.setItem('edunusantara_theme', newTheme);

                const themeText = newTheme === 'light' ? 'Mode terang' : 'Mode gelap';
                showToast(`${themeText} diaktifkan`, 'info');
                saveData();
            });
        });
    }
}

function applyTheme(theme) {
    const body = document.body;

    // Remove both classes first
    body.classList.remove('light-mode');

    // Add the appropriate class
    if (theme === 'light') {
        body.classList.add('light-mode');
    }

    // Update icon
    updateThemeIcon(theme);
}

function updateThemeIcon(theme) {
    const themeToggles = document.querySelectorAll('#theme-toggle');
    if (!themeToggles || !themeToggles.length) return;

    themeToggles.forEach(themeToggle => {
        const icon = themeToggle.querySelector('i');
        if (!icon) return;

        icon.style.transform = 'scale(0)';

        setTimeout(() => {
            if (theme === 'light') {
                icon.className = 'fas fa-sun';
            } else {
                icon.className = 'fas fa-moon';
            }
            icon.style.transform = 'scale(1)';
        }, 150);
    });
}

// ===== MOBILE NAVIGATION =====
function setupMobileNavigation() {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileClose = document.getElementById('mobile-close');
    
    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', function() {
            mobileNav.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
        
        if (mobileClose) {
            mobileClose.addEventListener('click', function() {
                mobileNav.classList.remove('show');
                document.body.style.overflow = '';
            });
        }
        
        document.addEventListener('click', function(e) {
            if (mobileNav.classList.contains('show') && 
                !mobileNav.contains(e.target) && 
                !hamburger.contains(e.target)) {
                mobileNav.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileNav.classList.contains('show')) {
                mobileNav.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
    }
}

// ===== INTERACTIVE ELEMENTS =====
function setupInteractiveElements() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            filterCourses(filter);
        });
    });
    
    // Hero buttons
    const startLearningBtn = document.getElementById('start-learning');
    const exploreCoursesBtn = document.getElementById('explore-courses');
    
    if (startLearningBtn) {
        startLearningBtn.addEventListener('click', function() {
            this.classList.add('clicked');
            setTimeout(() => this.classList.remove('clicked'), 300);
            
            // Arahkan ke halaman pilih mata pelajaran SMP
            const subjectsSection = document.querySelector('.smp-subjects-section');
            if (subjectsSection) {
                subjectsSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                subjectsSection.classList.add('highlighted');
                setTimeout(() => subjectsSection.classList.remove('highlighted'), 2000);
            } else {
                // Jika tidak ada, arahkan ke matematika sebagai default
                setTimeout(() => {
                    window.location.href = 'matematika.html';
                }, 500);
            }
        });
    }
    
    if (exploreCoursesBtn) {
        exploreCoursesBtn.addEventListener('click', function() {
            this.classList.add('clicked');
            setTimeout(() => this.classList.remove('clicked'), 300);
            
            const smpSubjectsSection = document.querySelector('.smp-subjects-section');
            if (smpSubjectsSection) {
                smpSubjectsSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                smpSubjectsSection.classList.add('highlighted');
                setTimeout(() => smpSubjectsSection.classList.remove('highlighted'), 2000);
            }
        });
    }
    
    // Course card hover effects
    document.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });
}

function setupHeroAnimations() {
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.5}s`;
        el.style.animation = 'float 3s ease-in-out infinite';
    });
    
    const pulseCircles = document.querySelectorAll('.pulse-circle');
    pulseCircles.forEach((circle, index) => {
        circle.style.animationDelay = `${index * 0.3}s`;
    });
    
    animateStatsCounter();
}

function animateStatsCounter() {
    const stats = [
        { element: '.stat-number:nth-child(1)', target: 2, suffix: '' },
        { element: '.stat-number:nth-child(2)', target: 3, suffix: '' },
        { element: '.stat-number:nth-child(3)', target: 6, suffix: '' }
    ];
    
    stats.forEach(stat => {
        const element = document.querySelector(stat.element);
        if (!element) return;
        
        let current = 0;
        const increment = stat.target / 30;
        const timer = setInterval(() => {
            current += increment;
            if (current >= stat.target) {
                current = stat.target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + stat.suffix;
        }, 50);
    });
}

function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach((bar, index) => {
        bar.style.animationDelay = `${index * 0.1}s`;
        bar.classList.add('progress-animate');
    });
}

// ===== DASHBOARD - SIMPLIFIED =====
function initializeDashboard() {
    console.log('📊 Initializing Simplified Dashboard...');
    
    // Fix text overflow
    document.querySelectorAll('.course-title, .course-description, .hero-title, .hero-description').forEach(el => {
        el.style.overflowWrap = 'break-word';
        el.style.wordBreak = 'break-word';
    });
    
    setTimeout(() => {
        updateDashboard();
        updateAllProgressBars();
        updateClassCards();
        updateLeaderboard('weekly');
        animateDashboardElements();
    }, 500);
    
    checkStudyStreak();
    setupDashboardUpdates();
    setupDashboardEventListeners();
    
    // Hide class selector section in dashboard
    const classSelectorSection = document.querySelector('.class-selector-section');
    if (classSelectorSection) {
        classSelectorSection.style.display = 'none';
    }
    
    // Ensure PPKn appears in menus
    ensurePPKnInMenus();
}

function animateDashboardElements() {
    const elements = [
        '.hero-section',
        '.smp-subjects-section',
        '.stats-grid',
        '.courses-grid',
        '.events-grid',
        '.leaderboard-section'
    ];
    
    elements.forEach((selector, index) => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.animationDelay = `${index * 0.2}s`;
            element.classList.add('fade-in-up');
        }
    });
}

function updateDashboard() {
    console.log('Updating simplified dashboard for class', appData.currentClass);
    
    let totalProgress = 0;
    let completedSubjects = 0;
    let totalScore = 0;
    let subjectCount = 0;
    
    Object.keys(appData.progress).forEach(subject => {
        const progress = appData.progress[subject][`kelas${appData.currentClass}`] || 0;
        totalProgress += progress;
        if (progress > 0) completedSubjects++;
        
        const score = appData.quizScores[subject][`kelas${appData.currentClass}`];
        if (score !== null) {
            totalScore += score;
        }
        subjectCount++;
    });
    
    const avgProgress = subjectCount > 0 ? Math.round(totalProgress / subjectCount) : 0;
    
    updateStatElement('overall-progress-bar', avgProgress);
    updateStatElement('total-progress', avgProgress, '%');
    updateStatElement('completed-courses', `${completedSubjects}/${subjectCount}`);
    updateStatElement('completion-bar', subjectCount > 0 ? (completedSubjects / subjectCount * 100) : 0);
    updateStatElement('total-score', totalScore);
    
    const studyTimeEl = document.getElementById('study-time');
    if (studyTimeEl) {
        const hours = Math.floor(appData.studyTime / 60);
        const minutes = appData.studyTime % 60;
        studyTimeEl.textContent = hours > 0 ? `${hours} jam ${minutes} menit` : `${minutes} menit`;
    }
    
    updateStreakDisplay();
}

function updateStatElement(elementId, value, suffix = '') {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    if (elementId.includes('progress-bar') || elementId.includes('completion-bar')) {
        const currentWidth = parseFloat(element.style.width) || 0;
        animateValue(currentWidth, value, 1000, (val) => {
            element.style.width = val + '%';
        });
    } else if (elementId.includes('progress') || elementId.includes('score')) {
        const currentValue = parseInt(element.textContent) || 0;
        animateValue(currentValue, value, 1000, (val) => {
            element.textContent = Math.round(val) + suffix;
        });
    } else {
        element.textContent = value + suffix;
    }
}

function animateValue(start, end, duration, callback) {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutQuad(progress);
        const value = start + (end - start) * eased;
        
        callback(value);
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

function easeOutQuad(t) {
    return t * (2 - t);
}

function updateStreakDisplay() {
    const streakElement = document.querySelector('.streak-days');
    if (streakElement) {
        streakElement.textContent = appData.streakDays;
        
        if (appData.streakDays >= 7) {
            streakElement.classList.add('streak-hot');
        } else if (appData.streakDays >= 3) {
            streakElement.classList.add('streak-warm');
        }
    }
}

function updateAllProgressBars() {
    const subjects = ['matematika', 'ppkn'];
    
    subjects.forEach(subject => {
        const progress = appData.progress[subject][`kelas${appData.currentClass}`] || 0;
        
        updateProgressBar(`${subject}-progress`, progress);
        updateProgressText(`${subject}-progress-text`, progress);
        
        // Update nav progress bars
        const navProgressBar = document.getElementById(`nav-${subject}-progress`);
        const navProgressText = document.getElementById(`nav-${subject}-percent`);
        
        if (navProgressBar) navProgressBar.style.width = `${progress}%`;
        if (navProgressText) navProgressText.textContent = `${progress}%`;
    });
}

function updateProgressBar(barId, progress) {
    const bar = document.getElementById(barId);
    if (bar) {
        const currentWidth = parseFloat(bar.style.width) || 0;
        animateValue(currentWidth, progress, 800, (val) => {
            bar.style.width = val + '%';
        });
    }
}

function updateProgressText(textId, progress) {
    const text = document.getElementById(textId);
    if (text) {
        const currentValue = parseInt(text.textContent) || 0;
        animateValue(currentValue, progress, 800, (val) => {
            text.textContent = Math.round(val) + '%';
        });
    }
}

function setupDashboardUpdates() {
    setInterval(updateDashboard, 60000);
    setInterval(updateNotifications, 30000);
    simulateRealTimeUpdates();
}

function simulateRealTimeUpdates() {
    setInterval(() => {
        if (Math.random() > 0.8) {
            const subjects = Object.keys(appData.progress);
            const randomSubject = subjects[Math.floor(Math.random() * subjects.length)];
            const currentProgress = appData.progress[randomSubject][`kelas${appData.currentClass}`] || 0;
            
            if (currentProgress < 100) {
                const newProgress = Math.min(currentProgress + Math.random() * 5, 100);
                appData.progress[randomSubject][`kelas${appData.currentClass}`] = Math.round(newProgress);
                
                updateProgressBar(`${randomSubject}-progress`, newProgress);
                updateProgressText(`${randomSubject}-progress-text`, newProgress);
                
                if (newProgress % 25 === 0) {
                    showToast(`Progress ${randomSubject} mencapai ${Math.round(newProgress)}%!`, 'success');
                }
                
                saveData();
            }
        }
    }, 15000);
}

function setupDashboardEventListeners() {
    const leaderboardFilter = document.getElementById('leaderboard-filter');
    if (leaderboardFilter) {
        leaderboardFilter.addEventListener('change', function() {
            updateLeaderboard(this.value);
        });
    }
    
    document.querySelectorAll('.event-card').forEach(card => {
        const btn = card.querySelector('.btn-event');
        if (btn) {
            btn.addEventListener('click', function() {
                const eventTitle = card.querySelector('h4').textContent;
                showToast(`Event "${eventTitle}" ditambahkan ke agenda`, 'success');
                
                this.textContent = '✓ Ditambahkan';
                this.classList.add('added');
                setTimeout(() => {
                    this.textContent = this.textContent.replace('✓ ', '');
                    this.classList.remove('added');
                }, 2000);
            });
        }
    });
}

// ===== SUBJECT PAGES FUNCTIONS =====
function initializeSubject(subject) {
    console.log(`📚 Initializing ${subject} page...`);
    
    const urlParams = new URLSearchParams(window.location.search);
    const tab = urlParams.get('tab') || 'materi';
    const kelas = parseInt(urlParams.get('kelas')) || appData.currentClass;
    
    appData.currentClass = kelas;
    
    setTimeout(() => {
        switchClass(kelas);
        switchTab(tab);
        updateSubjectProgress(subject, kelas);
        updateQuizScores(subject);
        animateSubjectElements();
        updateBabQuizScores(subject, kelas);
    }, 100);
}

function toggleBab(header) {
    const babCard = header && header.closest ? header.closest('.bab-card') : (header.parentElement || null);
    if (!babCard) return;
    const content = babCard.querySelector('.bab-content');
    const icon = header.querySelector('.toggle-icon');

    // Close other open babs
    document.querySelectorAll('.bab-card').forEach(card => {
        if (card !== babCard && card.classList.contains('active')) {
            card.classList.remove('active');
            const otherContent = card.querySelector('.bab-content');
            const otherIcon = card.querySelector('.toggle-icon');
            if (otherContent) {
                otherContent.style.maxHeight = '0px';
                otherContent.style.overflow = 'hidden';
                // ensure it's hidden after transition
                setTimeout(() => {
                    otherContent.style.display = '';
                }, 500);
            }
            if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
        }
    });

    // Toggle current bab using CSS for max-height
    babCard.classList.toggle('active');

    if (!content) {
        if (icon) icon.style.transform = babCard.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
        return;
    }

    if (babCard.classList.contains('active')) {
        // Remove any inline maxHeight to let CSS rule take effect
        content.style.maxHeight = '';
        content.style.display = '';
        // briefly ensure overflow visible after transition
        setTimeout(() => {
            content.style.overflow = 'visible';
        }, 500);
        if (icon) icon.style.transform = 'rotate(180deg)';
    } else {
        // rely on CSS + make sure inline styles don't prevent collapse
        content.style.overflow = 'hidden';
        content.style.maxHeight = '';
        if (icon) icon.style.transform = 'rotate(0deg)';
    }
}

function switchClass(classNum) {
    appData.currentClass = classNum;
    
    document.querySelectorAll('.class-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    const activeTab = document.querySelector(`.class-tab[data-class="${classNum}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    document.querySelectorAll('.materi-content').forEach(content => {
        content.classList.remove('active');
    });
    
    const materiContent = document.getElementById(`materi-kelas-${classNum}`);
    if (materiContent && currentTab === 'materi') {
        materiContent.classList.add('active');
    }
    
    const currentPage = getCurrentPage();
    if (currentPage === 'matematika' || currentPage === 'ppkn') {
        updateSubjectProgress(currentPage, classNum);
    }
    
    saveData();
}

let currentTab = 'materi'; // Deklarasi variabel global untuk tab saat ini

function switchTab(tab) {
    currentTab = tab;
    
    document.querySelectorAll('.content-tab').forEach(t => {
        t.classList.remove('active');
    });
    
    const activeTab = document.querySelector(`.content-tab[data-tab="${tab}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    document.querySelectorAll('.materi-content, .latihan-content').forEach(section => {
        section.classList.remove('active');
    });
    
    if (tab === 'materi') {
        const materiContent = document.getElementById(`materi-kelas-${appData.currentClass}`);
        if (materiContent) {
            materiContent.classList.add('active');
        }
    } else if (tab === 'latihan') {
        const latihanContent = document.getElementById('latihan-content');
        if (latihanContent) {
            latihanContent.classList.add('active');
        }
    }
}

function markAsComplete(subject, kelas, bab) {
    if (!appData.completedLessons[subject]) {
        appData.completedLessons[subject] = {};
    }
    
    if (!appData.completedLessons[subject][`kelas${kelas}`]) {
        appData.completedLessons[subject][`kelas${kelas}`] = [];
    }
    
    const lessonId = `lesson-${bab}`;
    if (!appData.completedLessons[subject][`kelas${kelas}`].includes(lessonId)) {
        appData.completedLessons[subject][`kelas${kelas}`].push(lessonId);
        
        const totalLessons = 3;
        const completedLessons = appData.completedLessons[subject][`kelas${kelas}`].length;
        const newProgress = Math.round((completedLessons / totalLessons) * 100);
        
        appData.progress[subject][`kelas${kelas}`] = newProgress;
        
        updateSubjectProgress(subject, kelas);
        saveData();
        
        showToast(`Materi ${subject} Kelas ${kelas} Bab ${bab} ditandai selesai! 🎉`, 'success');
        checkAchievements();
    } else {
        showToast('Materi ini sudah ditandai selesai sebelumnya', 'info');
    }
}

function updateSubjectProgress(subject, classNum) {
    const progress = appData.progress[subject]?.[`kelas${classNum}`] || 0;
    
    const circle = document.getElementById(`${subject}-progress-circle`);
    const progressValue = document.getElementById(`${subject}-overall-progress`);
    
    if (circle && progressValue) {
        const circumference = 2 * Math.PI * 54;
        const offset = circumference - (progress / 100) * circumference;
        
        circle.style.strokeDashoffset = offset;
        progressValue.textContent = `${progress}%`;
        
        circle.style.animation = 'none';
        setTimeout(() => {
            circle.style.animation = 'progress-fill 1.5s ease-out forwards';
        }, 10);
    }
    
    const progressText = document.getElementById(`${subject}-progress-text`);
    const progressBar = document.getElementById(`${subject}-progress`);
    
    if (progressText) {
        progressText.textContent = `${progress}%`;
    }
    
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }
}

function updateQuizScores(subject) {
    for (let i = 7; i <= 9; i++) {
        const scoreElement = document.getElementById(`quiz-score-${i}`);
        if (scoreElement) {
            const scoreValue = scoreElement.querySelector('.score-value');
            const score = appData.quizScores[subject]?.[`kelas${i}`];
            if (scoreValue) {
                scoreValue.textContent = score !== null ? `${score}/100` : '-';
                scoreValue.style.color = score >= 80 ? 'var(--success)' : 
                                         score >= 60 ? 'var(--warning)' : 'var(--danger)';
            }
        }
    }
}

function animateSubjectElements() {
    const elements = [
        '.subject-hero',
        '.class-selector-horizontal',
        '.content-tabs-section',
        '.materi-header',
        '.bab-card',
        '.quiz-cards'
    ];
    
    elements.forEach((selector, index) => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.animationDelay = `${index * 0.1}s`;
            element.classList.add('fade-in-up');
        }
    });
}

// ===== BAB QUIZ FUNCTIONS =====
function startBabQuiz(subject, kelas, bab) {
    console.log(`Mulai kuis ${subject} kelas ${kelas} bab ${bab}`);
    
    loadBabQuiz(subject, kelas, bab);
    document.getElementById('quiz-modal').classList.add('show');
}

function showQuizDetails(subject, kelas, bab) {
    const modal = document.getElementById('quiz-detail-modal');
    const content = document.getElementById('quiz-detail-content');
    const title = document.getElementById('quiz-detail-title');
    
    const babTitles = {
        'matematika': {
            7: ['Bilangan Bulat', 'Pecahan', 'Himpunan'],
            8: ['Persamaan Linear Dua Variabel', 'Teorema Pythagoras', 'Lingkaran'],
            9: ['Perpangkatan dan Bentuk Akar', 'Persamaan Kuadrat', 'Fungsi Kuadrat']
        },
        'ppkn': {
            7: ['Norma dan Keadilan', 'Proses Perumusan Pancasila', 'Kerjasama'],
            8: ['Pancasila sebagai Dasar Negara', 'UUD 1945', 'Kedaulatan Rakyat'],
            9: ['Dinamika Pancasila', 'Harmoni Keberagaman', 'Bela Negara']
        }
    };
    
    const babTitle = babTitles[subject]?.[kelas]?.[bab-1] || `Bab ${bab}`;
    title.textContent = `Detail Kuis ${subject.toUpperCase()} Kelas ${kelas} - ${babTitle}`;
    
    const quizData = appData.quizBabScores?.[subject]?.[`kelas${kelas}`]?.[`bab${bab}`] || {};
    
    content.innerHTML = `
        <div class="quiz-detail-content">
            <div class="quiz-info-card">
                <div class="quiz-info-item">
                    <i class="fas fa-question-circle"></i>
                    <div>
                        <h4>Jumlah Soal</h4>
                        <p>5 soal pilihan ganda</p>
                    </div>
                </div>
                <div class="quiz-info-item">
                    <i class="fas fa-clock"></i>
                    <div>
                        <h4>Waktu Pengerjaan</h4>
                        <p>10 menit</p>
                    </div>
                </div>
                <div class="quiz-info-item">
                    <i class="fas fa-trophy"></i>
                    <div>
                        <h4>Passing Grade</h4>
                        <p>60/100</p>
                    </div>
                </div>
            </div>
            
            <div class="quiz-result-history">
                <h3>Hasil Terakhir</h3>
                ${quizData.score ? `
                    <div class="result-card ${quizData.score >= 60 ? 'passed' : 'failed'}">
                        <div class="result-header">
                            <span class="result-date">${quizData.date || 'Tidak ada data'}</span>
                            <span class="result-score">${quizData.score}/100</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${quizData.score}%"></div>
                        </div>
                        <div class="result-status">
                            <i class="fas fa-${quizData.score >= 60 ? 'check-circle' : 'times-circle'}"></i>
                            <span>${quizData.score >= 60 ? 'LULUS' : 'TIDAK LULUS'}</span>
                        </div>
                    </div>
                ` : `
                    <div class="no-result">
                        <i class="fas fa-hourglass-half"></i>
                        <p>Belum ada hasil kuis</p>
                    </div>
                `}
            </div>
            
            <div class="quiz-topics">
                <h3>Topik yang Diujikan</h3>
                <ul>
                    ${getQuizTopics(subject, kelas, bab).map(topic => `<li>${topic}</li>`).join('')}
                </ul>
            </div>
            
            <div class="quiz-actions">
                <button class="btn-primary" onclick="startBabQuiz('${subject}', ${kelas}, ${bab})">
                    <i class="fas fa-play"></i> Mulai Kuis
                </button>
                <button class="btn-outline" onclick="closeQuizDetail()">
                    <i class="fas fa-times"></i> Tutup
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('show');
}

function closeQuizDetail() {
    document.getElementById('quiz-detail-modal').classList.remove('show');
}

function getQuizTopics(subject, kelas, bab) {
    const topics = {
        'matematika': {
            7: {
                1: ['Operasi bilangan bulat', 'Sifat-sifat bilangan bulat', 'Penerapan dalam soal cerita'],
                2: ['Jenis-jenis pecahan', 'Operasi pecahan biasa', 'Operasi pecahan campuran', 'Konversi ke desimal'],
                3: ['Pengertian himpunan', 'Diagram Venn', 'Operasi himpunan', 'Soal cerita himpunan']
            },
            8: {
                1: ['Pengertian SPLDV', 'Metode substitusi', 'Metode eliminasi', 'Penerapan SPLDV'],
                2: ['Teorema Pythagoras', 'Triple Pythagoras', 'Penerapan dalam segitiga'],
                3: ['Unsur-unsur lingkaran', 'Keliling lingkaran', 'Luas lingkaran', 'Sudut pusat dan keliling']
            },
            9: {
                1: ['Sifat bilangan berpangkat', 'Operasi bentuk akar', 'Penyederhanaan bentuk akar'],
                2: ['Bentuk umum persamaan kuadrat', 'Metode pemfaktoran', 'Rumus ABC', 'Diskriminan'],
                3: ['Grafik fungsi kuadrat', 'Titik puncak', 'Sumbu simetri', 'Nilai ekstrim']
            }
        },
        'ppkn': {
            7: {
                1: ['Jenis-jenis norma', 'Sumber norma', 'Sanksi norma', 'Contoh penerapan'],
                2: ['Sejarah perumusan', 'Tokoh perumus', 'Piagam Jakarta', 'Nilai-nilai luhur'],
                3: ['Bentuk kerjasama', 'Manfaat kerjasama', 'Toleransi', 'Gotong royong']
            },
            8: {
                1: ['Kedudukan Pancasila', 'Fungsi Pancasila', 'Penerapan nilai-nilai'],
                2: ['Sistematika UUD 1945', 'Perubahan UUD', 'Pokok pikiran'],
                3: ['Sistem pemerintahan', 'Lembaga negara', 'Pemilihan umum']
            },
            9: {
                1: ['Periodisasi Pancasila', 'Tantangan modern', 'Upaya mempertahankan'],
                2: ['Keberagaman Indonesia', 'Bhinneka Tunggal Ika', 'Strategi menjaga harmoni'],
                3: ['Pengertian bela negara', 'Bentuk-bentuk bela negara', 'Ancaman NKRI']
            }
        }
    };
    
    return topics[subject]?.[kelas]?.[bab] || ['Konsep dasar bab ini'];
}

function updateBabQuizScores(subject, kelas) {
    for (let bab = 1; bab <= 3; bab++) {
        const scoreElement = document.getElementById(`quiz-score-${subject}-${kelas}-${bab}`);
        const quizData = appData.quizBabScores?.[subject]?.[`kelas${kelas}`]?.[`bab${bab}`];
        
        if (scoreElement && quizData && quizData.score !== undefined) {
            scoreElement.textContent = `${quizData.score}/100`;
            scoreElement.style.color = quizData.score >= 60 ? 'var(--success)' : 'var(--danger)';
            
            const statusElement = document.getElementById(`quiz-status-${subject}-${kelas}-${bab}`);
            if (statusElement) {
                statusElement.classList.remove('passed', 'failed');
                if (quizData.score >= 60) {
                    statusElement.classList.add('passed');
                } else {
                    statusElement.classList.add('failed');
                }
            }
        } else if (scoreElement) {
            scoreElement.textContent = '-';
            scoreElement.style.color = 'var(--text-tertiary)';
        }
    }
}

// ===== QUIZ ENGINE =====
function loadBabQuiz(subject, kelas, bab) {
    const modal = document.getElementById('quiz-modal');
    const quizContainer = document.getElementById('quiz-container');
    const quizTitle = document.getElementById('quiz-title');
    
    const babTitles = {
        'matematika': {
            7: ['Bilangan Bulat', 'Pecahan', 'Himpunan'],
            8: ['Persamaan Linear Dua Variabel', 'Teorema Pythagoras', 'Lingkaran'],
            9: ['Perpangkatan dan Bentuk Akar', 'Persamaan Kuadrat', 'Fungsi Kuadrat']
        },
        'ppkn': {
            7: ['Norma dan Keadilan', 'Proses Perumusan Pancasila', 'Kerjasama'],
            8: ['Pancasila sebagai Dasar Negara', 'UUD 1945', 'Kedaulatan Rakyat'],
            9: ['Dinamika Pancasila', 'Harmoni Keberagaman', 'Bela Negara']
        }
    };
    
    const title = babTitles[subject]?.[kelas]?.[bab-1] || `Bab ${bab}`;
    quizTitle.textContent = `Kuis ${subject.toUpperCase()} Kelas ${kelas} - ${title}`;
    
    const questions = getBabQuizQuestions(subject, kelas, bab);
    
    let html = `
        <div class="quiz-instructions">
            <p><i class="fas fa-info-circle"></i> Kuis ini terdiri dari ${questions.length} soal pilihan ganda. Waktu pengerjaan 10 menit.</p>
            <div class="quiz-stats">
                <span><i class="fas fa-clock"></i> Waktu: <span id="time-left">10:00</span></span>
                <span><i class="fas fa-question-circle"></i> Soal: <span id="current-question">1</span>/${questions.length}</span>
            </div>
        </div>
        
        <div class="quiz-progress">
            <div class="progress-bar">
                <div class="progress-fill" id="quiz-progress-bar" style="width: 0%"></div>
            </div>
        </div>
        
        <div id="question-container">
            <!-- Questions will be loaded here -->
        </div>
        
        <div class="quiz-navigation">
            <button class="btn-outline" id="prev-question" onclick="prevQuestion()">
                <i class="fas fa-chevron-left"></i> Sebelumnya
            </button>
            <button class="btn-primary" id="next-question" onclick="nextQuestion()">
                Selanjutnya <i class="fas fa-chevron-right"></i>
            </button>
            <button class="btn-success" id="submit-quiz" onclick="submitBabQuiz('${subject}', ${kelas}, ${bab})" style="display: none;">
                <i class="fas fa-paper-plane"></i> Kumpulkan
            </button>
        </div>
    `;
    
    quizContainer.innerHTML = html;
    
    initializeBabQuiz(questions, subject, kelas, bab);
}

function getBabQuizQuestions(subject, kelas, bab) {
    const questionBank = {
        'matematika': {
            7: {
                1: [
                    {
                        question: "Hasil dari 15 + (-8) - 3 adalah...",
                        options: ["10", "4", "-4", "20"],
                        answer: 1,
                        explanation: "15 + (-8) - 3 = 15 - 8 - 3 = 4"
                    },
                    {
                        question: "Hasil dari (-6) × 4 + 12 adalah...",
                        options: ["12", "-12", "36", "-36"],
                        answer: 1,
                        explanation: "(-6) × 4 + 12 = -24 + 12 = -12"
                    },
                    {
                        question: "Manakah pernyataan yang benar tentang bilangan bulat?",
                        options: [
                            "Positif × Negatif = Positif",
                            "Negatif × Negatif = Negatif", 
                            "Positif + Negatif selalu Positif",
                            "Negatif + Negatif = Negatif"
                        ],
                        answer: 3,
                        explanation: "Negatif + Negatif selalu menghasilkan Negatif"
                    },
                    {
                        question: "Hasil dari 25 ÷ (-5) adalah...",
                        options: ["5", "-5", "20", "-20"],
                        answer: 1,
                        explanation: "Positif dibagi Negatif = Negatif"
                    },
                    {
                        question: "Berapakah hasil dari -18 + 7 - (-3)?",
                        options: ["-8", "8", "-28", "28"],
                        answer: 0,
                        explanation: "-18 + 7 - (-3) = -18 + 7 + 3 = -8"
                    }
                ],
                2: [
                    {
                        question: "Hasil dari 1/2 + 1/4 adalah...",
                        options: ["1/6", "2/6", "3/4", "2/8"],
                        answer: 2,
                        explanation: "1/2 + 1/4 = 2/4 + 1/4 = 3/4"
                    },
                    {
                        question: "Hasil dari 2/3 × 3/4 adalah...",
                        options: ["6/12", "1/2", "5/7", "2/7"],
                        answer: 1,
                        explanation: "2/3 × 3/4 = 6/12 = 1/2"
                    }
                ],
                3: [
                    {
                        question: "Himpunan bilangan asli kurang dari 5 adalah...",
                        options: ["{0,1,2,3,4}", "{1,2,3,4}", "{1,2,3,4,5}", "{0,1,2,3,4,5}"],
                        answer: 1,
                        explanation: "Bilangan asli dimulai dari 1"
                    }
                ]
            }
        },
        'ppkn': {
            7: {
                1: [
                    {
                        question: "Norma yang bersumber dari hati nurani adalah...",
                        options: ["Norma agama", "Norma kesusilaan", "Norma kesopanan", "Norma hukum"],
                        answer: 1,
                        explanation: "Norma kesusilaan bersumber dari hati nurani"
                    },
                    {
                        question: "Contoh norma agama adalah...",
                        options: ["Sholat", "Mengucapkan salam", "Membayar pajak", "Menghormati orang tua"],
                        answer: 0,
                        explanation: "Sholat adalah kewajiban dalam agama"
                    }
                ]
            }
        }
    };
    
    return questionBank[subject]?.[kelas]?.[bab] || getDefaultQuestions(subject, bab);
}

function getDefaultQuestions(subject, bab) {
    return [
        {
            question: `Pertanyaan 1 untuk ${subject} bab ${bab}`,
            options: ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
            answer: 0,
            explanation: "Penjelasan untuk jawaban yang benar"
        },
        {
            question: `Pertanyaan 2 untuk ${subject} bab ${bab}`,
            options: ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
            answer: 1,
            explanation: "Penjelasan untuk jawaban yang benar"
        }
    ];
}

function initializeBabQuiz(questions, subject, kelas, bab) {
    currentQuiz = {
        subject: subject,
        kelas: kelas,
        bab: bab,
        questions: questions,
        currentQuestionIndex: 0,
        userAnswers: new Array(questions.length).fill(null),
        startTime: new Date(),
        timer: null,
        timeLeft: 600
    };
    
    startQuizTimer();
    loadQuestion(currentQuiz.currentQuestionIndex);
    updateNavigationButtons();
}

function startQuizTimer() {
    const timeDisplay = document.getElementById('time-left');
    
    if (timeDisplay) {
        currentQuiz.timer = setInterval(() => {
            currentQuiz.timeLeft--;
            
            const minutes = Math.floor(currentQuiz.timeLeft / 60);
            const seconds = currentQuiz.timeLeft % 60;
            timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            if (currentQuiz.timeLeft <= 0) {
                clearInterval(currentQuiz.timer);
                autoSubmitQuiz();
            }
        }, 1000);
    }
}

function loadQuestion(index) {
    const questionContainer = document.getElementById('question-container');
    const question = currentQuiz.questions[index];
    
    let html = `
        <div class="quiz-question-card">
            <div class="question-number">
                <span>Soal ${index + 1}</span>
            </div>
            <h3 class="question-text">${question.question}</h3>
            
            <div class="options-container">
    `;
    
    question.options.forEach((option, optionIndex) => {
        const isSelected = currentQuiz.userAnswers[index] === optionIndex;
        html += `
            <div class="option-item ${isSelected ? 'selected' : ''}" onclick="selectOption(${optionIndex})">
                <div class="option-letter">${String.fromCharCode(65 + optionIndex)}</div>
                <div class="option-text">${option}</div>
                ${isSelected ? '<i class="fas fa-check-circle"></i>' : ''}
            </div>
        `;
    });
    
    html += `
            </div>
            
            ${currentQuiz.userAnswers[index] !== null ? `
                <div class="answer-feedback">
                    <div class="feedback-header">
                        <i class="fas fa-lightbulb"></i>
                        <span>Pembahasan</span>
                    </div>
                    <p>${question.explanation}</p>
                </div>
            ` : ''}
        </div>
    `;
    
    questionContainer.innerHTML = html;
    
    updateQuizProgress();
    updateQuestionCounter();
}

function selectOption(optionIndex) {
    currentQuiz.userAnswers[currentQuiz.currentQuestionIndex] = optionIndex;
    loadQuestion(currentQuiz.currentQuestionIndex);
    updateNavigationButtons();
}

function nextQuestion() {
    if (currentQuiz.currentQuestionIndex < currentQuiz.questions.length - 1) {
        currentQuiz.currentQuestionIndex++;
        loadQuestion(currentQuiz.currentQuestionIndex);
        updateNavigationButtons();
    }
}

function prevQuestion() {
    if (currentQuiz.currentQuestionIndex > 0) {
        currentQuiz.currentQuestionIndex--;
        loadQuestion(currentQuiz.currentQuestionIndex);
        updateNavigationButtons();
    }
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-question');
    const nextBtn = document.getElementById('next-question');
    const submitBtn = document.getElementById('submit-quiz');
    
    if (prevBtn) {
        prevBtn.style.display = currentQuiz.currentQuestionIndex > 0 ? 'block' : 'none';
    }
    
    if (nextBtn) {
        nextBtn.style.display = currentQuiz.currentQuestionIndex < currentQuiz.questions.length - 1 ? 'block' : 'none';
    }
    
    if (submitBtn) {
        const allAnswered = currentQuiz.userAnswers.every(answer => answer !== null);
        const isLastQuestion = currentQuiz.currentQuestionIndex === currentQuiz.questions.length - 1;
        submitBtn.style.display = (isLastQuestion && allAnswered) ? 'block' : 'none';
    }
}

function updateQuizProgress() {
    const progressBar = document.getElementById('quiz-progress-bar');
    if (progressBar) {
        const answeredCount = currentQuiz.userAnswers.filter(answer => answer !== null).length;
        const progress = (answeredCount / currentQuiz.questions.length) * 100;
        progressBar.style.width = `${progress}%`;
    }
}

function updateQuestionCounter() {
    const counter = document.getElementById('current-question');
    if (counter) {
        counter.textContent = currentQuiz.currentQuestionIndex + 1;
    }
}

function submitBabQuiz(subject, kelas, bab) {
    clearInterval(currentQuiz.timer);
    
    let correctCount = 0;
    currentQuiz.questions.forEach((question, index) => {
        if (currentQuiz.userAnswers[index] === question.answer) {
            correctCount++;
        }
    });
    
    const score = Math.round((correctCount / currentQuiz.questions.length) * 100);
    const passed = score >= 60;
    
    if (!appData.quizBabScores[subject]) {
        appData.quizBabScores[subject] = {};
    }
    if (!appData.quizBabScores[subject][`kelas${kelas}`]) {
        appData.quizBabScores[subject][`kelas${kelas}`] = {};
    }
    
    appData.quizBabScores[subject][`kelas${kelas}`][`bab${bab}`] = {
        score: score,
        date: new Date().toISOString().split('T')[0],
        passed: passed
    };
    
    saveData();
    
    showQuizResults(score, correctCount, currentQuiz.questions.length, passed);
    updateQuizScoreDisplay(subject, kelas, bab, score);
}

function autoSubmitQuiz() {
    submitBabQuiz(currentQuiz.subject, currentQuiz.kelas, currentQuiz.bab);
}

function showQuizResults(score, correctCount, totalQuestions, passed) {
    const quizContainer = document.getElementById('quiz-container');
    
    let html = `
        <div class="quiz-results">
            <div class="results-header ${passed ? 'passed' : 'failed'}">
                <i class="fas fa-${passed ? 'trophy' : 'graduation-cap'}"></i>
                <h2>${passed ? '🎉 Selamat!' : '📚 Ayo Coba Lagi!'}</h2>
            </div>
            
            <div class="results-score">
                <div class="score-circle ${passed ? 'passed' : 'failed'}" style="--score: ${score}%">
                    <span class="score-value">${score}</span>
                    <span class="score-label">Nilai</span>
                </div>
                
                <div class="score-details">
                    <div class="detail-item">
                        <span class="detail-label">Jawaban Benar</span>
                        <span class="detail-value">${correctCount}/${totalQuestions}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Status</span>
                        <span class="detail-value ${passed ? 'passed' : 'failed'}">${passed ? 'LULUS' : 'TIDAK LULUS'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Passing Grade</span>
                        <span class="detail-value">60</span>
                    </div>
                </div>
            </div>
            
            <div class="results-feedback">
                ${passed ? 
                    '<p><i class="fas fa-check-circle"></i> Kamu telah menguasai materi ini dengan baik!</p>' :
                    '<p><i class="fas fa-book"></i> Pelajari kembali materi untuk meningkatkan pemahaman.</p>'
                }
                <p>Review jawabanmu di bawah ini:</p>
            </div>
            
            <div class="answers-review">
    `;
    
    currentQuiz.questions.forEach((question, index) => {
        const userAnswer = currentQuiz.userAnswers[index];
        const isCorrect = userAnswer === question.answer;
        
        html += `
            <div class="review-item ${isCorrect ? 'correct' : 'incorrect'}">
                <div class="review-header">
                    <span class="review-number">Soal ${index + 1}</span>
                    <span class="review-status">
                        ${isCorrect ? 
                            '<i class="fas fa-check-circle"></i> Benar' : 
                            '<i class="fas fa-times-circle"></i> Salah'
                        }
                    </span>
                </div>
                <p class="review-question">${question.question}</p>
                <div class="review-answer">
                    <strong>Jawaban kamu:</strong> ${userAnswer !== null ? question.options[userAnswer] : 'Tidak dijawab'}
                </div>
                ${!isCorrect ? `
                    <div class="correct-answer">
                        <strong>Jawaban benar:</strong> ${question.options[question.answer]}
                    </div>
                ` : ''}
                <div class="explanation">
                    <strong>Pembahasan:</strong> ${question.explanation}
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
            
            <div class="results-actions">
                <button class="btn-primary" onclick="closeQuizModal()">
                    <i class="fas fa-check"></i> Tutup
                </button>
                <button class="btn-outline" onclick="retryBabQuiz('${currentQuiz.subject}', ${currentQuiz.kelas}, ${currentQuiz.bab})">
                    <i class="fas fa-redo"></i> Coba Lagi
                </button>
            </div>
        </div>
    `;
    
    quizContainer.innerHTML = html;
}

function retryBabQuiz(subject, kelas, bab) {
    closeQuizModal();
    setTimeout(() => {
        startBabQuiz(subject, kelas, bab);
    }, 300);
}

function updateQuizScoreDisplay(subject, kelas, bab, score) {
    const scoreElement = document.getElementById(`quiz-score-${subject}-${kelas}-${bab}`);
    if (scoreElement) {
        scoreElement.textContent = `${score}/100`;
        scoreElement.style.color = score >= 60 ? 'var(--success)' : 'var(--danger)';
        
        const statusElement = document.getElementById(`quiz-status-${subject}-${kelas}-${bab}`);
        if (statusElement) {
            statusElement.classList.remove('passed', 'failed');
            statusElement.classList.add(score >= 60 ? 'passed' : 'failed');
        }
    }
}

function closeQuizModal() {
    const modal = document.getElementById('quiz-modal');
    if (modal) {
        modal.classList.remove('show');
    }
    
    if (currentQuiz.timer) {
        clearInterval(currentQuiz.timer);
    }
}

// ===== HELPER FUNCTIONS =====
function showToast(message, type = 'info') {
    document.querySelectorAll('.toast').forEach(toast => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    });
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas fa-${getToastIcon(type)}"></i>
        </div>
        <div class="toast-content">${message}</div>
        <button class="toast-close">&times;</button>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    const timeout = setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 5000);
    
    toast.querySelector('.toast-close').onclick = () => {
        clearTimeout(timeout);
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) {
                document.body.removeChild(toast);
            }
        }, 300);
    };
}

function getToastIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function checkStudyStreak() {
    const today = new Date().toDateString();
    
    if (!appData.lastStudyDate) {
        appData.lastStudyDate = today;
        appData.streakDays = 1;
        saveData();
        return;
    }
    
    if (appData.lastStudyDate === today) return;
    
    const lastDate = new Date(appData.lastStudyDate);
    const currentDate = new Date(today);
    const diffTime = Math.abs(currentDate - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
        appData.streakDays++;
        showStreakNotification(appData.streakDays);
    } else if (diffDays > 1) {
        if (appData.streakDays > 1) {
            showToast(`Streak ${appData.streakDays} hari terputus!`, 'warning');
        }
        appData.streakDays = 1;
    }
    
    appData.lastStudyDate = today;
    saveData();
    updateStreakDisplay();
}

function showStreakNotification(streakDays) {
    if (streakDays === 1) return;
    
    const messages = {
        3: "🔥 Streak 3 hari! Pertahankan!",
        7: "🎉 Streak 1 minggu! Luar biasa!",
        14: "🚀 Streak 2 minggu! Kamu hebat!",
        30: "🏆 Streak 1 bulan! Legenda!"
    };
    
    if (messages[streakDays]) {
        showToast(messages[streakDays], 'success');
    } else if (streakDays % 5 === 0) {
        showToast(`Streak ${streakDays} hari! Teruskan!`, 'info');
    }
}

function checkAchievements() {
    const achievements = getAchievementDefinitions();
    const unlocked = [];
    
    achievements.forEach(achievement => {
        if (!appData.achievements.includes(achievement.id) && achievement.condition()) {
            appData.achievements.push(achievement.id);
            unlocked.push(achievement);
        }
    });
    
    if (unlocked.length > 0) {
        showAchievementNotification(unlocked);
        saveData();
    }
}

function getAchievementDefinitions() {
    return [
        {
            id: 'pemula',
            title: 'Pemula',
            description: 'Selesaikan 1 materi pertama',
            icon: '🥚',
            condition: () => {
                let totalLessons = 0;
                Object.keys(appData.completedLessons).forEach(subject => {
                    totalLessons += appData.completedLessons[subject][`kelas${appData.currentClass}`].length;
                });
                return totalLessons >= 1;
            }
        },
        {
            id: 'rajin',
            title: 'Rajin Belajar',
            description: 'Selesaikan 10 materi',
            icon: '📚',
            condition: () => {
                let totalLessons = 0;
                Object.keys(appData.completedLessons).forEach(subject => {
                    totalLessons += appData.completedLessons[subject][`kelas${appData.currentClass}`].length;
                });
                return totalLessons >= 10;
            }
        }
    ];
}

function showAchievementNotification(achievements) {
    achievements.forEach((achievement, index) => {
        setTimeout(() => {
            const notification = document.createElement('div');
            notification.className = 'achievement-notification';
            notification.innerHTML = `
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-content">
                    <h4>🏆 Achievement Unlocked!</h4>
                    <h3>${achievement.title}</h3>
                    <p>${achievement.description}</p>
                </div>
                <button class="close-achievement">&times;</button>
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('show');
            }, 10);
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 5000);
            
            notification.querySelector('.close-achievement').onclick = () => {
                notification.classList.remove('show');
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            };
            
        }, index * 500);
    });
}

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        
        switch(e.key.toLowerCase()) {
            case '1':
                if (e.ctrlKey) {
                    e.preventDefault();
                    window.location.href = 'index.html';
                }
                break;
                
            case '2':
                if (e.ctrlKey) {
                    e.preventDefault();
                    window.location.href = 'matematika.html';
                }
                break;
                
            case '3':
                if (e.ctrlKey) {
                    e.preventDefault();
                    window.location.href = 'ppkn.html';
                }
                break;
                
            case '4':
                if (e.ctrlKey) {
                    e.preventDefault();
                    window.location.href = 'profile.html';
                }
                break;
                
            case 'n':
                if (e.ctrlKey) {
                    e.preventDefault();
                    const notificationBtn = document.getElementById('notification-btn');
                    if (notificationBtn) notificationBtn.click();
                }
                break;
                
            case 't':
                if (e.ctrlKey) {
                    e.preventDefault();
                    const themeToggle = document.getElementById('theme-toggle');
                    if (themeToggle) themeToggle.click();
                }
                break;
                
            case 'escape':
                closeAllModals();
                break;
        }
    });
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('show');
    });
}

function updateNotifications() {
    console.log('Checking for new notifications...');
}

function updateClassCards() {
    console.log('Updating class cards...');
}

function filterCourses(filter) {
    const courseCards = document.querySelectorAll('.course-card');
    const filterValue = filter === 'all' ? filter : filter.replace('kelas-', '');
    
    courseCards.forEach(card => {
        const classData = card.dataset.class;
        const shouldShow = filter === 'all' || classData.includes(filterValue);
        
        if (shouldShow) {
            card.style.display = 'block';
            setTimeout(() => {
                card.classList.add('visible');
            }, 100);
        } else {
            card.classList.remove('visible');
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
    
    const visibleCount = document.querySelectorAll('.course-card.visible').length;
    updateCourseCounter(visibleCount);
}

function updateCourseCounter(count) {
    let counter = document.getElementById('course-counter');
    if (!counter) {
        counter = document.createElement('div');
        counter.id = 'course-counter';
        counter.className = 'course-counter';
        document.querySelector('.courses-section .section-header').appendChild(counter);
    }
    
    const total = document.querySelectorAll('.course-card').length;
    counter.textContent = `${count} dari ${total} mata pelajaran`;
    counter.classList.add('updated');
    
    setTimeout(() => counter.classList.remove('updated'), 500);
}

function updateLeaderboard(period) {
    const leaderboardList = document.querySelector('.leaderboard-list');
    if (!leaderboardList) return;
    
    leaderboardList.innerHTML = `
        <div class="loading-state">
            <div class="spinner"></div>
            <p>Memuat data peringkat...</p>
        </div>
    `;
    
    setTimeout(() => {
        const leaderboardData = getLeaderboardData(period);
        renderLeaderboard(leaderboardData, leaderboardList);
    }, 800);
}

function getLeaderboardData(period) {
    return [
        { id: 1, name: 'Siti Nurhaliza', class: '9A', avatar: 'S', points: 3120, games: 45, rank: 1, isCurrentUser: false },
        { id: 2, name: 'Budi Santoso', class: '8B', avatar: 'B', points: 2870, games: 38, rank: 2, isCurrentUser: false },
        { id: 3, name: 'Ahmad Rizki', class: '7C', avatar: 'A', points: 2650, games: 42, rank: 3, isCurrentUser: false },
        { id: 4, name: 'Andi Wijaya', class: '9A', avatar: 'A', points: 2450, games: 35, rank: 4, isCurrentUser: false },
        { id: 5, name: 'Rina Agustina', class: '8C', avatar: 'R', points: 2300, games: 31, rank: 5, isCurrentUser: false },
        { id: 6, name: 'Dedi Kurniawan', class: '7B', avatar: 'D', points: 2150, games: 28, rank: 6, isCurrentUser: false },
        { id: 7, name: 'Maya Sari', class: '9B', avatar: 'M', points: 2000, games: 25, rank: 7, isCurrentUser: false },
        { id: 8, name: 'Fajar Nugroho', class: '8A', avatar: 'F', points: 1850, games: 28, rank: 8, isCurrentUser: true }
    ];
}

function renderLeaderboard(data, container) {
    let html = '';
    
    data.forEach(student => {
        const isYou = student.isCurrentUser;
        
        html += `
            <div class="leaderboard-item ${isYou ? 'you' : ''}" data-id="${student.id}">
                <div class="rank ${student.rank <= 3 ? 'top-rank' : ''}">
                    ${student.rank}
                </div>
                <div class="student-info">
                    <div class="student-avatar ${isYou ? 'current-user' : ''}">
                        ${student.avatar}
                        ${student.rank === 1 ? '<i class="crown fas fa-crown"></i>' : ''}
                    </div>
                    <div class="student-details">
                        <h4>${student.name} ${isYou ? '<span class="you-badge">(Kamu)</span>' : ''}</h4>
                        <p class="student-class">${student.class} • ${student.games} game dimainkan</p>
                        <div class="student-stats">
                            <span class="win-rate">${Math.floor(Math.random() * 30) + 70}% win rate</span>
                            <span class="streak">${Math.floor(Math.random() * 10) + 1}🔥</span>
                        </div>
                    </div>
                </div>
                <div class="score">
                    <div class="score-value">${student.points}</div>
                    <div class="score-label">points</div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    setTimeout(() => {
        const items = container.querySelectorAll('.leaderboard-item');
        items.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
            item.classList.add('slide-in-right');
        });
    }, 100);
}

function initializeFunGames() {
    console.log('Initializing Fun Games page...');
}

function initializeProfile() {
    console.log('Initializing Profile page...');
    
    // Load profile data
    document.getElementById('profile-name').textContent = appData.profile.name;
    document.getElementById('profile-email').textContent = appData.profile.email;
    document.getElementById('user-class').textContent = appData.profile.kelas;
    document.getElementById('user-major').textContent = appData.profile.jurusan;
    
    // Setup tab functionality
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab button
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding tab content
            document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
    
    // Setup edit profile modal
    const editProfileBtn = document.getElementById('edit-profile-btn');
    const editProfileModal = document.getElementById('editProfileModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    
    if (editProfileBtn && editProfileModal) {
        editProfileBtn.addEventListener('click', function() {
            // Fill form with current data
            document.getElementById('editName').value = appData.profile.name;
            document.getElementById('editEmail').value = appData.profile.email;
            document.getElementById('editClass').value = appData.profile.kelas;
            document.getElementById('editMajor').value = appData.profile.jurusan;
            
            editProfileModal.classList.add('show');
        });
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            editProfileModal.classList.remove('show');
        });
    }
    
    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', function() {
            editProfileModal.classList.remove('show');
        });
    }
    
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', function() {
            // Save profile data
            appData.profile.name = document.getElementById('editName').value;
            appData.profile.email = document.getElementById('editEmail').value;
            appData.profile.kelas = document.getElementById('editClass').value;
            appData.profile.jurusan = document.getElementById('editMajor').value;
            
            // Update UI
            document.getElementById('profile-name').textContent = appData.profile.name;
            document.getElementById('profile-email').textContent = appData.profile.email;
            document.getElementById('user-class').textContent = appData.profile.kelas;
            document.getElementById('user-major').textContent = appData.profile.jurusan;
            
            // Save to localStorage
            saveData();
            
            // Close modal and show success message
            editProfileModal.classList.remove('show');
            showToast('Profil berhasil diperbarui', 'success');
        });
    }
    
    // Update profile progress and stats
    updateProfileStats();
}

function updateProfileStats() {
    // Calculate progress
    let totalProgress = 0;
    let completedLessons = 0;
    let lessonCount = 0;
    
    Object.keys(appData.progress).forEach(subject => {
        const progress = appData.progress[subject][`kelas${appData.currentClass}`] || 0;
        totalProgress += progress;
        
        const lessons = appData.completedLessons[subject][`kelas${appData.currentClass}`] || [];
        completedLessons += lessons.length;
        lessonCount += 3; // 3 bab per mapel
    });
    
    const avgProgress = Object.keys(appData.progress).length > 0 ? 
        Math.round(totalProgress / Object.keys(appData.progress).length) : 0;
    
    // Update progress ring
    const progressPercent = document.getElementById('progress-percent');
    const progressCircle = document.querySelector('.progress-ring-circle');
    
    if (progressPercent) {
        progressPercent.textContent = `${avgProgress}%`;
    }
    
    if (progressCircle) {
        const circumference = 2 * Math.PI * 52;
        const offset = circumference - (avgProgress / 100) * circumference;
        progressCircle.style.strokeDashoffset = offset;
    }
    
    // Update stats
    document.getElementById('completed-lessons').textContent = `${completedLessons}/${lessonCount}`;
    document.getElementById('avg-score').textContent = '0.0'; // Placeholder
    document.getElementById('study-hours').textContent = `${Math.floor(appData.studyTime / 60)} jam`;
    document.getElementById('streak-days').textContent = `${appData.streakDays} hari`;
    
    // Update subject-specific stats
    const mathProgress = appData.progress.matematika[`kelas${appData.currentClass}`] || 0;
    const ppknProgress = appData.progress.ppkn[`kelas${appData.currentClass}`] || 0;
    
    document.getElementById('math-progress').textContent = `${mathProgress}%`;
    document.getElementById('ppkn-progress').textContent = `${ppknProgress}%`;
    
    const mathFill = document.querySelector('.math-fill');
    const ppknFill = document.querySelector('.ppkn-fill');
    
    if (mathFill) mathFill.style.width = `${mathProgress}%`;
    if (ppknFill) ppknFill.style.width = `${ppknProgress}%`;
    
    const mathCompleted = (appData.completedLessons.matematika[`kelas${appData.currentClass}`] || []).length;
    const ppknCompleted = (appData.completedLessons.ppkn[`kelas${appData.currentClass}`] || []).length;
    
    document.getElementById('math-completed').textContent = `${mathCompleted}/3 materi`;
    document.getElementById('ppkn-completed').textContent = `${ppknCompleted}/3 materi`;
    
    document.getElementById('math-materials').textContent = `${mathCompleted}/3`;
    document.getElementById('ppkn-materials').textContent = `${ppknCompleted}/3`;
    
    // Update course cards in profile
    document.querySelectorAll('.math-fill').forEach(fill => {
        fill.style.width = `${mathProgress}%`;
    });
    
    document.querySelectorAll('.ppkn-fill').forEach(fill => {
        fill.style.width = `${ppknProgress}%`;
    });
    
    document.querySelectorAll('.progress-text').forEach(text => {
        if (text.textContent.includes('Selesai')) {
            const subject = text.closest('.course-card').classList.contains('math') ? 'matematika' : 'ppkn';
            const progress = appData.progress[subject][`kelas${appData.currentClass}`] || 0;
            text.textContent = `${progress}% Selesai`;
        }
    });
}

// ===== ENSURE PPKN APPEARS IN ALL MENUS =====
function ensurePPKnInMenus() {
    // Check if PPKn is in the mega menu
    const ppknItem = document.querySelector('.subject-item.ppkn');
    if (!ppknItem) {
        console.log('⚠️ PPKn not found in mega menu, adding...');
        // Add PPKn to the menu if missing
        const subjectColumns = document.querySelectorAll('.subject-column');
        if (subjectColumns.length >= 2) {
            const secondColumn = subjectColumns[1];
            const progress = appData.progress.ppkn?.[`kelas${appData.currentClass}`] || 0;
            const ppknHTML = `
                <a href="ppkn.html" class="subject-item ppkn">
                    <i class="fas fa-landmark"></i>
                    <div class="subject-info">
                        <span class="subject-name">PPKn</span>
                        <div class="subject-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" id="nav-ppkn-progress" style="width: ${progress}%"></div>
                            </div>
                            <span class="progress-text" id="nav-ppkn-percent">${progress}%</span>
                        </div>
                    </div>
                </a>
            `;
            secondColumn.insertAdjacentHTML('afterbegin', ppknHTML);
        }
    }
    
    // Check if PPKn is in course grid
    const ppknCourse = document.querySelector('.course-card[data-course="ppkn"]');
    if (!ppknCourse) {
        console.log('⚠️ PPKn course card not found, adding...');
        const coursesGrid = document.querySelector('.courses-grid');
        if (coursesGrid) {
            const progress = appData.progress.ppkn?.[`kelas${appData.currentClass}`] || 0;
            const ppknCourseHTML = `
                <div class="course-card glass" data-course="ppkn" data-class="7,8,9">
                    <div class="course-header ppkn-gradient">
                        <div class="course-icon">
                            <i class="fas fa-landmark"></i>
                        </div>
                        <div class="course-badge">
                            <span class="badge">Wajib</span>
                        </div>
                    </div>
                    <div class="course-body">
                        <h3 class="course-title">PPKn SMP</h3>
                        <p class="course-description">Pendidikan Pancasila dan Kewarganegaraan untuk SMP</p>
                        <div class="course-levels">
                            <span class="level-badge kelas-7">Kelas 7</span>
                            <span class="level-badge kelas-8">Kelas 8</span>
                            <span class="level-badge kelas-9">Kelas 9</span>
                        </div>
                        <div class="course-meta">
                            <span><i class="fas fa-book"></i> 12 Modul</span>
                            <span><i class="fas fa-clock"></i> 25 Jam</span>
                            <span><i class="fas fa-users"></i> 1.8k Siswa</span>
                        </div>
                        <div class="progress-container">
                            <div class="progress-info">
                                <span>Progress</span>
                                <span id="ppkn-progress-text">${progress}%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" id="ppkn-progress" style="width: ${progress}%"></div>
                            </div>
                        </div>
                    </div>
                    <div class="course-footer">
                        <a href="ppkn.html" class="btn-course">
                            <i class="fas fa-play-circle"></i> Mulai Belajar
                        </a>
                        <div class="course-rating">
                            <i class="fas fa-star"></i> 4.7
                        </div>
                    </div>
                </div>
            `;
            coursesGrid.insertAdjacentHTML('beforeend', ppknCourseHTML);
        }
    }
}

// ===== GLOBAL EXPORTS =====
window.showAllSubjects = function() {
    const modal = document.getElementById('all-subjects-modal');
    const grid = document.getElementById('all-subjects-grid');
    
    if (!modal || !grid) return;
    
    const allSubjects = [
        { name: 'Matematika', icon: 'calculator', color: 'math' },
        { name: 'PPKn', icon: 'landmark', color: 'ppkn' }
    ];
    
    let html = '';
    allSubjects.forEach(subject => {
        const subjectKey = subject.name.toLowerCase();
        const progress = appData.progress[subjectKey]?.[`kelas${appData.currentClass}`] || 0;
        
        html += `
            <a href="${subjectKey}.html" class="subject-card">
                <i class="fas fa-${subject.icon}" style="color: var(--${subject.color})"></i>
                <h4>${subject.name}</h4>
                <div class="subject-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progress}%; background: var(--${subject.color})"></div>
                    </div>
                    <span class="progress-text">${progress}%</span>
                </div>
            </a>
        `;
    });
    
    grid.innerHTML = html;
    modal.classList.add('show');
};

window.closeAllSubjects = function() {
    const modal = document.getElementById('all-subjects-modal');
    if (modal) {
        modal.classList.remove('show');
    }
};

// ===== NOTIFICATION SYSTEM - FIXED SIZE =====
function loadNotifications() {
    const notificationList = document.getElementById('notification-list');
    if (!notificationList) return;
    
    const notifications = [
        { id: 1, title: '🎮 Quiz Master!', message: 'Kamu mendapat skor tertinggi di Quiz Battle', time: 'Baru saja', read: false },
        { id: 2, title: '🏆 Tantangan Baru', message: 'Lawan Siti Nurhaliza di Memory Match', time: '10 menit lalu', read: false },
        { id: 3, title: '📈 Level Naik!', message: 'Kamu naik ke peringkat 15 besar', time: '1 jam lalu', read: true }
    ];
    
    let html = '';
    notifications.forEach(notif => {
        html += `
            <div class="notification-item ${notif.read ? '' : 'new'}" data-id="${notif.id}">
                <div class="notification-icon">
                    <i class="fas fa-bell"></i>
                </div>
                <div class="notification-content">
                    <h4>${notif.title}</h4>
                    <p>${notif.message}</p>
                    <span class="notification-time">${notif.time}</span>
                </div>
            </div>
        `;
    });
    
    notificationList.innerHTML = html;
    
    // Update badge count
    const unreadCount = notifications.filter(n => !n.read).length;
    updateNotificationBadge(unreadCount);
}

// ===== EXPOSE FUNCTIONS GLOBALLY =====
window.toggleBab = toggleBab;
window.switchClass = switchClass;
window.switchTab = switchTab;
window.markAsComplete = markAsComplete;
window.startBabQuiz = startBabQuiz;
window.showQuizDetails = showQuizDetails;
window.closeQuizDetail = closeQuizDetail;
window.closeQuizModal = closeQuizModal;
window.selectOption = selectOption;
window.prevQuestion = prevQuestion;
window.nextQuestion = nextQuestion;
window.submitBabQuiz = submitBabQuiz;
window.retryBabQuiz = retryBabQuiz;
window.closeAllSubjects = closeAllSubjects;

console.log('🚀 EduNusantara SMP Platform Ready - Simplified for 2 Subjects (MTK & PPKN)!');