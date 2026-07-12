/**
 * src/audio/audio-manager.js
 * 
 * Centralized Audio Infrastructure for Labyrinth.
 * Singleton pattern ensuring zero duplicate playback and memory leak prevention.
 */

class AudioManager {
    constructor() {
        if (AudioManager.instance) {
            return AudioManager.instance;
        }

        this.sfxRegistry = new Map();
        this.musicRegistry = new Map();

        this.currentMusic = null;
        this.musicEnabled = true;
        this.soundEnabled = true;
        this.masterVolume = 1.0;
        this.fadeInterval = null;

        AudioManager.instance = this;
    }

    init() {
        // Ready for future integration hooks
        console.log('[AudioManager] Infrastructure initialized');
    }

    preload(audioDataMap) {
        if (!audioDataMap) return;

        if (audioDataMap.sfx) {
            for (const [name, url] of Object.entries(audioDataMap.sfx)) {
                this._createAndCache(this.sfxRegistry, name, url, false);
            }
        }

        if (audioDataMap.music) {
            for (const [name, url] of Object.entries(audioDataMap.music)) {
                this._createAndCache(this.musicRegistry, name, url, true);
            }
        }

        console.log('[AudioManager] Assets Loaded');
        console.log(`Music: ${this.musicRegistry.size}`);
        console.log(`SFX: ${this.sfxRegistry.size}`);
    }

    _createAndCache(registry, name, url, loop = false) {
        try {
            const audio = new Audio(url);
            audio.loop = loop;
            audio.volume = this.masterVolume;
            registry.set(name, audio);
        } catch (e) {
            console.warn(`[AudioManager] Failed to preload audio: ${name}`, e);
        }
    }

    playSFX(name) {
        if (!this.soundEnabled) return;

        try {
            const audio = this.sfxRegistry.get(name);
            if (!audio) {
                console.warn(`[AudioManager] SFX missing gracefully: ${name}`);
                return;
            }

            if (!audio.paused) {
                audio.currentTime = 0;
            } else {
                audio.play().catch(e => console.warn(`[AudioManager] SFX play blocked: ${name}`, e));
            }
        } catch (e) { /* Graceful fail */ }
    }

    playMusic(name) {
        if (!this.musicEnabled) return;
        if (this.currentMusic === name) return;

        const newTrack = this.musicRegistry.get(name);
        if (!newTrack) {
            console.warn(`[AudioManager] Music missing gracefully: ${name}`);
            return;
        }

        const oldTrack = this.currentMusic ? this.musicRegistry.get(this.currentMusic) : null;
        this.currentMusic = name;

        if (this.fadeInterval) {
            clearInterval(this.fadeInterval);
            this.fadeInterval = null;
        }

        if (this.masterVolume <= 0) {
            if (oldTrack) { oldTrack.pause(); oldTrack.currentTime = 0; }
            newTrack.volume = 0;
            newTrack.play().catch(e => console.warn(`[AudioManager] Music blocked: ${name}`, e));
            return;
        }

        let fadeOutVol = oldTrack ? oldTrack.volume : 0;
        let fadeInVol = 0;
        const stepTime = 50;
        const fadeOutRate = this.masterVolume / (400 / stepTime);
        const fadeInRate = this.masterVolume / (600 / stepTime);

        let phase = oldTrack ? 'FADEOUT' : 'FADEIN';

        if (phase === 'FADEIN') {
            newTrack.volume = 0;
            newTrack.play().catch(e => console.warn(`[AudioManager] Music blocked: ${name}`, e));
        }

        this.fadeInterval = setInterval(() => {
            if (phase === 'FADEOUT') {
                fadeOutVol -= fadeOutRate;
                if (fadeOutVol <= 0) {
                    fadeOutVol = 0;
                    if (oldTrack) {
                        oldTrack.volume = 0;
                        oldTrack.pause();
                        oldTrack.currentTime = 0;
                    }
                    phase = 'FADEIN';
                    newTrack.volume = 0;
                    newTrack.play().catch(e => console.warn(`[AudioManager] Music blocked: ${name}`, e));
                } else if (oldTrack) {
                    oldTrack.volume = fadeOutVol;
                }
            } else if (phase === 'FADEIN') {
                fadeInVol += fadeInRate;
                if (fadeInVol >= this.masterVolume) {
                    newTrack.volume = this.masterVolume;
                    clearInterval(this.fadeInterval);
                    this.fadeInterval = null;
                } else {
                    newTrack.volume = fadeInVol;
                }
            }
        }, stepTime);
    }

    stopMusic() {
        if (!this.currentMusic) return;

        if (this.fadeInterval) {
            clearInterval(this.fadeInterval);
            this.fadeInterval = null;
        }

        const oldTrack = this.musicRegistry.get(this.currentMusic);
        this.currentMusic = null;

        if (!oldTrack) return;

        if (this.masterVolume <= 0 || oldTrack.volume <= 0) {
            oldTrack.pause();
            oldTrack.currentTime = 0;
            return;
        }

        let fadeOutVol = oldTrack.volume;
        const stepTime = 50;
        const fadeOutRate = this.masterVolume / (400 / stepTime);

        this.fadeInterval = setInterval(() => {
            fadeOutVol -= fadeOutRate;
            if (fadeOutVol <= 0) {
                oldTrack.volume = 0;
                oldTrack.pause();
                oldTrack.currentTime = 0;
                clearInterval(this.fadeInterval);
                this.fadeInterval = null;
            } else {
                oldTrack.volume = fadeOutVol;
            }
        }, stepTime);
    }

    setMusicEnabled(enabled) {
        this.musicEnabled = Boolean(enabled);
        if (!this.musicEnabled) {
            this.stopMusic();
        } else if (this.musicEnabled && this.currentMusic) {
            const audio = this.musicRegistry.get(this.currentMusic);
            if (audio) audio.play().catch(() => { });
        }
    }

    setSoundEnabled(enabled) {
        this.soundEnabled = Boolean(enabled);
        this.musicEnabled = enabled;
        if (!enabled) {
            this.stopMusic();
        }
    }

    setMasterVolume(volume) {
        this.masterVolume = Math.max(0, Math.min(1, volume));

        for (const audio of this.musicRegistry.values()) {
            audio.volume = this.masterVolume;
        }
        for (const audio of this.sfxRegistry.values()) {
            audio.volume = this.masterVolume;
        }
    }
}

export const audioManager = new AudioManager();
