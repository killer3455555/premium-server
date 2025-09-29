// Global Variables
let visitorCount = 1247;
let uptimeDays = 365;
let systemStatus = 'approved'; // approved/denied
const adminKey = 'MuddassirOP_786';
let currentTasks = [];

// Image list for animation
const images = [
    '2353d19c3a21b405cdc0c35986199153.jpg',
    'ee3eca8923ea4714dfd76a18ba29558c.jpg', 
    'ca122d8b3718d31db39a9159e8d2f5d6.jpg',
    '6566072d698ec8c6fb84220a7b944450.jpg'
];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    checkSystemStatus();
});

function initializeApp() {
    // Update visitor count
    visitorCount++;
    updateStats();
    
    // Start splash screen
    showSplashScreen();
    
    // Initialize event listeners
    setupEventListeners();
    
    // Start image slider after splash
    setTimeout(() => {
        startImageSlider();
    }, 5000);
}

function showSplashScreen() {
    const splashScreen = document.getElementById('splash-screen');
    const mainApp = document.getElementById('main-app');
    
    // Show splash for 5 seconds
    setTimeout(() => {
        splashScreen.style.opacity = '0';
        splashScreen.style.transition = 'opacity 1s';
        
        setTimeout(() => {
            splashScreen.style.display = 'none';
            mainApp.style.display = 'block';
            mainApp.style.animation = 'slideIn 1s ease-out';
        }, 1000);
    }, 4000);
}

function startImageSlider() {
    const slider = document.getElementById('image-slider');
    let currentImageIndex = 0;
    
    function changeImage() {
        slider.style.backgroundImage = `url('${images[currentImageIndex]}')`;
        currentImageIndex = (currentImageIndex + 1) % images.length;
    }
    
    // Initial image
    changeImage();
    
    // Change image every 3 seconds
    setInterval(changeImage, 3000);
}

function updateStats() {
    document.getElementById('visitor-count').textContent = visitorCount;
    document.getElementById('uptime-days').textContent = uptimeDays;
    document.getElementById('footer-visitors').textContent = visitorCount;
    document.getElementById('footer-uptime').textContent = uptimeDays;
}

function setupEventListeners() {
    // Token Checker Form
    document.getElementById('token-form').addEventListener('submit', handleTokenCheck);
    
    // Post Fetcher Form
    document.getElementById('post-fetch-form').addEventListener('submit', handlePostFetch);
    
    // Group Fetcher Form
    document.getElementById('group-form').addEventListener('submit', handleGroupFetch);
    
    // Convo Loader Form
    document.getElementById('convo-form').addEventListener('submit', handleConvoLoader);
    
    // Post Comment Form
    document.getElementById('post-comment-form').addEventListener('submit', handlePostCommenter);
    
    // Admin Form
    document.getElementById('admin-form').addEventListener('submit', handleAdminPanel);
}

function checkSystemStatus() {
    if (systemStatus !== 'approved') {
        showAccessDenied();
    }
}

function showAccessDenied() {
    const deniedModal = new bootstrap.Modal(document.getElementById('deniedModal'));
    deniedModal.show();
    
    // Disable all functionality
    document.querySelectorAll('form').forEach(form => {
        form.style.pointerEvents = 'none';
        form.style.opacity = '0.5';
    });
}

// Token Checker
async function handleTokenCheck(e) {
    e.preventDefault();
    
    const token = document.getElementById('token-input').value;
    const resultDiv = document.getElementById('token-result');
    
    showLoading(resultDiv);
    logToTerminal('🔍 Checking Facebook token...');
    
    try {
        // Simulate API call (in real implementation, this would go through a backend)
        const response = await simulateTokenCheck(token);
        
        if (response.valid) {
            resultDiv.innerHTML = `
                <div class="result-success">
                    <h5>✅ Token is Valid!</h5>
                    <p><strong>Name:</strong> ${response.name}</p>
                    <p><strong>ID:</strong> ${response.id}</p>
                    <p><strong>Status:</strong> Active</p>
                </div>
            `;
            logToTerminal(`✅ Token validated for user: ${response.name}`);
        } else {
            resultDiv.innerHTML = `
                <div class="result-error">
                    <h5>❌ Invalid Token</h5>
                    <p><strong>Error:</strong> ${response.error}</p>
                </div>
            `;
            logToTerminal(`❌ Token validation failed: ${response.error}`);
        }
    } catch (error) {
        resultDiv.innerHTML = `
            <div class="result-error">
                <h5>❌ Error</h5>
                <p><strong>Error:</strong> ${error.message}</p>
            </div>
        `;
        logToTerminal(`❌ Exception: ${error.message}`);
    }
}

