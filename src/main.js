import './style.css';

// --- CONFIG & CONSTANTS ---
const LANE_KEYS = ['KeyD', 'KeyF', 'KeyJ', 'KeyK'];
const LANE_COLORS = [
  '#00f2fe', // Cyan
  '#9d4edd', // Purple
  '#ff007f', // Magenta
  '#ffea00'  // Yellow
];

// Judgment window limits (in seconds)
const JUDGMENT = {
  PERFECT: 0.05, // 50ms
  GREAT: 0.10,   // 100ms
  GOOD: 0.16,    // 160ms
  MISS: 0.22     // 220ms
};

// Song Data Templates
const SONGS = [
  {
    title: 'Retro Horizon',
    bpm: 125,
    description: 'Chill Synthwave • Normal tempo',
    bassPattern: [
      33, 33, 33, 33, 33, 33, 33, 33, // A1
      29, 29, 29, 29, 29, 29, 29, 29, // F1
      36, 36, 36, 36, 36, 36, 36, 36, // C2
      31, 31, 31, 31, 31, 31, 31, 31  // G1
    ],
    // 0-3 correspond to D F J K lanes.
    melody: [
      { step: 0, pitch: 440, lane: 0 },  // A4
      { step: 2, pitch: 494, lane: 1 },  // B4
      { step: 4, pitch: 523, lane: 2 },  // C5
      { step: 6, pitch: 587, lane: 3 },  // D5
      { step: 8, pitch: 659, lane: 2 },  // E5
      { step: 12, pitch: 587, lane: 1 }, // D5
      { step: 16, pitch: 523, lane: 0 }, // C5
      { step: 20, pitch: 494, lane: 1 }, // B4
      { step: 24, pitch: 440, lane: 2 }, // A4
      { step: 28, pitch: 392, lane: 3 }, // G4
      { step: 32, pitch: 523, lane: 1 }, // C5
      { step: 34, pitch: 587, lane: 2 }, // D5
      { step: 36, pitch: 659, lane: 3 }, // E5
      { step: 38, pitch: 784, lane: 2 }, // G5
      { step: 40, pitch: 659, lane: 1 }, // E5
      { step: 44, pitch: 587, lane: 0 }, // D5
      { step: 48, pitch: 523, lane: 1 }, // C5
      { step: 52, pitch: 494, lane: 2 }, // B4
      { step: 56, pitch: 440, lane: 3 }, // A4
      { step: 60, pitch: 440, lane: 0 }  // A4
    ]
  },
  {
    title: 'Cyber Grid',
    bpm: 135,
    description: 'Neo Cyberpunk Techno • Upbeat',
    bassPattern: [
      26, 26, 26, 26, 26, 26, 26, 26, // D1
      34, 34, 34, 34, 34, 34, 34, 34, // A#1
      29, 29, 29, 29, 29, 29, 29, 29, // F1
      31, 31, 31, 31, 31, 31, 31, 31  // G1
    ],
    melody: [
      { step: 0, pitch: 294, lane: 0 },  // D4
      { step: 2, pitch: 349, lane: 1 },  // F4
      { step: 4, pitch: 392, lane: 2 },  // G4
      { step: 6, pitch: 440, lane: 3 },  // A4
      { step: 8, pitch: 466, lane: 2 },  // A#4
      { step: 10, pitch: 440, lane: 1 }, // A4
      { step: 12, pitch: 392, lane: 0 }, // G4
      { step: 14, pitch: 349, lane: 1 }, // F4
      { step: 16, pitch: 392, lane: 2 }, // G4
      { step: 20, pitch: 440, lane: 3 }, // A4
      { step: 24, pitch: 523, lane: 1 }, // C5
      { step: 28, pitch: 587, lane: 0 }, // D5
      { step: 32, pitch: 587, lane: 3 }, // D5
      { step: 34, pitch: 523, lane: 2 }, // C5
      { step: 36, pitch: 466, lane: 1 }, // A#4
      { step: 38, pitch: 440, lane: 0 }, // A4
      { step: 40, pitch: 392, lane: 1 }, // G4
      { step: 42, pitch: 440, lane: 2 }, // A4
      { step: 44, pitch: 466, lane: 3 }, // A#4
      { step: 46, pitch: 523, lane: 2 }, // C5
      { step: 48, pitch: 587, lane: 1 }, // D5
      { step: 52, pitch: 523, lane: 0 }, // C5
      { step: 56, pitch: 466, lane: 1 }, // A#4
      { step: 60, pitch: 440, lane: 2 }  // A4
    ]
  },
  {
    title: 'Overdrive',
    bpm: 142,
    description: 'Hi-NRG Retro Electro • High Speed',
    bassPattern: [
      38, 38, 38, 38, 38, 38, 38, 38, // D2
      34, 34, 34, 34, 34, 34, 34, 34, // A#1
      36, 36, 36, 36, 36, 36, 36, 36, // C2
      41, 41, 41, 41, 41, 41, 41, 41  // F2
    ],
    melody: [
      { step: 0, pitch: 587, lane: 3 },  // D5
      { step: 1, pitch: 587, lane: 3 },
      { step: 3, pitch: 523, lane: 2 },  // C5
      { step: 4, pitch: 523, lane: 2 },
      { step: 6, pitch: 466, lane: 1 },  // A#4
      { step: 8, pitch: 440, lane: 0 },  // A4
      { step: 10, pitch: 392, lane: 1 }, // G4
      { step: 12, pitch: 440, lane: 2 }, // A4
      { step: 14, pitch: 466, lane: 3 }, // A#4
      { step: 16, pitch: 587, lane: 0 }, // D5
      { step: 18, pitch: 659, lane: 1 }, // E5
      { step: 20, pitch: 698, lane: 2 }, // F5
      { step: 22, pitch: 784, lane: 3 }, // G5
      { step: 24, pitch: 880, lane: 2 }, // A5
      { step: 27, pitch: 784, lane: 1 }, // G5
      { step: 30, pitch: 698, lane: 0 }, // F5
      { step: 32, pitch: 659, lane: 1 }, // E5
      { step: 34, pitch: 587, lane: 2 }, // D5
      { step: 36, pitch: 523, lane: 3 }, // C5
      { step: 38, pitch: 466, lane: 2 }, // A#4
      { step: 40, pitch: 440, lane: 1 }, // A4
      { step: 42, pitch: 392, lane: 0 }, // G4
      { step: 44, pitch: 349, lane: 1 }, // F4
      { step: 46, pitch: 392, lane: 2 }, // G4
      { step: 48, pitch: 440, lane: 3 }, // A4
      { step: 50, pitch: 466, lane: 2 }, // A#4
      { step: 52, pitch: 523, lane: 1 }, // C5
      { step: 54, pitch: 587, lane: 0 }, // D5
      { step: 56, pitch: 659, lane: 1 }, // E5
      { step: 58, pitch: 698, lane: 2 }, // F5
      { step: 60, pitch: 784, lane: 3 }  // G5
    ]
  }
];

