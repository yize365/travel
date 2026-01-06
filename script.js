

function addCustomAlertHTML() {
    const alertHTML = `
        <div class="alert-overlay" id="alertOverlay"></div>
        <div class="custom-alert" id="customAlert">
            <div class="alert-content">
                <div class="alert-icon" id="alertIcon">
                    <i class="fas fa-info-circle"></i>
                </div>
                <p class="alert-message" id="alertMessage"></p>
            </div>
            <div class="alert-actions">
                <button class="alert-btn" id="alertBtn">确定</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', alertHTML);
}

function initCustomAlert() {
    addCustomAlertHTML();
    
    const alertOverlay = document.getElementById('alertOverlay');
    const customAlert = document.getElementById('customAlert');
    const alertBtn = document.getElementById('alertBtn');
    
    function closeAlert() {
        customAlert.classList.remove('active');
        customAlert.classList.add('inactive');
        alertOverlay.classList.remove('active');
        
        setTimeout(() => {
            customAlert.classList.remove('inactive');
        }, 300);
    }
    
    alertBtn.addEventListener('click', closeAlert);
    
    alertOverlay.addEventListener('click', closeAlert);
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && customAlert.classList.contains('active')) {
            closeAlert();
        }
    });
}

function showAlert(message, icon = 'info-circle') {
    const alertOverlay = document.getElementById('alertOverlay');
    const customAlert = document.getElementById('customAlert');
    const alertMessage = document.getElementById('alertMessage');
    const alertIcon = document.getElementById('alertIcon');
    
    alertMessage.textContent = message;
    alertIcon.innerHTML = `<i class="fas fa-${icon}"></i>`;
    
    alertOverlay.classList.add('active');
    customAlert.classList.add('active');
}

const questions = [
    {
        id: 1,
        text: "1. 出发前准备行李，你会？",
        options: [
            { letter: "A", text: "特意带香薰、氛围感小灯等'提升旅行浪漫感'的物品", type: "A" },
            { letter: "B", text: "只带精简的必需品（防晒、应急工具），轻装出发", type: "B" },
            { letter: "C", text: "塞一本喜欢的书/笔记本，方便旅行中记录", type: "C" },
            { letter: "D", text: "多带几份小零食/伴手礼，准备和同行的人分享", type: "D" }
        ]
    },
    {
        id: 2,
        text: "2. 选旅行交通方式，你更倾向？",
        options: [
            { letter: "A", text: "慢节奏的观光列车（能沿途看风景、拍氛围感照片）", type: "A" },
            { letter: "B", text: "自驾/骑行（灵活掌控路线，随时探索小众地点）", type: "B" },
            { letter: "C", text: "复古绿皮火车（感受慢悠悠的旅行氛围，适合发呆）", type: "C" },
            { letter: "D", text: "结伴拼车/跟小团（能认识同行的陌生朋友）", type: "D" }
        ]
    },
    {
        id: 3,
        text: "3. 到达目的地后，你的第一站是？",
        options: [
            { letter: "A", text: "提前查好的'标志性浪漫景点'（比如海边悬崖、山顶日落点）", type: "A" },
            { letter: "B", text: "本地攻略里的'小众徒步路线'（人少、能体验野趣）", type: "B" },
            { letter: "C", text: "老街区/老巷弄（逛当地小店、看烟火气生活）", type: "C" },
            { letter: "D", text: "热门打卡地（人多但热闹，方便和陌生人搭话）", type: "D" }
        ]
    },
    {
        id: 4,
        text: "4. 旅行中遇到陌生游客求助（比如借充电宝），你会？",
        options: [
            { letter: "A", text: "不仅帮忙，还主动分享自己的旅行拍照小技巧", type: "A" },
            { letter: "B", text: "快速帮对方解决问题，然后继续自己的行程", type: "B" },
            { letter: "C", text: "温和协助，顺便聊两句对方的旅行计划", type: "C" },
            { letter: "D", text: "帮忙后邀请对方加入自己的小团队，一起逛", type: "D" }
        ]
    },
    {
        id: 5,
        text: "5. 旅行时选餐厅，你优先考虑？",
        options: [
            { letter: "A", text: "靠窗/能看风景的位置（吃什么不重要，氛围要到位）", type: "A" },
            { letter: "B", text: "藏在巷子里的本地特色小吃摊（味道地道、够'野'）", type: "B" },
            { letter: "C", text: "有格调的独立咖啡馆/文创餐厅（装修有设计感）", type: "C" },
            { letter: "D", text: "热闹的美食街大排档（能和邻桌一起拼菜、聊天）", type: "D" }
        ]
    },
    {
        id: 6,
        text: "6. 旅行中突然下雨，你会怎么应对？",
        options: [
            { letter: "A", text: "找个有屋檐的地方坐下，拍'雨中氛围感'照片", type: "A" },
            { letter: "B", text: "穿好雨具继续逛，觉得'雨中的景点更有野趣'", type: "B" },
            { letter: "C", text: "躲进附近的书店/老茶馆，边避雨边看当地文化", type: "C" },
            { letter: "D", text: "主动和身边的陌生人拼伞，顺便聊彼此的旅行故事", type: "D" }
        ]
    },
    {
        id: 7,
        text: "7. 选旅行住宿，你更偏好？",
        options: [
            { letter: "A", text: "海景/山景民宿（有大窗户，能躺着看风景）", type: "A" },
            { letter: "B", text: "郊外露营地（搭帐篷、看星空，贴近自然）", type: "B" },
            { letter: "C", text: "古镇里的老客栈（木质装修、有本地生活气息）", type: "C" },
            { letter: "D", text: "青旅多人间（能和来自各地的游客聊天、组队）", type: "D" }
        ]
    },
    {
        id: 8,
        text: "8. 旅行中发现计划外的小众景点，你会？",
        options: [
            { letter: "A", text: "放下原计划，随心停留到日落（觉得'偶遇的浪漫最难得'）", type: "A" },
            { letter: "B", text: "立刻深入探索（甚至想走没开发的小路）", type: "B" },
            { letter: "C", text: "慢慢逛、拍细节照片，记录在笔记本里", type: "C" },
            { letter: "D", text: "叫上同行的人/附近游客，一起组队去打卡", type: "D" }
        ]
    },
    {
        id: 9,
        text: "9. 旅行结束前，你会给朋友带什么伴手礼？",
        options: [
            { letter: "A", text: "印有当地风景的明信片，手写浪漫祝福语", type: "A" },
            { letter: "B", text: "本地户外相关的纪念品（比如登山扣、户外徽章）", type: "B" },
            { letter: "C", text: "手作书签/本地作家的书（有文化气息）", type: "C" },
            { letter: "D", text: "大包装的本地零食（方便朋友分享给身边人）", type: "D" }
        ]
    },
    {
        id: 10,
        text: "10. 旅行后分享体验，你会？",
        options: [
            { letter: "A", text: "发朋友圈配长段文艺文案+氛围感照片（突出'旅行的浪漫感'）", type: "A" },
            { letter: "B", text: "剪一条vlog，重点拍自己探索小众路线的过程", type: "B" },
            { letter: "C", text: "写一篇旅行随笔/手账，分享细节感受", type: "C" },
            { letter: "D", text: "发九宫格合照+@同行的人，配热闹的文案", type: "D" }
        ]
    }
];

const resultData = {
    "A": {
        type: "理想主义者",
        tag: "浪漫感知者",
        description: "你把旅行当成'收集浪漫'的过程，更在意氛围、仪式感，容易被风景里的温柔细节打动。",
        extension: "生活中你内心柔软，向往美好，习惯用细腻的视角感知世界。富有想象力和创造力，常常能发现生活中被他人忽略的美好。在压力下，你倾向于寻找美的慰藉。",
        strengths: [
            "敏锐的审美感知力",
            "强大的共情能力",
            "对细节的高度敏感",
            "善于创造美好体验",
            "富有诗意的生活态度"
        ],
        travelSuggestions: [
            "尝试'随机旅行'：不带攻略，跟随感觉走",
            "在旅行中安排专门的'浪漫时刻'，比如看日出日落",
            "用照片、手账记录旅途中的美好细节",
            "尝试与当地艺术家或手工艺人交流"
        ],
        destinations: "希腊圣托里尼、意大利托斯卡纳、日本京都、法国普罗旺斯、云南大理",
        activities: "观星、摄影、泡温泉、参观艺术馆、住特色民宿",
        travelStyle: "慢旅行、深度体验、注重氛围和仪式感",
        icon: "fa-heart",
        color: "#FF6B6B"
    },
    "B": {
        type: "探险家",
        tag: "未知挑战者",
        description: "你把旅行当成'解锁新地图'的冒险，偏爱小众、有挑战性的路线，享受征服未知的成就感。",
        extension: "生活中你热爱挑战、行动力强，不喜欢按部就班的节奏。具有开拓精神和解决问题的能力，面对困难时往往越挫越勇。你享受突破自我的过程。",
        strengths: [
            "出色的适应能力",
            "强大的决策力",
            "勇敢面对未知",
            "优秀的身体素质",
            "快速学习新技能"
        ],
        travelSuggestions: [
            "提前做好安全准备，但保持行程的灵活性",
            "尝试学习一些户外生存技能",
            "在冒险中适当放慢脚步，发现细节之美",
            "记录冒险经历，制作旅行纪录片"
        ],
        destinations: "冰岛、新西兰南岛、西藏阿里、秘鲁马丘比丘、坦桑尼亚塞伦盖蒂",
        activities: "徒步、攀岩、潜水、自驾探险、露营",
        travelStyle: "探险式旅行、追求刺激、注重个人挑战",
        icon: "fa-mountain",
        color: "#4ECDC4"
    },
    "C": {
        type: "文艺青年",
        tag: "细节记录者",
        description: "你把旅行当成'感受生活肌理'的过程，偏爱老街区、慢节奏，习惯用文字/照片记录细碎的美好。",
        extension: "生活中你细腻敏感，喜欢有质感的事物，注重精神世界的满足。具有深刻的思考能力和观察力，往往能从平凡中发现不平凡。你重视内心的平静和成长。",
        strengths: [
            "深刻的观察力",
            "优秀的表达能力",
            "丰富的内心世界",
            "对文化的敏感度",
            "持续学习的能力"
        ],
        travelSuggestions: [
            "尝试和同频的旅伴一起旅行，分享感受",
            "参加当地的文化体验活动",
            "用日记或手账深度记录旅行",
            "拜访当地的独立书店、咖啡馆"
        ],
        destinations: "葡萄牙里斯本、捷克布拉格、台湾台南、云南丽江、意大利佛罗伦萨",
        activities: "逛博物馆、喝咖啡、写生、逛市集、参加手作工作坊",
        travelStyle: "文化深度游、慢生活体验、注重学习和记录",
        icon: "fa-book-open",
        color: "#FFD166"
    },
    "D": {
        type: "社交达人",
        tag: "氛围连接者",
        description: "你把旅行当成'认识世界的社交场'，偏爱热闹、能组队的场景，擅长和陌生人快速熟络。",
        extension: "生活中你活力满满，是圈子里的'粘合剂'，能轻松带动氛围。具有出色的社交智慧和沟通能力，善于建立和维护人际关系。你从与他人的互动中获得能量。",
        strengths: [
            "出色的沟通能力",
            "强大的社交智慧",
            "团队协作精神",
            "积极的能量场",
            "快速建立信任"
        ],
        travelSuggestions: [
            "适当安排独处时间，平衡社交与自我",
            "尝试做旅行团的'氛围担当'",
            "组织主题旅行，比如美食之旅、摄影之旅",
            "在旅行中练习跨文化交流"
        ],
        destinations: "泰国曼谷、西班牙巴塞罗那、四川成都、美国纽约、越南胡志明市",
        activities: "参加当地节庆、美食探索、社交活动、集体游戏、KTV",
        travelStyle: "社交式旅行、注重互动、喜欢热闹氛围",
        icon: "fa-users",
        color: "#06D6A0"
    }
};

function md5(input) {
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
        const char = input.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(16);
}

document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1);
    
    if (page === 'index.html' || page === '') {
        initAuthPage();
    } else if (page === 'test.html') {
        initTestPage();
    } else if (page === 'result.html') {
        initResultPage();
    }
});

function initAuthPage() {
    initCustomAlert();
    
    const inviteCodeInput = document.getElementById('inviteCode');
    const startTestBtn = document.getElementById('startTest');
    const errorMessage = document.getElementById('errorMessage');
    const requestCodeLink = document.getElementById('requestCode');
    const requestModal = document.getElementById('requestModal');
    const closeModalBtn = document.querySelector('.close-modal');
    
    inviteCodeInput.focus();
    
    function validateInviteCode() {
        const inputCode = inviteCodeInput.value.trim();
        
        if (!inputCode) {
            errorMessage.textContent = "请输入邀请码";
            errorMessage.style.color = "#E74C3C";
            return false;
        }
        
        const decodeInviteCode = function() {
            const b64 = "dHJhdmVsMjAyNA==";
            let decoded = atob(b64);
            
            decoded = decoded.split('').reverse().join('');
            decoded = decoded.split('').reverse().join('');
            
            return decoded;
        };
        
        if (inputCode === decodeInviteCode()) {
            return true;
        } else {
            errorMessage.textContent = "邀请码不正确，请重新输入";
            errorMessage.style.color = "#E74C3C";
            return false;
        }
    }
    
    startTestBtn.addEventListener('click', function() {
        if (validateInviteCode()) {
            startTestBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 验证中...';
            startTestBtn.disabled = true;
            
            setTimeout(() => {
                sessionStorage.setItem('inviteVerified', 'true');
                window.location.href = 'test.html';
            }, 800);
        }
    });
    
    inviteCodeInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            startTestBtn.click();
        }
    });
    
    inviteCodeInput.addEventListener('input', function() {
        errorMessage.textContent = "";
    });
    
    
    closeModalBtn.addEventListener('click', function() {
        requestModal.classList.remove('active');
    });
    
    requestModal.addEventListener('click', function(e) {
        if (e.target === requestModal) {
            requestModal.classList.remove('active');
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && requestModal.classList.contains('active')) {
            requestModal.classList.remove('active');
        }
    });
    
    const demoCode = document.querySelector('.demo-note code');
    if (demoCode) {
        demoCode.addEventListener('click', function() {
            const code = this.textContent;
            navigator.clipboard.writeText(code)
                .then(() => {
                    const originalText = this.textContent;
                    this.textContent = '已复制!';
                    this.style.color = '#27AE60';
                    
                    setTimeout(() => {
                        this.textContent = originalText;
                        this.style.color = '#E74C3C';
                    }, 2000);
                })
                .catch(err => {
                    console.error('复制失败:', err);
                });
        });
        
        demoCode.style.cursor = 'pointer';
        demoCode.title = '点击复制邀请码';
    }
}

function initTestPage() {
    if (sessionStorage.getItem('inviteVerified') !== 'true') {
        window.location.href = 'index.html';
        return;
    }
    
    initCustomAlert();
    
    let currentQuestion = 1;
    const totalQuestions = questions.length;
    const userAnswers = new Array(totalQuestions).fill(null);
    
    const questionCard = document.getElementById('questionCard');
    const optionsContainer = document.getElementById('optionsContainer');
    const progressBar = document.getElementById('progressBar');
    const currentQuestionSpan = document.getElementById('currentQuestion');
    const totalQuestionsSpan = document.getElementById('totalQuestions');
    const currentIndicator = document.getElementById('currentIndicator');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    function updateQuestion() {
        const question = questions[currentQuestion - 1];
        
        const progress = (currentQuestion / totalQuestions) * 100;
        progressBar.style.width = `${progress}%`;
        
        currentQuestionSpan.textContent = currentQuestion;
        totalQuestionsSpan.textContent = totalQuestions;
        currentIndicator.textContent = currentQuestion;
        
        questionCard.innerHTML = `<div class="question-text">${question.text}</div>`;
        
        optionsContainer.innerHTML = '';
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option-item';
            if (userAnswers[currentQuestion - 1] === option.type) {
                optionElement.classList.add('selected');
            }
            
            optionElement.innerHTML = `
                <span class="option-letter">${option.letter}</span>
                ${option.text}
            `;
            
            optionElement.addEventListener('click', () => selectOption(option.type));
            optionsContainer.appendChild(optionElement);
        });
        
        prevBtn.disabled = currentQuestion === 1;
        if (currentQuestion === totalQuestions) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'inline-flex';
        } else {
            nextBtn.style.display = 'inline-flex';
            submitBtn.style.display = 'none';
        }
    }
    
    function selectOption(optionType) {
        userAnswers[currentQuestion - 1] = optionType;
        
        const optionItems = document.querySelectorAll('.option-item');
        optionItems.forEach(item => {
            item.classList.remove('selected');
        });
        
        const selectedIndex = questions[currentQuestion - 1].options.findIndex(opt => opt.type === optionType);
        if (selectedIndex !== -1) {
            optionItems[selectedIndex].classList.add('selected');
        }
        
        if (currentQuestion < totalQuestions) {
            setTimeout(() => {
                currentQuestion++;
                updateQuestion();
            }, 300);
        }
    }
    
    prevBtn.addEventListener('click', () => {
        if (currentQuestion > 1) {
            currentQuestion--;
            updateQuestion();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (currentQuestion < totalQuestions) {
            if (userAnswers[currentQuestion - 1] === null) {
                showAlert('请先选择一个答案再进入下一题', 'exclamation-circle');
                return;
            }
            currentQuestion++;
            updateQuestion();
        }
    });
    
    submitBtn.addEventListener('click', () => {
        const unanswered = userAnswers.filter(answer => answer === null).length;
        if (unanswered > 0) {
            showAlert(`您还有${unanswered}道题未回答，请完成所有题目后再提交。`, 'exclamation-circle');
            return;
        }
        
        const scores = { A: 0, B: 0, C: 0, D: 0 };
        userAnswers.forEach(answer => {
            if (answer) scores[answer]++;
        });
        
        let personalityType = 'A';
        let maxScore = scores.A;
        
        if (scores.B > maxScore) {
            personalityType = 'B';
            maxScore = scores.B;
        }
        if (scores.C > maxScore) {
            personalityType = 'C';
            maxScore = scores.C;
        }
        if (scores.D > maxScore) {
            personalityType = 'D';
            maxScore = scores.D;
        }
        
        sessionStorage.setItem('personalityType', personalityType);
        sessionStorage.setItem('scores', JSON.stringify(scores));
        
        window.location.href = 'result.html';
    });
    
    updateQuestion();
}

function initResultPage() {
    initCustomAlert();
    
    const personalityType = sessionStorage.getItem('personalityType');
    const scoresStr = sessionStorage.getItem('scores');
    
    if (!personalityType || !scoresStr) {
        window.location.href = 'index.html';
        return;
    }
    
    const scores = JSON.parse(scoresStr);
    const result = resultData[personalityType];
    const today = new Date();
    
    function getStrengthLevel(score) {
        if (score >= 8) return "非常强";
        if (score >= 6) return "较强";
        if (score >= 4) return "中等";
        if (score >= 2) return "较弱";
        return "很弱";
    }
    
    const maxScore = Math.max(scores.A, scores.B, scores.C, scores.D);
    
    document.getElementById('resultBadge').innerHTML = `
        <div class="badge-content">
            <div class="badge-icon" style="background: ${result.color}; color: white;">
                <i class="fas ${result.icon}"></i>
            </div>
            <div class="badge-text">
                <div class="badge-title">${result.type}</div>
                <div class="badge-subtitle">${result.tag}</div>
            </div>
        </div>
        <div class="badge-description">${result.description}</div>
    `;
    
    document.getElementById('dominantScore').textContent = maxScore;
    document.getElementById('testDate').textContent = `${today.getFullYear()}.${today.getMonth()+1}.${today.getDate()}`;
    
    ['A', 'B', 'C', 'D'].forEach(type => {
        const score = scores[type];
        const strength = getStrengthLevel(score);
        
        document.getElementById(`scoreValue${type}`).textContent = score;
        document.getElementById(`progress${type}`).style.width = `${(score / 10) * 100}%`;
        document.getElementById(`strength${type}`).textContent = strength;
        
        const card = document.querySelector(`.analysis-card[data-type="${type}"]`);
        if (score === maxScore) {
            card.classList.add('dominant');
        }
    });
    
    document.getElementById('travelContent').innerHTML = `
        <h3>您的旅行表现特征</h3>
        <p>${result.description}</p>
        <p>在旅行中，您通常表现出以下特点：</p>
        <ul>
            <li>${personalityType === 'A' ? '注重旅行的仪式感和氛围营造' : 
                 personalityType === 'B' ? '追求新鲜刺激的探索体验' :
                 personalityType === 'C' ? '关注文化细节和深度体验' :
                 '享受社交互动和团队氛围'}</li>
            <li>${personalityType === 'A' ? '容易被自然美景和人文艺术打动' :
                 personalityType === 'B' ? '喜欢挑战自我，尝试新事物' :
                 personalityType === 'C' ? '习惯记录和反思旅行经历' :
                 '善于结交新朋友，扩大社交圈'}</li>
            <li>${personalityType === 'A' ? '旅行计划中会特意安排浪漫时刻' :
                 personalityType === 'B' ? '偏好灵活自由、不受约束的行程' :
                 personalityType === 'C' ? '喜欢慢节奏、有深度的旅行方式' :
                 '享受热闹、有互动的旅行场景'}</li>
        </ul>
    `;
    
    document.getElementById('lifeContent').innerHTML = `
        <h3>性格延伸与生活影响</h3>
        <p>${result.extension}</p>
        <h4>在生活中您可能：</h4>
        <ul>
            ${result.strengths.map(strength => `<li>${strength}</li>`).join('')}
        </ul>
        <p>这些特质使您在工作和生活中具有独特的优势，但也要注意平衡发展其他方面的能力。</p>
    `;
    
    document.getElementById('strengthContent').innerHTML = `
        <h3>您的核心优势</h3>
        <p>根据测试结果，您在以下方面表现突出：</p>
        <ul>
            ${result.strengths.map(strength => `<li><strong>${strength}</strong> - 这项能力使您在旅行和生活中都能获得更好的体验和成果</li>`).join('')}
        </ul>
        <p><strong>发展建议：</strong>继续发挥这些优势，同时尝试在旅行中挑战自己的舒适区，培养其他方面的能力。</p>
    `;
    
    document.getElementById('suggestionContent').innerHTML = `
        <h3>个性化旅行建议</h3>
        <p>基于您的性格特点，我们为您提供以下旅行建议：</p>
        <ul>
            ${result.travelSuggestions.map(suggestion => `<li>${suggestion}</li>`).join('')}
        </ul>
        <p><strong>进阶挑战：</strong>尝试一次与您平时风格完全不同的旅行，比如如果您通常喜欢热闹，可以尝试一次独自旅行；如果您喜欢深度文化游，可以尝试一次户外探险。</p>
    `;
    
    document.getElementById('destinations').textContent = result.destinations;
    document.getElementById('activities').textContent = result.activities;
    document.getElementById('travelStyle').textContent = result.travelStyle;
    
    initRadarChart(scores);
    
    initTabs();
    
    initShareFunctions();
    
    
    
    document.getElementById('retakeTest').addEventListener('click', () => {
        sessionStorage.removeItem('personalityType');
        sessionStorage.removeItem('scores');
        window.location.href = 'test.html';
    });
}

function initRadarChart(scores) {
    const ctx = document.getElementById('personalityRadar').getContext('2d');
    
    const data = {
        labels: ['理想主义者', '探险家', '文艺青年', '社交达人'],
        datasets: [{
            label: '性格维度得分',
            data: [scores.A, scores.B, scores.C, scores.D],
            backgroundColor: 'rgba(74, 111, 165, 0.2)',
            borderColor: '#4A6FA5',
            borderWidth: 2,
            pointBackgroundColor: ['#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0'],
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 6
        }]
    };
    
    const radarChart = new Chart(ctx, {
        type: 'radar',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: {
                        display: true,
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    suggestedMin: 0,
                    suggestedMax: 10,
                    ticks: {
                        stepSize: 2,
                        backdropColor: 'transparent'
                    },
                    pointLabels: {
                        font: {
                            size: 14,
                            family: "'Segoe UI', 'Microsoft YaHei', sans-serif"
                        },
                        color: '#555'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `得分: ${context.raw}/10`;
                        }
                    }
                }
            }
        }
    });
}

function initTabs() {
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabLinks.forEach(link => {
        link.addEventListener('click', () => {
            tabLinks.forEach(l => l.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            link.classList.add('active');
            const tabId = link.getAttribute('data-tab');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
}

function initShareFunctions() {
    const copyBtn = document.getElementById('copyResult');
    
    copyBtn.addEventListener('click', () => {
        const personalityType = sessionStorage.getItem('personalityType');
        const result = resultData[personalityType];
        const scoresStr = sessionStorage.getItem('scores');
        const scores = JSON.parse(scoresStr);
        
        const shareText = `我的旅行隐藏性格测试结果：
🏆 主要性格：${result.type}（${result.tag}）
📊 维度得分：
   理想主义者：${scores.A}/10
   探险家：${scores.B}/10
   文艺青年：${scores.C}/10
   社交达人：${scores.D}/10
✨ 旅行建议：${result.travelSuggestions[0]}
🔗 你也来测试一下吧！`;
        
        navigator.clipboard.writeText(shareText)
            .then(() => {
                const originalText = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="fas fa-check"></i> 已复制';
                copyBtn.style.background = '#27AE60';
                
                setTimeout(() => {
                    copyBtn.innerHTML = originalText;
                    copyBtn.style.background = '#4A6FA5';
                }, 2000);
            })
            .catch(err => {
                console.error('复制失败:', err);
                showAlert('复制失败，请手动复制结果。', 'times-circle');

            });
    });
    
    document.querySelectorAll('.share-btn.wechat, .share-btn.weibo').forEach(btn => {
        btn.addEventListener('click', () => {
            showAlert('分享功能需要接入相应平台的SDK，当前为演示版本。', 'info-circle');

        });
    });
}