// Post Fetcher
async function handlePostFetch(e) {
    e.preventDefault();
    
    const token = document.getElementById('post-token').value;
    const userId = document.getElementById('user-id').value;
    const limit = document.getElementById('post-limit').value;
    const resultDiv = document.getElementById('post-result');
    
    showLoading(resultDiv);
    logToTerminal(`🔍 Fetching ${limit} posts from user ID: ${userId}...`);
    
    try {
        const response = await simulatePostFetch(token, userId, limit);
        
        if (response.success) {
            let postsHtml = `
                <div class="result-success">
                    <h5>✅ Posts Retrieved Successfully!</h5>
                    <table class="data-table">
                        <tr>
                            <th>Post ID</th>
                            <th>Message Preview</th>
                            <th>Likes</th>
                            <th>Comments</th>
                        </tr>
            `;
            
            response.posts.forEach(post => {
                postsHtml += `
                    <tr>
                        <td>${post.id}</td>
                        <td>${post.message}</td>
                        <td>${post.likes}</td>
                        <td>${post.comments}</td>
                    </tr>
                `;
            });
            
            postsHtml += '</table></div>';
            resultDiv.innerHTML = postsHtml;
            logToTerminal(`✅ Successfully fetched ${response.posts.length} posts`);
        } else {
            resultDiv.innerHTML = `
                <div class="result-error">
                    <h5>❌ Error Fetching Posts</h5>
                    <p><strong>Error:</strong> ${response.error}</p>
                </div>
            `;
            logToTerminal(`❌ Post fetch failed: ${response.error}`);
        }
    } catch (error) {
        resultDiv.innerHTML = `
            <div class="result-error">
                <h5>❌ Error</h5>
                <p><strong>Error:</strong> ${error.message}</p>
            </div>
        `;
        logToTerminal(`❌ Exception: ${error.message}`);
    }
}

// Group Fetcher
async function handleGroupFetch(e) {
    e.preventDefault();
    
    const token = document.getElementById('group-token').value;
    const resultDiv = document.getElementById('group-result');
    
    showLoading(resultDiv);
    logToTerminal('🔍 Fetching Messenger groups...');
    
    try {
        const response = await simulateGroupFetch(token);
        
        if (response.success) {
            let groupsHtml = `
                <div class="result-success">
                    <h5>✅ Groups Retrieved Successfully!</h5>
                    <table class="data-table">
                        <tr>
                            <th>Group Name</th>
                            <th>Group UID</th>
                        </tr>
            `;
            
            response.groups.forEach(group => {
                groupsHtml += `
                    <tr>
                        <td>${group.name}</td>
                        <td>${group.id}</td>
                    </tr>
                `;
            });
            
            groupsHtml += '</table></div>';
            resultDiv.innerHTML = groupsHtml;
            logToTerminal(`✅ Successfully fetched ${response.groups.length} groups`);
        } else {
            resultDiv.innerHTML = `
                <div class="result-error">
                    <h5>❌ Error Fetching Groups</h5>
                    <p><strong>Error:</strong> ${response.error}</p>
                </div>
            `;
            logToTerminal(`❌ Group fetch failed: ${response.error}`);
        }
    } catch (error) {
        resultDiv.innerHTML = `
            <div class="result-error">
                <h5>❌ Error</h5>
                <p><strong>Error:</strong> ${error.message}</p>
            </div>
        `;
        logToTerminal(`❌ Exception: ${error.message}`);
    }
}

// Convo Loader
async function handleConvoLoader(e) {
    e.preventDefault();
    
    const convoUid = document.getElementById('convo-uid').value;
    const name = document.getElementById('convo-name').value;
    const timeInterval = document.getElementById('convo-time').value;
    const duration = document.getElementById('convo-duration').value;
    const tokenFile = document.getElementById('convo-tokens').files[0];
    const messageFile = document.getElementById('convo-messages').files[0];
    const resultDiv = document.getElementById('convo-result');
    
    if (!tokenFile || !messageFile) {
        resultDiv.innerHTML = `
            <div class="result-error">
                <h5>❌ Missing Files</h5>
                <p>Please select both token file and message file.</p>
            </div>
        `;
        return;
    }
    
    showLoading(resultDiv);
    logToTerminal(`🚀 Starting Convo Loader for UID: ${convoUid}...`);
    
    try {
        const tokens = await readFileContent(tokenFile);
        const messages = await readFileContent(messageFile);
        
        const taskId = generateTaskId();
        const task = {
            id: taskId,
            type: 'convo',
            uid: convoUid,
            name: name,
            interval: timeInterval,
            duration: duration,
            tokens: tokens.split('\n').filter(t => t.trim()),
            messages: messages.split('\n').filter(m => m.trim()),
            status: 'running',
            startTime: new Date()
        };
        
        currentTasks.push(task);
        
        resultDiv.innerHTML = `
            <div class="result-success">
                <h5>✅ Convo Loader Started!</h5>
                <p><strong>Task ID:</strong> ${taskId}</p>
                <p><strong>Duration:</strong> ${duration} days</p>
                <p><strong>Tokens:</strong> ${task.tokens.length}</p>
                <p><strong>Messages:</strong> ${task.messages.length}</p>
                <p><strong>Status:</strong> Running...</p>
                <button class="btn btn-danger btn-sm mt-2" onclick="stopTask('${taskId}')">
                    <i class="fas fa-stop"></i> Stop Task
                </button>
            </div>
        `;
        
        logToTerminal(`✅ Convo Loader started with Task ID: ${taskId}`);
        logToTerminal(`📊 Loaded ${task.tokens.length} tokens and ${task.messages.length} messages`);
        
        // Simulate task execution
        simulateConvoExecution(task);
        
    } catch (error) {
        resultDiv.innerHTML = `
            <div class="result-error">
                <h5>❌ Error Starting Convo Loader</h5>
                <p><strong>Error:</strong> ${error.message}</p>
            </div>
        `;
        logToTerminal(`❌ Convo Loader failed: ${error.message}`);
    }
}

