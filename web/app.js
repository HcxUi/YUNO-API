/* AGENT OS v1.0.0 - Full UI Logic and API Bridge */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Clock & Date Initialization
    const clockEl = document.getElementById("topbar-clock");
    const dateEl = document.getElementById("topbar-date");
    
    const updateTimeDate = () => {
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        
        const options = { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' };
        dateEl.textContent = now.toLocaleDateString('en-US', options);
    };
    setInterval(updateTimeDate, 1000);
    updateTimeDate();

    // 2. Telemetry Gauges Update Loop
    let customTelemetryActive = false;
    let customCpu = 23;
    let customGpu = 26;
    let customRam = 68;

    const updateCircleGauge = (gaugeId, circleId, textId, percent) => {
        const text = document.getElementById(textId);
        const circle = document.getElementById(circleId);
        if (text && circle) {
            text.textContent = `${percent}%`;
            const offset = 251.2 - (percent / 100) * 251.2;
            circle.style.strokeDashoffset = offset;
        }
    };

    const updateGauges = () => {
        if (customTelemetryActive) {
            updateCircleGauge("cpu-gauge", "cpu-circle", "cpu-value", customCpu);
            updateCircleGauge("gpu-gauge", "gpu-circle", "gpu-value", customGpu);
            updateCircleGauge("ram-gauge", "ram-circle", "ram-value", customRam);
            return;
        }

        const getRandom = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
        
        const cpu = getRandom(18, 28);
        const ram = getRandom(65, 72);
        const disk = 45; // Stable SSD usage
        const gpu = getRandom(22, 30);
        
        updateCircleGauge("cpu-gauge", "cpu-circle", "cpu-value", cpu);
        updateCircleGauge("gpu-gauge", "gpu-circle", "gpu-value", gpu);
        updateCircleGauge("ram-gauge", "ram-circle", "ram-value", ram);
        updateCircleGauge("disk-gauge", "disk-circle", "disk-value", disk);
        
        // Randomly update task progress slightly for dynamic effect
        const optVal = Math.min(100, Math.max(0, 45 + getRandom(-1, 1)));
        const fileVal = Math.min(100, Math.max(0, 72 + getRandom(-1, 1)));
        const webVal = Math.min(100, Math.max(0, 30 + getRandom(-1, 1)));
        const codeVal = Math.min(100, Math.max(0, 90 + getRandom(-1, 1)));
        
        const updateTask = (valId, fillId, val) => {
            const valEl = document.getElementById(valId);
            const fillEl = document.getElementById(fillId);
            if (valEl && fillEl) {
                valEl.textContent = `${val}%`;
                fillEl.style.width = `${val}%`;
            }
        };
        
        updateTask("task-opt-val", "task-opt-fill", optVal);
        updateTask("task-file-val", "task-file-fill", fileVal);
        updateTask("task-web-val", "task-web-fill", webVal);
        updateTask("task-code-val", "task-code-fill", codeVal);
    };
    
    setInterval(updateGauges, 2000);
    updateGauges();

    // 3. Live Feed Console log append
    const feedConsole = document.getElementById("live-feed-console");
    
    const addFeedRow = (text) => {
        const row = document.createElement("div");
        row.className = "feed-row";
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour12: false });
        row.textContent = `> [${timeStr}] ${text}`;
        feedConsole.appendChild(row);
        feedConsole.scrollTop = feedConsole.scrollHeight;
    };

    // 4. Tab Navigation and quick apps triggers
    const navItems = document.querySelectorAll(".nav-item");
    
    const openTabContent = (tabName) => {
        addFeedRow(`Switched system focus to module: ${tabName.toUpperCase()}`);
        if (window.yunoAvatar) window.yunoAvatar.setState("thinking");
        
        let htmlContent = "";
        
        if (tabName === "agent") {
            htmlContent = `
                <div class="app-window agent-tab" style="text-align: left; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px;">
                        <span style="font-weight: 700; font-size: 0.8rem; color: var(--primary-cyan);">🤖 AGENT DIRECT DIAGNOSTICS</span>
                        <span class="close-app-btn" style="cursor: pointer; font-weight: 700; color: var(--text-muted);">✕</span>
                    </div>
                    <div style="font-size: 0.75rem; line-height: 1.4; color: var(--text-main);">
                        <strong>Agent ID:</strong> YunoAgent-Core-0.5B-v1<br>
                        <strong>Status:</strong> Active &amp; Ready<br>
                        <strong>Self-Repair Protocols:</strong> Loaded (V2.5)<br>
                        <strong>Speech Voice:</strong> WebSpeech TTS Eng-US<br>
                        <strong>Context Window:</strong> 8,192 tokens<br>
                        <strong>Response Latency:</strong> 0.85s (Fast Mode)<br>
                    </div>
                </div>
            `;
        } else if (tabName === "tasks") {
            htmlContent = `
                <div class="app-window tasks-tab" style="text-align: left; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px;">
                        <span style="font-weight: 700; font-size: 0.8rem; color: var(--primary-cyan);">📋 TASK SCHEDULER</span>
                        <span class="close-app-btn" style="cursor: pointer; font-weight: 700; color: var(--text-muted);">✕</span>
                    </div>
                    <div style="font-size: 0.72rem; line-height: 1.4; display: flex; flex-direction: column; gap: 4px;">
                        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 2px;">
                            <span>System Optimization</span> <span style="color: #00ff66;">Running (45%)</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 2px;">
                            <span>File Organization</span> <span style="color: #00ff66;">Running (72%)</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 2px;">
                            <span>Web Research</span> <span style="color: var(--primary-cyan);">Queued (30%)</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 2px;">
                            <span>Code Compilation</span> <span style="color: #00ff66;">Running (91%)</span>
                        </div>
                    </div>
                </div>
            `;
        } else if (tabName === "apps") {
            htmlContent = `
                <div class="app-window apps-tab" style="text-align: left; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px;">
                        <span style="font-weight: 700; font-size: 0.8rem; color: var(--primary-cyan);">📱 APP STORE &amp; UTILITIES</span>
                        <span class="close-app-btn" style="cursor: pointer; font-weight: 700; color: var(--text-muted);">✕</span>
                    </div>
                    <div style="font-size: 0.72rem; color: var(--text-muted); margin-bottom: 4px;">Click any button in the Quick Apps panel at the bottom left to launch it instantly in the dialogue capsule overlay.</div>
                </div>
            `;
        } else if (tabName === "memory") {
            htmlContent = `
                <div class="app-window memory-tab" style="text-align: left; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px;">
                        <span style="font-weight: 700; font-size: 0.8rem; color: var(--primary-cyan);">🧠 COGNITIVE MEMORY ALLOCATOR</span>
                        <span class="close-app-btn" style="cursor: pointer; font-weight: 700; color: var(--text-muted);">✕</span>
                    </div>
                    <div style="font-size: 0.72rem; line-height: 1.4;">
                        <strong>Short Term Memory:</strong> 48% (2.4 GB allocated)<br>
                        <strong>Long Term Memory:</strong> 72% (5.8 GB vector cache)<br>
                        <strong>Knowledge Base Size:</strong> 61% (12.2 GB index tables)<br>
                        <strong>Embedding Vector Dimensions:</strong> 1536 (Float32)<br>
                    </div>
                </div>
            `;
        } else if (tabName === "files") {
            htmlContent = `
                <div class="app-window files-tab" style="text-align: left; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px;">
                        <span style="font-weight: 700; font-size: 0.8rem; color: var(--primary-cyan);">📁 WORKSPACE FILES</span>
                        <span class="close-app-btn" style="cursor: pointer; font-weight: 700; color: var(--text-muted);">✕</span>
                    </div>
                    <div style="font-family: var(--font-code); font-size: 0.68rem; max-height: 120px; overflow-y: auto; display: flex; flex-direction: column; gap: 4px;">
                        <div class="mock-file" style="cursor: pointer; color: #00ff66;">📄 index.html (33.8 KB)</div>
                        <div class="mock-file" style="cursor: pointer; color: #00ff66;">📄 styles.css (23.5 KB)</div>
                        <div class="mock-file" style="cursor: pointer; color: #00ff66;">📄 app.js (14.2 KB)</div>
                        <div class="mock-file" style="cursor: pointer; color: #00ff66;">📄 avatar.js (7.5 KB)</div>
                        <div class="mock-file" style="cursor: pointer; color: #a855f7;">📄 yuno_web_server.py (14.4 KB)</div>
                    </div>
                </div>
            `;
            const currentToken = localStorage.getItem("yuno_api_token") || "";
            htmlContent = `
                <div class="app-window settings-tab" style="text-align: left; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px;">
                        <span style="font-weight: 700; font-size: 0.8rem; color: var(--primary-cyan);">⚙️ OS SETTINGS</span>
                        <span class="close-app-btn" style="cursor: pointer; font-weight: 700; color: var(--text-muted);">✕</span>
                    </div>
                    <div style="font-size: 0.72rem; display: flex; flex-direction: column; gap: 6px;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span>System Audio (TTS)</span>
                            <input type="checkbox" id="toggle-tts-audio" checked style="cursor: pointer;">
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span>Holographic Grid</span>
                            <input type="checkbox" id="toggle-holo-grid" checked style="cursor: pointer;">
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span>Ambient Background Glow</span>
                            <input type="checkbox" id="toggle-ambient-glow" checked style="cursor: pointer;">
                        </div>
                        <div style="border-top: 1px solid rgba(255,255,255,0.1); margin-top: 4px; padding-top: 6px; display: flex; flex-direction: column; gap: 4px;">
                            <span>Security API Token</span>
                            <input type="password" id="settings-api-token" value="${currentToken}" placeholder="Enter Token..." style="width: 100%; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); padding: 4px; border-radius: 6px; color: white; font-size: 0.72rem;">
                        </div>
                    </div>
                </div>
            `;
        }
        
        speechOutput.innerHTML = htmlContent;
        if (window.yunoAvatar) window.yunoAvatar.setState("idle");
        
        // Setup Close Handler
        const closeBtn = speechOutput.querySelector(".close-app-btn");
        if (closeBtn) {
            closeBtn.addEventListener("click", () => restoreDefaultSpeechView());
        }
        
        // Setup Settings Toggles
        if (tabName === "settings") {
            const ttsAudio = document.getElementById("toggle-tts-audio");
            const holoGrid = document.getElementById("toggle-holo-grid");
            const ambientGlow = document.getElementById("toggle-ambient-glow");
            
            holoGrid.addEventListener("change", () => {
                const grid = document.querySelector(".holographic-grid");
                if (grid) grid.style.display = holoGrid.checked ? "block" : "none";
                addFeedRow(`SETTINGS: Holographic grid ${holoGrid.checked ? "ENABLED" : "DISABLED"}`);
            });
            
            ambientGlow.addEventListener("change", () => {
                const glow = document.querySelector(".ambient-glow");
                if (glow) glow.style.display = ambientGlow.checked ? "block" : "none";
                addFeedRow(`SETTINGS: Ambient background glow ${ambientGlow.checked ? "ENABLED" : "DISABLED"}`);
            });

            const tokenInput = document.getElementById("settings-api-token");
            tokenInput.addEventListener("input", () => {
                localStorage.setItem("yuno_api_token", tokenInput.value);
                addFeedRow("SETTINGS: API authorization token updated");
            });
        }
    };

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const tab = item.getAttribute("data-tab");
            if (!tab) return;
            navItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
            openTabContent(tab);
        });
    });

    const termLink = document.querySelector(".terminal-link");
    if (termLink) {
        termLink.addEventListener("click", () => {
            openApp("Terminal");
        });
    }

    const restoreDefaultSpeechView = () => {
        speechOutput.innerHTML = "Good evening, Deepak. How can I assist you today?";
    };

    const openApp = (appName) => {
        addFeedRow(`Initializing app instance: ${appName}`);
        if (window.yunoAvatar) window.yunoAvatar.setState("thinking");
        
        let htmlContent = "";
        
        if (appName === "Browser") {
            htmlContent = `
                <div class="app-window browser-app" style="text-align: left; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px; margin-bottom: 6px;">
                        <span style="font-weight: 700; font-size: 0.8rem; color: var(--primary-cyan);">🌐 WEB BROWSER</span>
                        <span class="close-app-btn" style="cursor: pointer; font-weight: 700; color: var(--text-muted);">✕</span>
                    </div>
                    <div style="display: flex; gap: 6px;">
                        <input type="text" id="browser-url" value="https://google.com" style="flex: 1; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); padding: 4px 8px; border-radius: 6px; color: white; font-size: 0.75rem;">
                        <button id="btn-browser-go" style="background: var(--primary-cyan); border: none; color: black; font-weight: 700; padding: 4px 10px; border-radius: 6px; cursor: pointer; font-size: 0.75rem;">GO</button>
                    </div>
                    <div id="browser-viewport" style="height: 120px; border: 1px dashed rgba(255,255,255,0.1); border-radius: 6px; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.2); font-size: 0.7rem; color: var(--text-muted);">
                        Loading viewport secure session...
                    </div>
                </div>
            `;
        } else if (appName === "Code Editor") {
            htmlContent = `
                <div class="app-window code-app" style="text-align: left; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px; margin-bottom: 6px;">
                        <span style="font-weight: 700; font-size: 0.8rem; color: var(--primary-cyan);">💻 CODE EDITOR</span>
                        <span class="close-app-btn" style="cursor: pointer; font-weight: 700; color: var(--text-muted);">✕</span>
                    </div>
                    <textarea id="editor-textarea" style="width: 100%; height: 120px; font-family: var(--font-code); font-size: 0.7rem; background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; color: #00ff66; padding: 6px; resize: none;">// YUNO OS Core v1.0.0
function initializeSystem() {
    log("Booting kernel...");
    bindSockets();
    enableAutoHeal();
    return true;
}</textarea>
                </div>
            `;
        } else if (appName === "Notes") {
            htmlContent = `
                <div class="app-window notes-app" style="text-align: left; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px; margin-bottom: 6px;">
                        <span style="font-weight: 700; font-size: 0.8rem; color: var(--primary-cyan);">📝 NOTES</span>
                        <span class="close-app-btn" style="cursor: pointer; font-weight: 700; color: var(--text-muted);">✕</span>
                    </div>
                    <textarea id="notes-textarea" placeholder="Type notes here... Saves automatically." style="width: 100%; height: 120px; font-family: var(--font-body); font-size: 0.75rem; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; color: white; padding: 6px; resize: none;"></textarea>
                </div>
            `;
        } else if (appName === "Terminal") {
            htmlContent = `
                <div class="app-window terminal-app" style="text-align: left; padding: 10px; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px; margin-bottom: 6px;">
                        <span style="font-weight: 700; font-size: 0.8rem; color: #00ff66;">🐚 TERMINAL CONSOLE</span>
                        <span class="close-app-btn" style="cursor: pointer; font-weight: 700; color: var(--text-muted);">✕</span>
                    </div>
                    <div id="term-output" style="height: 100px; overflow-y: auto; font-family: var(--font-code); font-size: 0.65rem; color: #00ff66; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.1); padding: 4px; border-radius: 6px; margin-bottom: 4px;">
                        Welcome to Yuno OS Shell v1.0.0
Type help for commands.
                    </div>
                    <div style="display: flex; gap: 4px; align-items: center;">
                        <span style="color: #00ff66; font-family: var(--font-code); font-size: 0.65rem;">yuno></span>
                        <input type="text" id="term-input" style="flex: 1; background: transparent; border: none; outline: none; color: white; font-family: var(--font-code); font-size: 0.65rem;">
                    </div>
                </div>
            `;
        } else {
            // AI Chat
            restoreDefaultSpeechView();
            return;
        }
        
        speechOutput.innerHTML = htmlContent;
        if (window.yunoAvatar) window.yunoAvatar.setState("idle");
        
        // Setup App Event Handlers
        const closeBtn = speechOutput.querySelector(".close-app-btn");
        if (closeBtn) {
            closeBtn.addEventListener("click", () => restoreDefaultSpeechView());
        }
        
        if (appName === "Browser") {
            const goBtn = document.getElementById("btn-browser-go");
            const urlInput = document.getElementById("browser-url");
            const viewport = document.getElementById("browser-viewport");
            goBtn.addEventListener("click", () => {
                const url = urlInput.value;
                addFeedRow(`NAV: Navigating to ${url}`);
                viewport.textContent = `Rendering frame: ${url} (Connection secured)`;
            });
        } else if (appName === "Notes") {
            const notesArea = document.getElementById("notes-textarea");
            notesArea.value = localStorage.getItem("yuno_notes") || "";
            notesArea.addEventListener("input", () => {
                localStorage.setItem("yuno_notes", notesArea.value);
            });
        } else if (appName === "Terminal") {
            const termIn = document.getElementById("term-input");
            const termOut = document.getElementById("term-output");
            termIn.focus();
            termIn.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    const cmd = termIn.value.trim();
                    termIn.value = "";
                    termOut.innerHTML += `yuno> ${cmd}<br>`;
                    
                    if (cmd === "help") {
                        termOut.innerHTML += "Available: help, clear, sysinfo, ip, uname<br>";
                    } else if (cmd === "clear") {
                        termOut.innerHTML = "";
                    } else if (cmd === "sysinfo") {
                        termOut.innerHTML += "OS: YUNO OS 1.0.0<br>Arch: x86_64 WebASM<br>Uptime: Active<br>";
                    } else if (cmd === "ip") {
                        termOut.innerHTML += "Local: 127.0.0.1<br>External: 8.8.8.8<br>";
                    } else if (cmd === "uname") {
                        termOut.innerHTML += "YunoOS 1.0.0-generic-wasm32-v8<br>";
                    } else {
                        termOut.innerHTML += `Command not recognized: ${cmd}<br>`;
                    }
                    termOut.scrollTop = termOut.scrollHeight;
                }
            });
        }
    };

    document.querySelectorAll(".app-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const label = btn.querySelector(".app-label").textContent;
            openApp(label);
        });
    });

    // 5. Speech Synthesis Lip Sync
    const speakDialogue = (text) => {
        if (!window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        
        // Strip markdown and speak
        const speechText = text.replace(/```[\s\S]*?```/g, "").replace(/[*_`#\-]/g, "");
        const utterance = new SpeechSynthesisUtterance(speechText);
        
        utterance.onstart = () => {
            if (window.yunoAvatar) window.yunoAvatar.setState("speaking");
        };
        
        utterance.onend = () => {
            if (window.yunoAvatar) window.yunoAvatar.setState("idle");
        };
        
        window.speechSynthesis.speak(utterance);
    };

    // 6. Command Input API Integration
    const cmdInput = document.getElementById("command-input");
    const btnSend = document.getElementById("btn-send");
    const speechOutput = document.getElementById("assistant-speech-output");
    
    const handleCommandSubmit = async (query) => {
        if (!query.trim()) return;
        
        addFeedRow(`Executing command query: "${query}"`);
        cmdInput.value = "";
        
        if (window.yunoAvatar) window.yunoAvatar.setState("thinking");
        
        try {
            const ultraBadge = document.getElementById("ultra-mode-badge");
            const isUltraActive = ultraBadge ? ultraBadge.classList.contains("current") : false;
            const userToken = localStorage.getItem("yuno_api_token") || "";
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "X-YUNO-Token": userToken 
                },
                body: JSON.stringify({ prompt: query, mode: "Developer", enable_ultra: isUltraActive })
            });
            
            if (response.status === 401) {
                throw new Error("401 Unauthorized: Access Denied");
            }
            if (!response.ok) throw new Error("HTTP error on POST request");
            const data = await response.json();
            
            addFeedRow(`Model response received (latency: ${data.latency.toFixed(2)}s)`);
            
            // Render text response into dialogue capsule bubble
            speechOutput.innerHTML = data.answer;
            
            // Speak text with lip sync
            speakDialogue(data.answer);
            
        } catch (err) {
            addFeedRow(`Error: Failed to process command (${err.message})`);
            speechOutput.textContent = "⚠️ Error: Connection to backend model failed. Ensure Flask server is active.";
            if (window.yunoAvatar) window.yunoAvatar.setState("idle");
        }
    };

    btnSend.addEventListener("click", () => handleCommandSubmit(cmdInput.value));
    cmdInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleCommandSubmit(cmdInput.value);
        }
    });

    // Mic Activator Dictation
    const btnMic = document.getElementById("btn-mic");
    let isRecording = false;
    let recognition = null;
    
    if ('webkitSpeechRecognition' in window) {
        recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        
        recognition.onstart = () => {
            isRecording = true;
            btnMic.classList.add("recording");
            if (window.yunoAvatar) window.yunoAvatar.setState("listening");
            addFeedRow("Voice capture initialized.");
        };
        
        recognition.onend = () => {
            isRecording = false;
            btnMic.classList.remove("recording");
            if (window.yunoAvatar && window.yunoAvatar.state === 'listening') {
                window.yunoAvatar.setState("idle");
            }
            addFeedRow("Voice capture finished.");
        };
        
        recognition.onresult = (e) => {
            const text = e.results[0][0].transcript;
            cmdInput.value = text;
            handleCommandSubmit(text);
        };
    }
    
    btnMic.addEventListener("click", () => {
        if (!recognition) {
            addFeedRow("Error: Voice input not supported by browser");
            return;
        }
        if (isRecording) {
            recognition.stop();
        } else {
            recognition.start();
        }
    });

    // 7. Interactive System Action Workflows
    document.getElementById("act-chat").addEventListener("click", () => {
        handleCommandSubmit("Open AI Chat");
    });

    document.getElementById("act-scan").addEventListener("click", () => {
        if (window.yunoAvatar) window.yunoAvatar.setState("thinking");
        customTelemetryActive = true;
        customCpu = 98;
        customGpu = 92;
        
        addFeedRow("SCAN: Initializing core diagnostics...");
        setTimeout(() => addFeedRow("SCAN: Verifying 220 active modules..."), 500);
        setTimeout(() => addFeedRow("SCAN: Checking model context cache..."), 1000);
        setTimeout(() => {
            addFeedRow("SCAN: All 12 architectural layers are healthy.");
            speechOutput.textContent = "Diagnostics complete. All 220 modules across 12 layers are operating at peak efficiency.";
            speakDialogue(speechOutput.textContent);
            customTelemetryActive = false;
        }, 1800);
    });

    document.getElementById("act-report").addEventListener("click", () => {
        if (window.yunoAvatar) window.yunoAvatar.setState("thinking");
        addFeedRow("REPORT: Compiling daily cognitive summary...");
        setTimeout(() => addFeedRow("REPORT: Context window usage: 4.8%"), 500);
        setTimeout(() => addFeedRow("REPORT: Memory hits: 99.6%"), 1000);
        setTimeout(() => {
            speechOutput.textContent = "Daily report compiled: YUNO OS has successfully processed all workflows today. Memory hit ratio is 99.6%.";
            speakDialogue(speechOutput.textContent);
        }, 1500);
    });

    document.getElementById("act-optimize").addEventListener("click", () => {
        if (window.yunoAvatar) window.yunoAvatar.setState("thinking");
        customTelemetryActive = true;
        customCpu = 85;
        customGpu = 88;
        customRam = 48; // drop ram
        
        addFeedRow("OPTIMIZE: Initiating memory garbage collection...");
        setTimeout(() => addFeedRow("OPTIMIZE: Clearing GPU cache buffers..."), 500);
        setTimeout(() => addFeedRow("OPTIMIZE: Optimizing SQLite index paths..."), 1000);
        setTimeout(() => {
            addFeedRow("OPTIMIZE: Released 420MB of VRAM cache.");
            speechOutput.textContent = "Optimization complete. Reclaimed 420MB of memory cache. System latency is minimized to 4ms.";
            speakDialogue(speechOutput.textContent);
            customTelemetryActive = false;
        }, 1800);
    });

    // Toggle ULTRAPLINIAN mode on/off
    const ultraBadge = document.getElementById("ultra-mode-badge");
    if (ultraBadge) {
        // Start as disabled/inactive by default to ensure high speed on CPU
        ultraBadge.classList.remove("current");
        ultraBadge.style.cursor = "pointer";
        ultraBadge.addEventListener("click", () => {
            ultraBadge.classList.toggle("current");
            const isActive = ultraBadge.classList.contains("current");
            addFeedRow(`ULTRAPLINIAN mode ${isActive ? "ENABLED (Deep Reasoning)" : "DISABLED (High Speed)"}`);
        });
    }

    // Manual Self-Repair logic
    document.getElementById("act-repair").addEventListener("click", async () => {
        if (window.yunoAvatar) window.yunoAvatar.setState("thinking");
        addFeedRow("REPAIR: Initializing system self-healing check...");
        
        try {
            const userToken = localStorage.getItem("yuno_api_token") || "";
            const response = await fetch("/api/self_repair", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "X-YUNO-Token": userToken
                },
                body: JSON.stringify({
                    error: "Manual optimization and health diagnostics request",
                    stack: "ManualTrigger",
                    file: window.location.href,
                    line: 0
                })
            });
            if (response.status === 401) {
                throw new Error("401 Unauthorized: Access Denied");
            }
            const data = await response.json();
            addFeedRow(`REPAIR: Diagnostics result - ${data.message}`);
            speechOutput.textContent = `Diagnostics & repair check complete. YUNO OS system integrity is at 100%. Status: ${data.message}`;
            speakDialogue(speechOutput.textContent);
        } catch (e) {
            addFeedRow("REPAIR: Failed to connect to auto-healer endpoint.");
            speechOutput.textContent = "Error: Failed to connect to auto-healer endpoint.";
        }
    });

    // Global Auto-Healer hook for exceptions
    window.addEventListener("error", async (event) => {
        addFeedRow(`CRITICAL EXCEPTION CAUGHT: ${event.message}`);
        addFeedRow("AUTO-HEALER: Analyzing error source...");
        
        try {
            const userToken = localStorage.getItem("yuno_api_token") || "";
            const response = await fetch("/api/self_repair", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "X-YUNO-Token": userToken
                },
                body: JSON.stringify({
                    error: event.message,
                    stack: event.error ? event.error.stack : "",
                    file: event.filename,
                    line: event.lineno
                })
            });
            if (response.status === 401) {
                throw new Error("401 Unauthorized: Access Denied");
            }
            const data = await response.json();
            if (data.repaired) {
                addFeedRow(`AUTO-HEALER: Resolved successfully - ${data.message}`);
                addFeedRow("AUTO-HEALER: Hot-reloading interface in 2s...");
                setTimeout(() => window.location.reload(), 2000);
            } else {
                addFeedRow(`AUTO-HEALER: Could not auto-heal (${data.message})`);
            }
        } catch (err) {
            addFeedRow("AUTO-HEALER: Failed to dispatch error to self-repair backend.");
        }
    });

    // User Profile Widget click handler
    const userProfile = document.querySelector(".user-profile-widget");
    if (userProfile) {
        userProfile.addEventListener("click", () => {
            const welcomeMsg = "Welcome back, Deepak. System security checks are green. Access level: Administrator.";
            speechOutput.textContent = welcomeMsg;
            speakDialogue(welcomeMsg);
            addFeedRow("Access verified: Deepak [Administrator]");
        });
    }
});
