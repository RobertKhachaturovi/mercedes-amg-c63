import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ScrollAnimationService {
  observeRevealTargets(
    selector: string = 'section, .feature-card, .stat-item, .spec-row'
  ): IntersectionObserver {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    document.querySelectorAll(selector).forEach((el) => {
      observer.observe(el);
      this.revealIfInView(el);
    });

    window.addEventListener(
      'load',
      () => {
        document.querySelectorAll(selector).forEach((el) => this.revealIfInView(el));
      },
      { once: true }
    );

    return observer;
  }

  private revealIfInView(element: Element): void {
    const rect = element.getBoundingClientRect();
    const inView = rect.top < window.innerHeight - 80 && rect.bottom > 80;
    if (inView) {
      element.classList.add('animate-in');
    }
  }

  observeAboutCounters(onReveal: (root: Element) => void): IntersectionObserver {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onReveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: '0px',
      }
    );

    const aboutSection = document.querySelector('.about-section');
    if (aboutSection) {
      observer.observe(aboutSection);
    }

    return observer;
  }

  animateCounter(element: HTMLElement, target: number, isDecimal: boolean = false): void {
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toString();
    }, 16);
  }
}