// Post Commenter
async function handlePostCommenter(e) {
    e.preventDefault();
    
    const postId = document.getElementById('post-id').value;
    const name = document.getElementById('comment-name').value;
    const speed = document.getElementById('comment-speed').value;
    const duration = document.getElementById('comment-duration').value;
    const tokenFile = document.getElementById('comment-tokens').files[0];
    const commentFile = document.getElementById('comment-file').files[0];
    const resultDiv = document.getElementById('comment-result');
    
    if (!tokenFile || !commentFile) {
        resultDiv.innerHTML = `
            <div class="result-error">
                <h5>❌ Missing Files</h5>
                <p>Please select both token file and comment file.</p>
            </div>
        `;
        return;
    }
    
    showLoading(resultDiv);
    logToTerminal(`🚀 Starting Post Commenter for Post ID: ${postId}...`);
    
    try {
        const tokens = await readFileContent(tokenFile);
        const comments = await readFileContent(commentFile);
        
        const taskId = generateTaskId();
        const task = {
            id: taskId,
            type: 'post',
            postId: postId,
            name: name,
            speed: speed,
            duration: duration,
            tokens: tokens.split('\n').filter(t => t.trim()),
            comments: comments.split('\n').filter(c => c.trim()),
            status: 'running',
            startTime: new Date()
        };
        
        currentTasks.push(task);
        
        resultDiv.innerHTML = `
            <div class="result-success">
                <h5>✅ Post Commenter Started!</h5>
                <p><strong>Task ID:</strong> ${taskId}</p>
                <p><strong>Duration:</strong> ${duration} days</p>
                <p><strong>Tokens:</strong> ${task.tokens.length}</p>
                <p><strong>Comments:</strong> ${task.comments.length}</p>
                <p><strong>Status:</strong> Running...</p>
                <button class="btn btn-danger btn-sm mt-2" onclick="stopTask('${taskId}')">
                    <i class="fas fa-stop"></i> Stop Task
                </button>
            </div>
        `;
        
        logToTerminal(`✅ Post Commenter started with Task ID: ${taskId}`);
        logToTerminal(`📊 Loaded ${task.tokens.length} tokens and ${task.comments.length} comments`);
        
        // Simulate task execution
        simulatePostExecution(task);
        
    } catch (error) {
        resultDiv.innerHTML = `
            <div class="result-error">
                <h5>❌ Error Starting Post Commenter</h5>
                <p><strong>Error:</strong> ${error.message}</p>
            </div>
        `;
        logToTerminal(`❌ Post Commenter failed: ${error.message}`);
    }
}

// Admin Panel
function openAdminPanel() {
    const adminModal = new bootstrap.Modal(document.getElementById('adminModal'));
    adminModal.show();
}

function handleAdminPanel(e) {
    e.preventDefault();
    
    const key = document.getElementById('admin-key').value;
    const status = document.getElementById('system-status').value;
    const resultDiv = document.getElementById('admin-result');
    
    if (key === adminKey) {
        systemStatus = status;
        
        resultDiv.innerHTML = `
            <div class="result-success">
                <h5>✅ System Status Updated!</h5>
                <p>Status changed to: <strong>${status.toUpperCase()}</strong></p>
            </div>
        `;
        
        logToTerminal(`🔧 Admin: System status changed to ${status.toUpperCase()}`);
        
        if (status === 'denied') {
            setTimeout(() => {
                showAccessDenied();
            }, 2000);
        }
        
    } else {
        resultDiv.innerHTML = `
            <div class="result-error">
                <h5>❌ Access Denied</h5>
                <p>Invalid admin key!</p>
            </div>
        `;
        logToTerminal('❌ Admin: Invalid authentication key');
    }
}

