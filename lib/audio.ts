class AudioManager {
  private audioContext: AudioContext | null = null;
  private sounds: { [key: string]: AudioBuffer } = {};
  private bgmAudio: HTMLAudioElement | null = null;
  private speechAudio: HTMLAudioElement | null = null;

  private initAudioContext() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.audioContext;
  }

  private async createTone(frequency: number, duration: number, type: OscillatorType = 'sine'): Promise<AudioBuffer> {
    const audioContext = this.initAudioContext();
    const sampleRate = audioContext.sampleRate;
    const length = sampleRate * duration;
    const buffer = audioContext.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;
      let value = 0;
      
      switch (type) {
        case 'sine':
          value = Math.sin(2 * Math.PI * frequency * t);
          break;
        case 'square':
          value = Math.sin(2 * Math.PI * frequency * t) > 0 ? 1 : -1;
          break;
        case 'triangle':
          value = (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * frequency * t));
          break;
      }
      
      // Envelope (fade in/out to prevent clicks)
      const fadeTime = 0.01; // 10ms fade
      const fadeInSamples = fadeTime * sampleRate;
      const fadeOutSamples = fadeTime * sampleRate;
      
      if (i < fadeInSamples) {
        value *= i / fadeInSamples;
      } else if (i > length - fadeOutSamples) {
        value *= (length - i) / fadeOutSamples;
      }
      
      data[i] = value * 0.3; // Volume control
    }

    return buffer;
  }

  private async playBuffer(buffer: AudioBuffer) {
    const audioContext = this.initAudioContext();
    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContext.destination);
    source.start();
  }

  async playClickSound() {
    try {
      if (!this.sounds.click) {
        this.sounds.click = await this.createTone(800, 0.1, 'sine');
      }
      await this.playBuffer(this.sounds.click);
    } catch (error) {
      console.warn('Click sound failed:', error);
    }
  }

  async playCorrectSound() {
    try {
      if (!this.sounds.correct) {
        // Create a pleasant chord progression for correct answer
        const audioContext = this.initAudioContext();
        const sampleRate = audioContext.sampleRate;
        const duration = 0.5;
        const length = sampleRate * duration;
        const buffer = audioContext.createBuffer(1, length, sampleRate);
        const data = buffer.getChannelData(0);

        // Play a major chord (C-E-G)
        const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5
        
        for (let i = 0; i < length; i++) {
          const t = i / sampleRate;
          let value = 0;
          
          frequencies.forEach(freq => {
            value += Math.sin(2 * Math.PI * freq * t) / frequencies.length;
          });
          
          // Envelope
          const fadeTime = 0.05;
          const fadeInSamples = fadeTime * sampleRate;
          const fadeOutSamples = fadeTime * sampleRate;
          
          if (i < fadeInSamples) {
            value *= i / fadeInSamples;
          } else if (i > length - fadeOutSamples) {
            value *= (length - i) / fadeOutSamples;
          }
          
          data[i] = value * 0.2;
        }
        
        this.sounds.correct = buffer;
      }
      await this.playBuffer(this.sounds.correct);
    } catch (error) {
      console.warn('Correct sound failed:', error);
    }
  }

  async playIncorrectSound() {
    try {
      if (!this.sounds.incorrect) {
        this.sounds.incorrect = await this.createTone(200, 0.3, 'square');
      }
      await this.playBuffer(this.sounds.incorrect);
    } catch (error) {
      console.warn('Incorrect sound failed:', error);
    }
  }

  async playGameCompleteSound() {
    try {
      if (!this.sounds.complete) {
        // Create a victory fanfare
        const audioContext = this.initAudioContext();
        const sampleRate = audioContext.sampleRate;
        const duration = 1.5;
        const length = sampleRate * duration;
        const buffer = audioContext.createBuffer(1, length, sampleRate);
        const data = buffer.getChannelData(0);

        // Victory melody frequencies
        const melody = [
          { freq: 523.25, start: 0, duration: 0.2 },    // C5
          { freq: 659.25, start: 0.2, duration: 0.2 },  // E5
          { freq: 783.99, start: 0.4, duration: 0.2 },  // G5
          { freq: 1046.5, start: 0.6, duration: 0.4 },  // C6
        ];
        
        melody.forEach(note => {
          const startSample = note.start * sampleRate;
          const endSample = (note.start + note.duration) * sampleRate;
          
          for (let i = startSample; i < endSample && i < length; i++) {
            const t = (i - startSample) / sampleRate;
            const noteLength = note.duration;
            
            let value = Math.sin(2 * Math.PI * note.freq * t);
            
            // Note envelope
            const fadeTime = 0.02;
            const fadeInSamples = fadeTime * sampleRate;
            const fadeOutSamples = fadeTime * sampleRate;
            const noteLengthSamples = noteLength * sampleRate;
            
            if (t * sampleRate < fadeInSamples) {
              value *= (t * sampleRate) / fadeInSamples;
            } else if (t * sampleRate > noteLengthSamples - fadeOutSamples) {
              value *= (noteLengthSamples - (t * sampleRate)) / fadeOutSamples;
            }
            
            data[i] += value * 0.15;
          }
        });
        
        this.sounds.complete = buffer;
      }
      await this.playBuffer(this.sounds.complete);
    } catch (error) {
      console.warn('Game complete sound failed:', error);
    }
  }

  // BGM再生
  async playBGM() {
    try {
      if (!this.bgmAudio) {
        this.bgmAudio = new Audio('/audio/music4.wav');
        this.bgmAudio.loop = true;
        this.bgmAudio.volume = 0.3;
      }
      await this.bgmAudio.play();
    } catch (error) {
      console.warn('BGM play failed:', error);
    }
  }

  // BGM停止
  stopBGM() {
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.bgmAudio.currentTime = 0;
    }
  }

  // 「よくできたね」音声再生
  async playGoodJobSound() {
    try {
      if (!this.speechAudio) {
        this.speechAudio = new Audio('/audio/speech.wav');
        this.speechAudio.volume = 0.8;
      }
      await this.speechAudio.play();
    } catch (error) {
      console.warn('Good job sound failed:', error);
    }
  }
}

export const audioManager = new AudioManager();