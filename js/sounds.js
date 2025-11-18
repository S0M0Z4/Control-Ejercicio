// Gestor de efectos de sonido
class SoundManager {
    constructor() {
        this.sounds = {};
        this.enabled = true;
        
        // Verificar si el navegador soporta audio
        this.supported = typeof Audio !== 'undefined';
        
        // Precargar sonidos
        if (this.supported) {
            this.preloadSounds();
        }
    }
    
    preloadSounds() {

        console.log('Sistema de sonido inicializado');
    }
    
    playCountdown() {
        if (!this.enabled || !this.supported) return;
        
        // Crear un sonido de cuenta regresiva simple
        this.playBeep(800, 0.2);
    }
    
    playStart() {
        if (!this.enabled || !this.supported) return;
        
        // Crear un sonido de inicio
        this.playBeep(1200, 0.3);
    }
    
    playComplete() {
        if (!this.enabled || !this.supported) return;
        
        // Crear un sonido de completado
        this.playBeep(1000, 0.5);
        setTimeout(() => this.playBeep(1200, 0.5), 200);
        setTimeout(() => this.playBeep(1400, 0.5), 400);
    }
    
    playBeep(frequency, duration) {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = frequency;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0, audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.01);
            gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + duration);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + duration);
        } catch (e) {
            console.log('No se pudieron reproducir sonidos:', e);
        }
    }
    
    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}

// Inicializar el gestor de sonidos
window.soundManager = new SoundManager();