// --- AUDIO ENGINE ---
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.bpm = 120;
    this.bassPattern = [];
    this.melodyPattern = [];
    this.nextNoteTime = 0.0;
    this.stepIndex = 0;
    this.schedulerTimer = null;
    this.stepDuration = 0.0;
    this.onBeat = null; // callback for animations
    this.beatsCount = 0;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  start(songIndex, onBeatCallback) {
    this.init();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    
    const song = SONGS[songIndex];
    this.bpm = song.bpm;
    this.bassPattern = song.bassPattern;
    this.melodyPattern = song.melody;
    this.onBeat = onBeatCallback;
    
    this.stepDuration = 60.0 / this.bpm / 4.0; // 16th note duration
    this.isPlaying = true;
    this.nextNoteTime = this.ctx.currentTime + 0.1;
    this.stepIndex = 0;
    this.beatsCount = 0;

    this.schedulerTimer = setInterval(() => this.scheduler(), 25);
  }

  stop() {
    this.isPlaying = false;
    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
  }

  scheduler() {
    while (this.nextNoteTime < this.ctx.currentTime + 0.1) {
      this.scheduleStep(this.stepIndex, this.nextNoteTime);
      this.nextNoteTime += this.stepDuration;
      this.stepIndex = (this.stepIndex + 1) % 64;
    }
  }

  scheduleStep(step, time) {
    // Drum Patterns
    const isQuarter = step % 4 === 0;
    const isOffbeat = step % 4 === 2;

    // Kick: Four on the floor
    if (isQuarter) {
      this.playKick(time);
      if (this.onBeat) {
        // Trigger beat callback slightly in advance / matching
        setTimeout(() => this.onBeat(this.beatsCount++), (time - this.ctx.currentTime) * 1000);
      }
    }

    // Snare: 2 and 4 (beats 1, 3 in 0-indexed)
    if (step % 8 === 4) {
      this.playSnare(time);
    }

    // Hi-hat: offbeats
    if (isOffbeat || (step % 2 === 1 && Math.random() > 0.6)) {
      this.playHihat(time);
    }

    // Synth Bass
    if (step % 2 === 0 && this.bassPattern.length > 0) {
      const midiNote = this.bassPattern[Math.floor(step / 2) % this.bassPattern.length];
      const hz = this.midiToHz(midiNote);
      this.playBass(hz, time, this.stepDuration * 1.8);
    }

    // Melodic Synth: plays pattern defined in song
    const leadNote = this.melodyPattern.find(n => n.step === step);
    if (leadNote) {
      this.playLead(leadNote.pitch, time, this.stepDuration * 2);
    }
  }

  midiToHz(midi) {
    return 440.0 * Math.pow(2.0, (midi - 69.0) / 12.0);
  }

  // Synth oscillators builders
  playKick(time) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.frequency.setValueAtTime(150, time);
    osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.25);

    gain.gain.setValueAtTime(1.0, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);

    osc.start(time);
    osc.stop(time + 0.25);
  }

  playSnare(time) {
    const bufferSize = this.ctx.sampleRate * 0.18;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1000;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.5, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(time);
    noise.stop(time + 0.18);
  }

  playHihat(time) {
    const bufferSize = this.ctx.sampleRate * 0.04;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 8000;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.12, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(time);
    noise.stop(time + 0.04);
  }

  playBass(pitch, time, duration) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(pitch, time);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(250, time);
    filter.frequency.exponentialRampToValueAtTime(800, time + 0.04);
    filter.frequency.exponentialRampToValueAtTime(150, time + duration);

    gain.gain.setValueAtTime(0.35, time);
    gain.gain.linearRampToValueAtTime(0.28, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(time);
    osc.stop(time + duration);
  }

  playLead(pitch, time, duration) {
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(pitch, time);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(pitch * 1.006, time);

    gain.gain.setValueAtTime(0.22, time);
    gain.gain.linearRampToValueAtTime(0.18, time + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(time);
    osc1.stop(time + duration);

    osc2.start(time);
    osc2.stop(time + duration);
  }

  // SFX for note hit plucks
  playHitSound(lane) {
    if (!this.ctx) return;
    const time = this.ctx.currentTime;
    const pitches = [523.25, 587.33, 659.25, 783.99]; // C5, D5, E5, G5
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitches[lane], time);

    gain.gain.setValueAtTime(0.3, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(time);
    osc.stop(time + 0.15);
  }
}

