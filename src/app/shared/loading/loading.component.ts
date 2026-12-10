import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { timer } from 'rxjs';

@Component({
  selector: 'app-loading',
  standalone: true,
  template: `
    @if (isLoading()) {
      <div class="loading-overlay" (animationend)="finishLoading($event)">
        <div class="animation-container">
          <div class="road"></div>
          <img src="c63-car.png" alt="Mercedes C63 AMG" class="car" />
        </div>
      </div>
    }
  `,
  styles: [
    `
      .loading-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        opacity: 1;
        visibility: visible;
        animation: overlay-out 0.5s ease 3.5s forwards;
      }

      .animation-container {
        position: relative;
        width: 80%;
        max-width: 800px;
        height: 200px;
      }

      .car {
        position: absolute;
        bottom: 20px;
        right: -150px;
        width: 300px;
        height: auto;
        display: block;
        animation: drive 4s forwards;
      }

      .road {
        position: absolute;
        bottom: 50px;
        width: 100%;
        height: 8px;
        background-color: #333;
        border-radius: 4px;
        animation: fadeRoad 3s forwards;
      }

      @keyframes drive {
        0% {
          transform: translateX(0);
        }
        20% {
          transform: translateX(-20vw);
        }
        100% {
          transform: translateX(-150vw);
          opacity: 0.5;
        }
      }

      @keyframes fadeRoad {
        0% {
          opacity: 1;
        }
        80% {
          opacity: 1;
        }
        100% {
          opacity: 0;
        }
      }

      @keyframes overlay-out {
        to {
          opacity: 0;
          visibility: hidden;
        }
      }
    `,
  ],
})
export class LoadingComponent {
  private readonly destroyRef = inject(DestroyRef);

  readonly isLoading = signal(true);

  constructor() {
    timer(4000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.finishLoading());
  }

  finishLoading(event?: AnimationEvent): void {
    if (event && event.animationName !== 'overlay-out') {
      return;
    }

    if (this.isLoading()) {
      this.isLoading.set(false);
    }
  }
}