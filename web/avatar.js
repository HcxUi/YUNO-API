/* AGENT OS v1.0.0 - Holographic Overlay & Particle Engine */

class HologramAvatar {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        
        this.state = 'idle'; // 'idle', 'listening', 'thinking', 'speaking'
        
        this.width = this.canvas.clientWidth;
        this.height = this.canvas.clientHeight;
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        // Mouse positions for tracking
        this.mouse = { x: this.width / 2, y: this.height / 2, targetX: this.width / 2, targetY: this.height / 2 };
        window.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.targetX = e.clientX - rect.left;
            this.mouse.targetY = e.clientY - rect.top;
        });
        
        this.time = 0;
        this.speechAmplitude = 0;
        this.thinkRotation = 0;
        this.particles = [];
        
        // Initialize floating particles from base
        for (let i = 0; i < 15; i++) {
            this.particles.push({
                x: Math.random() * 160 + 20,
                y: Math.random() * 50 + 150,
                vy: -Math.random() * 1.2 - 0.4,
                alpha: Math.random() * 0.5 + 0.2,
                size: Math.random() * 1.5 + 0.5
            });
        }
        
        this.startLoop();
    }
    
    resize() {
        this.width = this.canvas.clientWidth * window.devicePixelRatio;
        this.height = this.canvas.clientHeight * window.devicePixelRatio;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }
    
    setState(state) {
        this.state = state;
        const badge = document.getElementById('agent-status-badge');
        if (badge) {
            badge.innerText = state.charAt(0).toUpperCase() + state.slice(1);
            badge.className = `meta-val status-badge ${state}`;
        }
        
        // Visual indicator adjustments based on state
        const waves = document.getElementById('audio-waveform');
        if (waves) {
            waves.style.opacity = (state === 'speaking' || state === 'listening') ? '1' : '0.2';
        }
    }
    
    startLoop() {
        const tick = () => {
            this.update();
            this.draw();
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }
    
    update() {
        this.time += 1;
        
        // Eye tracking interpolation
        this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.08;
        this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.08;
        
        if (this.state === 'thinking') {
            this.thinkRotation += 0.04;
        }
        
        if (this.state === 'speaking') {
            this.speechAmplitude = Math.abs(Math.sin(this.time * 0.45)) * (Math.random() * 0.5 + 0.5);
        } else {
            this.speechAmplitude += (0 - this.speechAmplitude) * 0.15;
        }
        
        // Update particles
        this.particles.forEach(p => {
            p.y += p.vy;
            if (p.y < 20) {
                p.y = 190;
                p.x = Math.random() * 160 + 20;
            }
        });
    }
    
    draw() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        
        ctx.clearRect(0, 0, w, h);
        
        ctx.save();
        const scaleFactor = window.devicePixelRatio;
        ctx.scale(scaleFactor, scaleFactor);
        
        const cw = w / scaleFactor;
        const ch = h / scaleFactor;
        
        const cx = cw / 2;
        const cy = ch / 2;
        
        // 1. DYNAMIC WAVES/RINGS (LISTENING / SPEAKING STATES)
        if (this.state === 'speaking' || this.state === 'listening') {
            ctx.beginPath();
            ctx.arc(cx, cy, 95 + Math.sin(this.time * 0.1) * 3, 0, Math.PI * 2);
            ctx.strokeStyle = (this.state === 'speaking') ? 'rgba(122, 92, 255, 0.25)' : 'rgba(0, 229, 255, 0.25)';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        
        // 2. ORBITING THINKING HUD
        if (this.state === 'thinking') {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(this.thinkRotation);
            
            ctx.beginPath();
            ctx.arc(0, 0, 96, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(122, 92, 255, 0.15)';
            ctx.lineWidth = 1;
            ctx.stroke();
            
            // Orbiting node points
            for (let i = 0; i < 3; i++) {
                const angle = (i * Math.PI * 2) / 3;
                ctx.beginPath();
                ctx.arc(Math.cos(angle) * 96, Math.sin(angle) * 96, 3.5, 0, Math.PI * 2);
                ctx.fillStyle = '#7A5CFF';
                ctx.shadowColor = '#7A5CFF';
                ctx.shadowBlur = 6;
                ctx.fill();
            }
            ctx.restore();
            ctx.shadowBlur = 0;
        }
        
        // 3. EYE HUD TARGET RETICLES (Offset towards mouse)
        // Approximate eyes center coordinates in 200px portrait: Left (-18, -12), Right (18, -12)
        const eyeY = cy - 14;
        const eyeSpacing = 20;
        
        const dx = this.mouse.x - cx;
        const dy = this.mouse.y - eyeY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const shiftX = (dx / (dist || 1)) * Math.min(dist * 0.04, 3);
        const shiftY = (dy / (dist || 1)) * Math.min(dist * 0.04, 3);
        
        for (let side = -1; side <= 1; side += 2) {
            const ex = cx + side * eyeSpacing + shiftX;
            const ey = eyeY + shiftY;
            
            // Target crosshair rings
            ctx.beginPath();
            ctx.arc(ex, ey, 6, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(0, 229, 255, 0.2)';
            ctx.lineWidth = 0.8;
            ctx.stroke();
            
            // Core HUD dot
            ctx.beginPath();
            ctx.arc(ex, ey, 1.2, 0, Math.PI * 2);
            ctx.fillStyle = '#00C8FF';
            ctx.shadowColor = '#00E5FF';
            ctx.shadowBlur = 4;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        
        // 4. ANIMATED SCANNER SWEEP LINE
        const faceTop = cy - 65;
        const faceBottom = cy + 65;
        const sweepRange = faceBottom - faceTop;
        const sweepY = faceTop + ((this.time * 0.7) % sweepRange);
        
        ctx.beginPath();
        ctx.moveTo(cx - 65, sweepY);
        ctx.lineTo(cx + 65, sweepY);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.25)';
        ctx.lineWidth = 1.2;
        ctx.shadowColor = '#00E5FF';
        ctx.shadowBlur = 5;
        ctx.stroke();
        ctx.shadowBlur = 0;
        
        // 5. FLOATING PARTICLES (Rising from platform base)
        this.particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 229, 255, ${p.alpha})`;
            ctx.fill();
        });
        
        // 6. LOW OPACITY SCANLINES OVERLAY
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.02)';
        ctx.lineWidth = 0.5;
        for (let y = 10; y < ch - 10; y += 4) {
            ctx.beginPath();
            ctx.moveTo(10, y);
            ctx.lineTo(cw - 10, y);
            ctx.stroke();
        }
        
        ctx.restore();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    window.yunoAvatar = new HologramAvatar("avatar-canvas");
});
