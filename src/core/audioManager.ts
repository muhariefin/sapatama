import { LocalizedText, MusicThemeMode, SchoolRegion } from '../types/game';

/**
 * 100% original, copyright-free (royalty-free procedural Web Audio API) Nusantara
 * music & ambient soundscape engine tailored to each Indonesian school social location
 * (3T, Desa, Kabupaten, Kota Kecil, Kota Besar) and narrative scene mood.
 */

export interface RegionalMusicPalette {
  id: SchoolRegion;
  label: LocalizedText;
  instrumentTag: LocalizedText;
  tempoMs: number;
  // 4-bar chord progressions in Hz for each mood
  chords: Record<'school_morning' | 'calm_indoor' | 'outdoor_breeze' | 'tension_soft', number[][]>;
  melodyScale: number[];
  timbre: 'suling_sasando' | 'gamelan_slendro' | 'angklung_wood' | 'lofi_piano' | 'urban_rhodes';
}

export const REGIONAL_MUSIC_PALETTES: Record<SchoolRegion, RegionalMusicPalette> = {
  '3t': {
    id: '3t',
    label: { id: '3T • Suling & Sasando Pesisir', en: '3T • Coastal Bamboo Flute & Sasando' },
    instrumentTag: { id: 'Suling Bambu • Sasando • Semilir Alam', en: 'Bamboo Flute • Harp • Breeze' },
    tempoMs: 2550,
    timbre: 'suling_sasando',
    // Pelog-pentatonic warm coastal voicing (C D E G A)
    melodyScale: [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5],
    chords: {
      school_morning: [
        [196.0, 261.63, 329.63, 392.0],
        [220.0, 261.63, 329.63, 440.0],
        [174.61, 261.63, 329.63, 392.0],
        [196.0, 293.66, 392.0, 440.0],
      ],
      calm_indoor: [
        [220.0, 261.63, 329.63, 392.0],
        [196.0, 261.63, 293.66, 392.0],
        [164.81, 220.0, 261.63, 329.63],
        [196.0, 261.63, 329.63, 392.0],
      ],
      outdoor_breeze: [
        [196.0, 293.66, 329.63, 392.0],
        [220.0, 293.66, 392.0, 440.0],
        [196.0, 261.63, 329.63, 440.0],
        [164.81, 246.94, 329.63, 392.0],
      ],
      tension_soft: [
        [220.0, 261.63, 329.63],
        [196.0, 261.63, 293.66],
        [164.81, 220.0, 293.66],
        [196.0, 246.94, 293.66],
      ],
    },
  },
  desa: {
    id: 'desa',
    label: { id: 'Desa • Gamelan Slendro & Pagi', en: 'Rural • Soft Slendro Gamelan & Dawn' },
    instrumentTag: { id: 'Gender Slendro • Akustik Pedesaan', en: 'Soft Gamelan • Rural Acoustic' },
    tempoMs: 2650,
    timbre: 'gamelan_slendro',
    // Slendro-inspired gentle pentatonic (C D F G A)
    melodyScale: [523.25, 587.33, 698.46, 783.99, 880.0],
    chords: {
      school_morning: [
        [174.61, 261.63, 349.23, 440.0],
        [196.0, 293.66, 392.0, 440.0],
        [174.61, 220.0, 293.66, 349.23],
        [196.0, 261.63, 349.23, 392.0],
      ],
      calm_indoor: [
        [146.83, 220.0, 293.66, 349.23],
        [174.61, 261.63, 349.23, 392.0],
        [196.0, 261.63, 349.23, 440.0],
        [146.83, 220.0, 261.63, 349.23],
      ],
      outdoor_breeze: [
        [196.0, 261.63, 349.23, 392.0],
        [174.61, 261.63, 293.66, 392.0],
        [220.0, 293.66, 349.23, 440.0],
        [196.0, 293.66, 349.23, 392.0],
      ],
      tension_soft: [
        [146.83, 220.0, 261.63],
        [174.61, 220.0, 293.66],
        [196.0, 261.63, 293.66],
        [146.83, 196.0, 261.63],
      ],
    },
  },
  kabupaten: {
    id: 'kabupaten',
    label: { id: 'Kabupaten • Angklung & Piano Kayu', en: 'Regency • Warm Angklung & Wood Piano' },
    instrumentTag: { id: 'Angklung Marimba • Piano Hangat', en: 'Wooden Angklung • Warm Keys' },
    tempoMs: 2350,
    timbre: 'angklung_wood',
    melodyScale: [440.0, 493.88, 554.37, 659.25, 739.99, 880.0],
    chords: {
      school_morning: [
        [220.0, 277.18, 329.63, 415.3],
        [185.0, 220.0, 277.18, 329.63],
        [146.83, 220.0, 277.18, 369.99],
        [164.81, 246.94, 329.63, 415.3],
      ],
      calm_indoor: [
        [185.0, 220.0, 277.18, 329.63],
        [146.83, 220.0, 277.18, 329.63],
        [164.81, 246.94, 293.66, 369.99],
        [220.0, 277.18, 329.63, 369.99],
      ],
      outdoor_breeze: [
        [146.83, 220.0, 293.66, 369.99],
        [164.81, 246.94, 329.63, 415.3],
        [185.0, 277.18, 329.63, 440.0],
        [164.81, 246.94, 293.66, 369.99],
      ],
      tension_soft: [
        [185.0, 220.0, 277.18],
        [164.81, 220.0, 246.94],
        [146.83, 185.0, 220.0],
        [164.81, 196.0, 246.94],
      ],
    },
  },
  kota_kecil: {
    id: 'kota_kecil',
    label: { id: 'Kota Kecil • Piano Lo-Fi & Vibrafon', en: 'Small Town • Cozy Lo-Fi Piano & Vibes' },
    instrumentTag: { id: 'Piano Akustik • Vibrafon Senja', en: 'Acoustic Piano • Soft Vibraphone' },
    tempoMs: 2400,
    timbre: 'lofi_piano',
    melodyScale: [523.25, 587.33, 659.25, 739.99, 783.99, 987.77],
    chords: {
      school_morning: [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66, 392.0],
      ],
      calm_indoor: [
        [293.66, 349.23, 440.0, 523.25],
        [196.0, 246.94, 329.63, 392.0],
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
      ],
      outdoor_breeze: [
        [196.0, 246.94, 293.66, 369.99],
        [164.81, 196.0, 246.94, 293.66],
        [261.63, 329.63, 392.0, 493.88],
        [293.66, 369.99, 440.0, 523.25],
      ],
      tension_soft: [
        [220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66],
        [174.61, 220.0, 261.63],
        [164.81, 196.0, 246.94],
      ],
    },
  },
  kota_besar: {
    id: 'kota_besar',
    label: { id: 'Kota Besar • Neo-Rhodes Urban', en: 'Metro City • Modern Neo-Rhodes Chill' },
    instrumentTag: { id: 'Rhodes Elektrik • Chill-Hop Halus', en: 'Neo-Rhodes • Soft Urban Pulse' },
    tempoMs: 2150,
    timbre: 'urban_rhodes',
    melodyScale: [466.16, 523.25, 587.33, 698.46, 783.99, 932.33],
    chords: {
      school_morning: [
        [233.08, 293.66, 349.23, 440.0], // BbMaj7
        [196.0, 233.08, 293.66, 349.23], // Gm7
        [261.63, 311.13, 392.0, 466.16], // Cm7
        [174.61, 220.0, 261.63, 349.23], // F7sus
      ],
      calm_indoor: [
        [261.63, 311.13, 392.0, 466.16],
        [174.61, 220.0, 293.66, 349.23],
        [233.08, 293.66, 349.23, 440.0],
        [196.0, 233.08, 293.66, 349.23],
      ],
      outdoor_breeze: [
        [233.08, 293.66, 349.23, 440.0],
        [261.63, 329.63, 392.0, 466.16],
        [293.66, 349.23, 440.0, 523.25],
        [196.0, 246.94, 293.66, 392.0],
      ],
      tension_soft: [
        [196.0, 233.08, 293.66],
        [174.61, 207.65, 261.63],
        [155.56, 196.0, 233.08],
        [146.83, 174.61, 220.0],
      ],
    },
  },
};

class AudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private currentTrack: 'school_morning' | 'calm_indoor' | 'outdoor_breeze' | 'tension_soft' | null =
    'school_morning';
  private activeRegion: SchoolRegion = 'kabupaten';
  private themeMode: MusicThemeMode = 'auto';
  private muted = false;
  private volume = 0.6;
  private stepIdx = 0;

  private resolvePalette(): RegionalMusicPalette {
    const key: SchoolRegion = this.themeMode === 'auto' ? this.activeRegion : this.themeMode;
    return REGIONAL_MUSIC_PALETTES[key] ?? REGIONAL_MUSIC_PALETTES.kabupaten;
  }

  public getActivePalette(): RegionalMusicPalette {
    return this.resolvePalette();
  }

  private ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = 0.34;
      this.bgmGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.42;
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public unlock() {
    this.ensureContext();
    if (!this.muted && this.currentTrack && this.loopTimer === null) {
      this.restartLoop();
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (!muted) {
      this.ensureContext();
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.05);
    }
    if (!muted && this.currentTrack && this.loopTimer === null) {
      this.restartLoop();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.muted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public isMuted() {
    return this.muted;
  }

  public setRegionTheme(region: SchoolRegion, mode?: MusicThemeMode) {
    const prevKey = this.resolvePalette().id;
    this.activeRegion = region;
    if (mode !== undefined) {
      this.themeMode = mode;
    }
    const nextKey = this.resolvePalette().id;
    if (prevKey !== nextKey && this.currentTrack && this.loopTimer !== null) {
      this.restartLoop();
    }
  }

  public playSfx(type: 'tap' | 'choice' | 'hub_select' | 'launch' | 'bell' | string) {
    if (this.muted) return;
    this.ensureContext();
    if (!this.ctx || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    if (type === 'choice' || type === 'launch') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.08);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    } else if (type === 'hub_select') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(554.37, now + 0.06);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(290, now + 0.05);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    }

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    peakGain: number,
    wave: OscillatorType,
    attack = 0.08,
    filterHz = 1800,
    detuneCents = 0
  ) {
    if (!this.ctx || !this.bgmGain) return;
    const now = this.ctx.currentTime + startOffset;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    if (detuneCents !== 0) osc.detune.setValueAtTime(detuneCents, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterHz, now);
    filter.Q.value = 0.8;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.bgmGain);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private playSoftBreeze(duration: number, peak = 0.015) {
    if (!this.ctx || !this.bgmGain) return;
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 2.4;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 520;
    filter.Q.value = 1.2;

    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + duration * 0.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.bgmGain);
    src.start(now);
  }

  private restartLoop() {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (!this.currentTrack) return;

    const palette = this.resolvePalette();
    const chords = palette.chords[this.currentTrack] ?? palette.chords.school_morning;
    this.stepIdx = 0;

    const playBar = () => {
      if (this.muted || !this.ctx || !this.bgmGain || this.ctx.state !== 'running') return;
      const bar = this.stepIdx;
      const chord = chords[bar % chords.length];
      this.stepIdx += 1;

      const mel = palette.melodyScale;
      const melNote1 = mel[(bar * 2) % mel.length];
      const melNote2 = mel[(bar * 2 + 2) % mel.length];

      if (palette.timbre === 'suling_sasando') {
        // Sasando warm plucked arpeggio
        chord.forEach((f, idx) => {
          this.playTone(f, idx * 0.16, 1.9, 0.065 / (idx * 0.35 + 1), 'triangle', 0.02, 1600);
        });
        // Breathy bamboo suling phrase
        this.playTone(melNote1, 0.42, 1.35, 0.045, 'sine', 0.24, 1200, 4);
        this.playTone(melNote2, 1.42, 1.05, 0.036, 'sine', 0.2, 1150, -3);
        if (bar % 2 === 0) this.playSoftBreeze(2.2, 0.014);
      } else if (palette.timbre === 'gamelan_slendro') {
        // Gentle metallophone gender/saron shimmer + soft gong bass
        this.playTone(chord[0] * 0.5, 0, 2.45, 0.07, 'sine', 0.04, 420);
        chord.forEach((f, idx) => {
          this.playTone(f, idx * 0.28, 1.75, 0.055, 'sine', 0.015, 2200);
          // Subtle metallic overtone
          this.playTone(f * 2.01, idx * 0.28, 0.9, 0.016, 'triangle', 0.01, 2600);
        });
        this.playTone(melNote1, 0.85, 1.4, 0.038, 'sine', 0.02, 2400);
      } else if (palette.timbre === 'angklung_wood') {
        // Woody paired angklung shimmer + warm pad
        chord.forEach((f, idx) => {
          this.playTone(f, idx * 0.14, 1.95, 0.06 / (idx * 0.25 + 1), 'triangle', 0.03, 1400);
          this.playTone(f, idx * 0.14 + 0.11, 0.45, 0.032, 'sine', 0.015, 1500);
        });
        this.playTone(melNote1, 0.65, 0.55, 0.035, 'triangle', 0.02, 1800);
        this.playTone(melNote2, 1.25, 0.75, 0.032, 'triangle', 0.02, 1800);
      } else if (palette.timbre === 'lofi_piano') {
        // Cozy warm acoustic piano chords + vibraphone bell accent
        chord.forEach((f, idx) => {
          this.playTone(f, idx * 0.07, 2.1, 0.058 / (idx * 0.25 + 1), 'triangle', 0.025, 1300, idx % 2 === 0 ? 3 : -3);
        });
        this.playTone(melNote1, 0.9, 1.2, 0.032, 'sine', 0.02, 2100);
      } else {
        // Urban Neo-Rhodes jazzy electric piano + subtle warm pulse
        chord.forEach((f, idx) => {
          this.playTone(f, idx * 0.04, 1.95, 0.055 / (idx * 0.2 + 1), 'sine', 0.03, 1600, 5);
          this.playTone(f * 2, idx * 0.04, 0.65, 0.014, 'triangle', 0.02, 2000);
        });
        // Subtle soft off-beat pulse
        this.playTone(chord[0] * 0.5, 0.0, 0.45, 0.06, 'sine', 0.01, 240);
        this.playTone(chord[0] * 0.5, 1.05, 0.45, 0.045, 'sine', 0.01, 240);
        this.playTone(melNote2, 1.35, 0.7, 0.026, 'sine', 0.02, 1900);
      }
    };

    this.loopTimer = window.setInterval(playBar, palette.tempoMs);
    playBar();
  }

  public setBgm(trackId: string | null) {
    const normalized =
      trackId === 'school_morning' ||
      trackId === 'calm_indoor' ||
      trackId === 'outdoor_breeze' ||
      trackId === 'tension_soft'
        ? trackId
        : trackId
          ? 'school_morning'
          : null;

    if (normalized === this.currentTrack && this.loopTimer !== null) return;
    this.currentTrack = normalized;
    if (!normalized) {
      if (this.loopTimer !== null) {
        window.clearInterval(this.loopTimer);
        this.loopTimer = null;
      }
      return;
    }
    this.restartLoop();
  }
}

export const audioManager = new AudioManager();
