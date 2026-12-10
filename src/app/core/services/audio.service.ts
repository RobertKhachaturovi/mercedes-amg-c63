import { Injectable, OnDestroy } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AudioService implements OnDestroy {
  private audio: HTMLAudioElement;

  constructor() {
    this.audio = new Audio('https://www.sound-fishing.net/mp3/mercedes-c63-amg-engine-sound.mp3');
    this.audio.volume = 0.5;
    this.audio.loop = true;
  }

  playEngineSound(): void {
    this.audio.currentTime = 0;
    this.audio.play().catch(() => {
      this.audio.src = 'https://www.soundjay.com/mechanical/sounds/engine-starting-01.mp3';
      this.audio.play().catch((error) => console.warn('Fallback audio also failed:', error));
    });

    setTimeout(() => {
      this.audio.pause();
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio = null as unknown as HTMLAudioElement;
    }
  }
}