// --- RHYTHM GAME ENGINE ---
class GameEngine {
  constructor() {
    this.audio = new AudioEngine();
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');
    
    this.state = 'menu'; // menu, playing, results
    this.selectedSong = 0;
    this.selectedDiff = 'normal';
    
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.hits = { perfect: 0, great: 0, good: 0, miss: 0 };
    
    this.startTime = 0;
    this.notes = [];
    this.particles = [];
    this.laneFlashes = [0, 0, 0, 0]; // Visual trigger states
    
    this.beatPulse = 0; // Visual background pulse
    this.activeSongDuration = 20.0; // Play time per round (seconds)
    
    this.bindEvents();
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
  }

  resizeCanvas() {
    this.canvas.width = 1280;
    this.canvas.height = 720;
  }

  bindEvents() {
    // Start Screen
    document.getElementById('song-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-song]');
      if (!btn) return;
      document.querySelectorAll('#song-list .btn-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      this.selectedSong = parseInt(btn.dataset.song);
    });

    document.getElementById('diff-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-diff]');
      if (!btn) return;
      document.querySelectorAll('#diff-list .btn-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      this.selectedDiff = btn.dataset.diff;
    });

    document.getElementById('play-button').addEventListener('click', () => this.startGame());
    
    // Results Screen
    document.getElementById('restart-button').addEventListener('click', () => this.startGame());
    document.getElementById('menu-button').addEventListener('click', () => this.showMenu());

    // Keyboard Play inputs
    window.addEventListener('keydown', (e) => {
      if (this.state !== 'playing') return;
      const index = LANE_KEYS.indexOf(e.code);
      if (index !== -1) {
        e.preventDefault();
        this.laneFlashes[index] = 1.0; // Full glow
        this.checkHit(index);
      }
    });

    window.addEventListener('keyup', (e) => {
      if (this.state !== 'playing') return;
      const index = LANE_KEYS.indexOf(e.code);
      if (index !== -1) {
        this.laneFlashes[index] = 0.5; // Half glow fade
      }
    });
  }

  startGame() {
    this.audio.init();
    this.showScreen('loading-screen');
    
    setTimeout(() => {
      this.score = 0;
      this.combo = 0;
      this.maxCombo = 0;
      this.hits = { perfect: 0, great: 0, good: 0, miss: 0 };
      this.particles = [];
      this.laneFlashes = [0, 0, 0, 0];
      
      this.updateHud();
      this.generateChart();
      
      const song = SONGS[this.selectedSong];
      document.getElementById('hud-song-title').textContent = song.title;
      document.getElementById('hud-song-desc').textContent = song.description;
      
      this.showScreen('game-screen');
      this.state = 'playing';
      
      // Start music
      this.audio.start(this.selectedSong, (beatIndex) => {
        this.beatPulse = 1.0; // Trigger background flash on bass drum
      });
      
      this.startTime = this.audio.ctx.currentTime;
      this.lastFrameTime = performance.now();
      
      requestAnimationFrame((t) => this.gameLoop(t));
    }, 1000);
  }

  generateChart() {
    const song = SONGS[this.selectedSong];
    const duration = this.activeSongDuration;
    const stepDuration = 60.0 / song.bpm / 4.0;
    this.notes = [];
    
    let noteId = 0;
    const scrollDelay = 2.0; // time in seconds it takes a note to reach bottom

    // Procedural track charts based on song metadata
    let noteSpacing = 4; // Step interval spacing for notes
    if (this.selectedDiff === 'easy') noteSpacing = 8;
    if (this.selectedDiff === 'hard') noteSpacing = 2;

    const totalSteps = Math.floor(duration / stepDuration);
    
    for (let step = 8; step < totalSteps - 4; step++) {
      // 1. Map song melody notes
      const melodyNote = song.melody.find(n => n.step === (step % 64));
      if (melodyNote && step % noteSpacing === 0) {
        const loopOffset = Math.floor(step / 64) * 64 * stepDuration;
        const targetTime = scrollDelay + (melodyNote.step * stepDuration) + loopOffset;
        
        this.notes.push({
          id: noteId++,
          time: targetTime,
          lane: melodyNote.lane,
          hit: null
        });
      } 
      // 2. Map beat accents for denser gameplay on Hard difficulty
      else if (this.selectedDiff === 'hard' && step % 4 === 0 && Math.random() > 0.5) {
        const targetTime = scrollDelay + (step * stepDuration);
        const lane = Math.floor(Math.random() * 4);
        
        this.notes.push({
          id: noteId++,
          time: targetTime,
          lane: lane,
          hit: null
        });
      }
    }

    // Sort notes chronologically
    this.notes.sort((a, b) => a.time - b.time);
  }

  showScreen(id) {
    document.querySelectorAll('.screen, .loading-overlay').forEach(el => el.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
  }

  showMenu() {
    this.state = 'menu';
    this.showScreen('start-screen');
  }

  gameLoop(now) {
    if (this.state !== 'playing') return;
    
    const delta = (now - this.lastFrameTime) / 1000;
    this.lastFrameTime = now;
    
    const currentTime = this.audio.ctx.currentTime - this.startTime;
    
    this.update(currentTime, delta);
    this.draw(currentTime);
    
    // Check if song has finished
    if (currentTime > this.activeSongDuration + 2.5) {
      this.endGame();
    } else {
      requestAnimationFrame((t) => this.gameLoop(t));
    }
  }

  update(currentTime, delta) {
    // 1. Decay visual effects
    this.beatPulse = Math.max(0, this.beatPulse - delta * 4);
    for (let i = 0; i < 4; i++) {
      this.laneFlashes[i] = Math.max(0, this.laneFlashes[i] - delta * 5);
    }
    
    // 2. Auto miss notes that went past judgment boundary
    this.notes.forEach(note => {
      if (note.hit === null && currentTime - note.time > JUDGMENT.GOOD) {
        note.hit = 'miss';
        this.triggerJudgment('miss');
        this.combo = 0;
        this.hits.miss++;
        this.updateHud();
      }
    });

    // 3. Update active particles
    this.particles.forEach(p => {
      p.x += p.vx * delta;
      p.y += p.vy * delta;
      p.alpha = Math.max(0, p.alpha - delta * p.decay);
      p.size = Math.max(0.1, p.size - delta * 2);
    });
    this.particles = this.particles.filter(p => p.alpha > 0);
  }

  checkHit(lane) {
    const currentTime = this.audio.ctx.currentTime - this.startTime;
    
    // Find closest unhit note in the target lane
    const targetNotes = this.notes.filter(n => n.lane === lane && n.hit === null);
    if (targetNotes.length === 0) return;
    
    const closestNote = targetNotes[0];
    const diff = Math.abs(closestNote.time - currentTime);
    
    if (diff > JUDGMENT.GOOD) {
      // Too early, ignore
      return;
    }
    
    // Process rating
    let rating = 'miss';
    let pts = 0;
    
    if (diff <= JUDGMENT.PERFECT) {
      rating = 'perfect';
      pts = 1000;
    } else if (diff <= JUDGMENT.GREAT) {
      rating = 'great';
      pts = 750;
    } else if (diff <= JUDGMENT.GOOD) {
      rating = 'good';
      pts = 400;
    }
    
    closestNote.hit = rating;
    this.audio.playHitSound(lane);
    
    if (rating !== 'miss') {
      this.combo++;
      if (this.combo > this.maxCombo) this.maxCombo = this.combo;
      this.score += pts + Math.floor(this.combo * 1.5);
      this.hits[rating]++;
      this.spawnParticles(lane, rating);
    } else {
      this.combo = 0;
      this.hits.miss++;
    }
    
    this.triggerJudgment(rating);
    this.updateHud();
  }

  spawnParticles(lane, rating) {
    const startX = 340 + lane * 200; // Screen X at the judgment bottom line
    const startY = 620; // Judgment Y line
    
    const count = rating === 'perfect' ? 30 : rating === 'great' ? 18 : 8;
    const color = LANE_COLORS[lane];
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI + Math.PI; // Upwards explosion
      const speed = 100 + Math.random() * 250;
      this.particles.push({
        x: startX + (Math.random() * 80 - 40),
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 4 + Math.random() * 6,
        color: color,
        alpha: 1.0,
        decay: 1.5 + Math.random() * 2
      });
    }
  }

  triggerJudgment(rating) {
    const el = document.getElementById('judgment-text');
    el.className = `judgment-text ${rating}`;
    el.textContent = rating;
    
    // Force DOM reflow to restart CSS animation
    el.classList.remove('animate');
    void el.offsetWidth;
    el.classList.add('animate');
    
    const comboEl = document.getElementById('combo-text');
    const countEl = document.getElementById('combo-count');
    
    if (this.combo >= 3) {
      countEl.textContent = this.combo;
      comboEl.classList.add('active');
    } else {
      comboEl.classList.remove('active');
    }
  }

  updateHud() {
    // Score
    document.getElementById('hud-score').textContent = String(this.score).padStart(6, '0');
    
    // Accuracy
    const totalHits = this.hits.perfect + this.hits.great + this.hits.good + this.hits.miss;
    let accuracy = 100.00;
    if (totalHits > 0) {
      const weightedSum = (this.hits.perfect * 100) + (this.hits.great * 80) + (this.hits.good * 50);
      accuracy = weightedSum / totalHits;
    }
    document.getElementById('hud-accuracy').textContent = accuracy.toFixed(2) + '%';
  }

  draw(currentTime) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    
    ctx.clearRect(0, 0, w, h);
    
    // 1. Draw glowing background grid reacting to beats
    ctx.save();
    ctx.fillStyle = '#05050c';
    ctx.fillRect(0, 0, w, h);
    
    const pulseRadius = 150 + this.beatPulse * 200;
    const pulseGrad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, pulseRadius);
    pulseGrad.addColorStop(0, `rgba(157, 78, 221, ${0.05 + this.beatPulse * 0.15})`);
    pulseGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = pulseGrad;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
    
    // 2. 3D perspective setup
    const horizonY = 180;
    const bottomY = 620;
    const centerX = w / 2;
    
    // Draw 3D road border
    ctx.beginPath();
    ctx.moveTo(centerX - 100, horizonY);
    ctx.lineTo(centerX + 100, horizonY);
    ctx.lineTo(centerX + 480, bottomY);
    ctx.lineTo(centerX - 480, bottomY);
    ctx.closePath();
    ctx.fillStyle = 'rgba(10, 10, 20, 0.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.15)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw Lane lines diverging from vanishing point
    const laneBottomWidth = 200; // width of each lane at the bottom
    const bottomStartX = centerX - 2 * laneBottomWidth;
    
    for (let i = 0; i <= 4; i++) {
      const bottomX = bottomStartX + i * laneBottomWidth;
      const horizonX = centerX - 100 + i * 50;
      
      ctx.beginPath();
      ctx.moveTo(horizonX, horizonY);
      ctx.lineTo(bottomX, bottomY);
      ctx.strokeStyle = i === 0 || i === 4 ? 'rgba(0, 242, 254, 0.4)' : 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = i === 0 || i === 4 ? 4 : 2;
      ctx.stroke();
    }
    
    // 3. Draw Lane press flashes
    for (let i = 0; i < 4; i++) {
      if (this.laneFlashes[i] > 0) {
        const x1 = bottomStartX + i * laneBottomWidth;
        const x2 = x1 + laneBottomWidth;
        const hx1 = centerX - 100 + i * 50;
        const hx2 = hx1 + 50;
        
        const grad = ctx.createLinearGradient(centerX, horizonY, centerX, bottomY);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, `${LANE_COLORS[i]}22`);
        
        ctx.beginPath();
        ctx.moveTo(hx1, horizonY);
        ctx.lineTo(hx2, horizonY);
        ctx.lineTo(x2, bottomY);
        ctx.lineTo(x1, bottomY);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }
    }
    
    // 4. Draw Judgment line at the bottom
    ctx.beginPath();
    ctx.moveTo(bottomStartX - 20, bottomY);
    ctx.lineTo(bottomStartX + 4 * laneBottomWidth + 20, bottomY);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 4;
    ctx.stroke();
    
    // Glowing borders for the judgment bar
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#00f2fe';
    ctx.strokeStyle = '#00f2fe';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.shadowBlur = 0; // reset shadow
    
    // 5. Draw Falling Notes
    const scrollDelay = 2.0; // matches generator time
    this.notes.forEach(note => {
      if (note.hit !== null) return;
      
      const timeRemaining = note.time - currentTime;
      if (timeRemaining < -0.2 || timeRemaining > scrollDelay) return;
      
      // Calculate depth value z (1 = horizon, 0 = hit line)
      const z = Math.max(0, timeRemaining / scrollDelay);
      
      // Calculate 3D perspective coordinates
      const noteY = horizonY + (bottomY - horizonY) * (1 - z);
      
      // X start and width projection
      const startX = bottomStartX + note.lane * laneBottomWidth;
      const endX = startX + laneBottomWidth;
      const projStartX = centerX - 100 + note.lane * 50 + (startX - (centerX - 100 + note.lane * 50)) * (1 - z);
      const projWidth = 50 + (laneBottomWidth - 50) * (1 - z);
      
      const noteWidth = projWidth * 0.9;
      const noteHeight = 16 * (0.2 + 0.8 * (1 - z));
      
      // Draw neon note
      ctx.save();
      ctx.shadowBlur = 10 + (1 - z) * 15;
      ctx.shadowColor = LANE_COLORS[note.lane];
      ctx.fillStyle = LANE_COLORS[note.lane];
      
      // Rounded neon bar
      this.drawRoundRect(
        ctx, 
        projStartX + (projWidth - noteWidth) / 2, 
        noteY - noteHeight / 2, 
        noteWidth, 
        noteHeight, 
        noteHeight / 2
      );
      ctx.fill();
      ctx.restore();
    });
    
    // 6. Draw particles
    this.particles.forEach(p => {
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  drawRoundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  endGame() {
    this.state = 'results';
    this.audio.stop();
    
    // Show stats
    const song = SONGS[this.selectedSong];
    document.getElementById('result-song-info').textContent = `${song.title} (${this.selectedDiff.toUpperCase()})`;
    document.getElementById('result-score').textContent = String(this.score).padStart(6, '0');
    document.getElementById('result-max-combo').textContent = this.maxCombo;
    
    const totalHits = this.hits.perfect + this.hits.great + this.hits.good + this.hits.miss;
    let accuracy = 100.00;
    if (totalHits > 0) {
      const weightedSum = (this.hits.perfect * 100) + (this.hits.great * 80) + (this.hits.good * 50);
      accuracy = weightedSum / totalHits;
    }
    document.getElementById('result-accuracy').textContent = accuracy.toFixed(2) + '%';
    
    document.getElementById('result-perfect').textContent = this.hits.perfect;
    document.getElementById('result-great').textContent = this.hits.great;
    document.getElementById('result-good').textContent = this.hits.good;
    document.getElementById('result-miss').textContent = this.hits.miss;
    
    // Set Rank letter
    let rank = 'F';
    if (accuracy >= 98) rank = 'S';
    else if (accuracy >= 90) rank = 'A';
    else if (accuracy >= 80) rank = 'B';
    else if (accuracy >= 65) rank = 'C';
    
    const rankEl = document.getElementById('result-rank');
    rankEl.className = `rank-letter ${rank}`;
    rankEl.textContent = rank;
    
    this.showScreen('results-screen');
  }
}

// Start game instance
window.addEventListener('load', () => {
  new GameEngine();
});
