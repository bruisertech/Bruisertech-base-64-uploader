const output = document.getElementById('output');
const progressText = document.getElementById('progress-text');

// Time Configuration
const totalDurationMS = 6 * 60 * 60 * 1000 + 40 * 60 * 1000; // 6 hours 40 minutes in milliseconds
const startTime = Date.now();
const endTime = startTime + totalDurationMS;

// Total files to simulate
const totalFiles = 254890;
let filesUploaded = 0;

// Sender and Receiver
const sender = "bruisertechdev";
const receiver = "lhparfum.com";

// Random Generators
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateBase64(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    // padding
    const padding = length % 4;
    if (padding === 1) result += '=';
    if (padding === 2) result += '==';
    return result;
}

const fileNames = ['wp-config.php', 'index.php', 'functions.php', 'style.css', 'header.php', 'footer.php', 'page.php', 'single.php', 'archive.php', 'search.php', '404.php', 'comments.php', 'screenshot.png', 'rtl.css', 'sidebar.php', 'content.php', 'image.php', 'video.php', 'audio.php', 'gallery.php', 'link.php', 'quote.php', 'status.php', 'chat.php', 'plugin.php', 'widget.php', 'menu.php', 'taxonomy.php', 'user.php', 'role.php', 'capability.php', 'option.php', 'transient.php', 'meta.php', 'rewrite.php', 'query.php', 'hook.php', 'filter.php', 'action.php', 'shortcode.php', 'block.php', 'pattern.php', 'template.php', 'theme.php', 'updater.php', 'installer.php', 'upgrader.php', 'downloader.php', 'extractor.php', 'compressor.php'];
const directories = ['/var/www/html/', '/opt/bitnami/wordpress/', '/etc/phpmyadmin/', '/usr/local/apache2/htdocs/', '/home/bitnami/apps/wordpress/htdocs/'];
const actions = ['UPLOADING', 'SYNCING', 'PATCHING', 'CONFIGURING', 'VERIFYING', 'CHMOD', 'CHOWN'];
const databaseTables = ['wp_users', 'wp_usermeta', 'wp_posts', 'wp_postmeta', 'wp_terms', 'wp_termmeta', 'wp_term_taxonomy', 'wp_term_relationships', 'wp_options', 'wp_links', 'wp_comments', 'wp_commentmeta'];

const logTemplates = [
    () => `[${new Date().toISOString()}] [${sender} -> ${receiver}] ${actions[getRandomInt(0, actions.length - 1)]} ${directories[getRandomInt(0, directories.length - 1)]}${fileNames[getRandomInt(0, fileNames.length - 1)]} | Size: ${getRandomInt(1, 5000)}KB`,
    () => `[${new Date().toISOString()}] [${sender}] Executing remote command on Amazon EC2 instance (i-${generateBase64(10).substring(0,8).toLowerCase()})`,
    () => `[${new Date().toISOString()}] [Bitnami Stack] Updating WordPress core dependencies... [OK]`,
    () => `[${new Date().toISOString()}] [${receiver}] phpMyAdmin daemon restarted. Syncing privileges for user '${sender}'...`,
    () => `[${new Date().toISOString()}] [${sender} -> ${receiver}] BASE64 PAYLOAD: ${generateBase64(getRandomInt(50, 200))}`,
    () => `[${new Date().toISOString()}] [Database] Injecting records into ${databaseTables[getRandomInt(0, databaseTables.length - 1)]}...`,
    () => `[${new Date().toISOString()}] [Security] Establishing SSL tunnel via port 22 to ${receiver} (IP: 52.${getRandomInt(0,255)}.${getRandomInt(0,255)}.${getRandomInt(0,255)})`,
    () => `[${new Date().toISOString()}] [System] Allocating EBS volume space for ${fileNames[getRandomInt(0, fileNames.length - 1)]} chunk...`
];

function addLogLine(text, type = '') {
    const line = document.createElement('div');
    line.className = `log-line ${type}`;
    line.textContent = text;

    output.appendChild(line);

    // Keep only last 50 lines to prevent memory issues
    if (output.childNodes.length > 50) {
        output.removeChild(output.firstChild);
    }
}

function updateProgressBar() {
    const now = Date.now();
    let elapsed = now - startTime;
    if (elapsed > totalDurationMS) elapsed = totalDurationMS;

    const percentage = (elapsed / totalDurationMS);
    const percentInt = Math.floor(percentage * 100);

    // Simulate files based on time
    filesUploaded = Math.floor(percentage * totalFiles);

    const barLength = 50;
    const filledLength = Math.floor(percentage * barLength);
    const bar = '='.repeat(filledLength) + '>'.padEnd(barLength - filledLength, '-');

    const remainingTimeMS = totalDurationMS - elapsed;
    const h = Math.floor(remainingTimeMS / (1000 * 60 * 60)).toString().padStart(2, '0');
    const m = Math.floor((remainingTimeMS % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
    const s = Math.floor((remainingTimeMS % (1000 * 60)) / 1000).toString().padStart(2, '0');

    progressText.textContent = `[${bar}] ${percentInt}% | Files: ${filesUploaded}/${totalFiles} | ETA: ${h}:${m}:${s}`;
}

function simulate() {
    const now = Date.now();
    if (now >= endTime) {
        addLogLine(`[${new Date().toISOString()}] [SYSTEM] All tasks completed successfully. Connection closed by ${sender}.`, 'info-line');
        updateProgressBar();
        return;
    }

    // Determine state: 80% chance burst upload, 20% chance configuring/pausing
    const isBurst = Math.random() < 0.8;

    let delay = 100;
    if (isBurst) {
        // Fast base64 uploads
        const numLines = getRandomInt(3, 10);
        for(let i=0; i<numLines; i++) {
             addLogLine(`[${new Date().toISOString()}] [${sender} -> ${receiver}] UPLOAD BASE64 CHUNK [${generateBase64(16)}] : ${generateBase64(getRandomInt(100, 300))}`);
        }
        delay = getRandomInt(10, 150);
    } else {
        // Configuration / EC2 / Bitnami logs (slower)
        const numLines = getRandomInt(1, 3);
        for(let i=0; i<numLines; i++) {
            const template = logTemplates[getRandomInt(0, logTemplates.length - 1)];
            addLogLine(template(), 'warning-line');
        }
        delay = getRandomInt(500, 3000); // Pause up to 3 seconds
    }

    updateProgressBar();
    setTimeout(simulate, delay);
}

// Initialization
addLogLine(`[${new Date().toISOString()}] [INIT] Connection established from ${sender} to ${receiver}`, 'info-line');
addLogLine(`[${new Date().toISOString()}] [INIT] Target environment detected: Amazon EC2 (Bitnami WordPress Stack)`);
addLogLine(`[${new Date().toISOString()}] [INIT] Preparing bulk base64 transfer...`);

setTimeout(simulate, 1000);