// Utility Functions
function showLoading(element) {
    element.innerHTML = `
        <div class="result-info">
            <div class="loading-spinner"></div> Processing request...
        </div>
    `;
}

function logToTerminal(message) {
    const terminal = document.getElementById('terminal');
    const timestamp = new Date().toLocaleTimeString();
    terminal.textContent += `[${timestamp}] ${message}\n`;
    terminal.scrollTop = terminal.scrollHeight;
}

function generateTaskId() {
    return Math.random().toString(36).substr(2, 9).toUpperCase();
}

function readFileContent(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = e => resolve(e.target.result);
        reader.onerror = e => reject(new Error('Failed to read file'));
        reader.readAsText(file);
    });
}

function stopTask(taskId) {
    const taskIndex = currentTasks.findIndex(task => task.id === taskId);
    if (taskIndex !== -1) {
        currentTasks[taskIndex].status = 'stopped';
        logToTerminal(`🛑 Task ${taskId} stopped by user`);
        
        // Update UI
        const button = document.querySelector(`button[onclick="stopTask('${taskId}')"]`);
        if (button) {
            button.textContent = 'Stopped';
            button.disabled = true;
            button.classList.remove('btn-danger');
            button.classList.add('btn-secondary');
        }
    }
}

// Simulation Functions (In real app, these would make actual API calls)
async function simulateTokenCheck(token) {
    await delay(2000);
    
    if (token.length < 10) {
        return { valid: false, error: 'Token too short' };
    }
    
    return {
        valid: true,
        name: 'Muddassir Ahmed',
        id: '100012345678901'
    };
}

async function simulatePostFetch(token, userId, limit) {
    await delay(3000);
    
    if (token.length < 10) {
        return { success: false, error: 'Invalid token' };
    }
    
    const posts = [];
    for (let i = 1; i <= parseInt(limit); i++) {
        posts.push({
            id: `${userId}_${Date.now()}_${i}`,
            message: `Sample post message ${i}...`,
            likes: Math.floor(Math.random() * 100),
            comments: Math.floor(Math.random() * 50)
        });
    }
    
    return { success: true, posts };
}

async function simulateGroupFetch(token) {
    await delay(2500);
    
    if (token.length < 10) {
        return { success: false, error: 'Invalid token' };
    }
    
    const groups = [
        { name: 'Muddassir Hackers Group', id: '123456789012345' },
        { name: 'Facebook Automation', id: '234567890123456' },
        { name: 'Coding Community', id: '345678901234567' },
        { name: 'Tech Discussions', id: '456789012345678' }
    ];
    
    return { success: true, groups };
}

function simulateConvoExecution(task) {
    let messageCount = 0;
    const interval = setInterval(() => {
        if (task.status === 'stopped') {
            clearInterval(interval);
            return;
        }
        
        messageCount++;
        const tokenIndex = messageCount % task.tokens.length;
        const messageIndex = messageCount % task.messages.length;
        
        logToTerminal(`📤 Message ${messageCount} sent from token ${tokenIndex + 1}: ${task.name} ${task.messages[messageIndex]}`);
        
        // Stop after duration (simulate)
        if (messageCount >= 100) { // Simulate stopping after 100 messages
            clearInterval(interval);
            task.status = 'completed';
            logToTerminal(`✅ Task ${task.id} completed successfully`);
        }
    }, parseInt(task.interval) * 1000);
}

function simulatePostExecution(task) {
    let commentCount = 0;
    const interval = setInterval(() => {
        if (task.status === 'stopped') {
            clearInterval(interval);
            return;
        }
        
        commentCount++;
        const tokenIndex = commentCount % task.tokens.length;
        const commentIndex = commentCount % task.comments.length;
        
        logToTerminal(`💬 Comment ${commentCount} posted from token ${tokenIndex + 1}: ${task.name} ${task.comments[commentIndex]}`);
        
        // Stop after duration (simulate)
        if (commentCount >= 50) { // Simulate stopping after 50 comments
            clearInterval(interval);
            task.status = 'completed';
            logToTerminal(`✅ Task ${task.id} completed successfully`);
        }
    }, parseInt(task.speed) * 1000);
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Auto-update stats every 30 seconds
setInterval(() => {
    visitorCount += Math.floor(Math.random() * 3);
    updateStats();
}, 30000);

// Initialize terminal with welcome message
setTimeout(() => {
    logToTerminal('🚀 Muddassir Tool Hub initialized successfully');
    logToTerminal('💻 All systems online and ready');
    logToTerminal('🔒 Security protocols active');
}, 5500);
