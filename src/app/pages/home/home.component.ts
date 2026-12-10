import { afterNextRender, Component, OnDestroy, OnInit } from '@angular/core';
import { SiteHeaderComponent } from '../../layout/site-header/site-header.component';
import { SiteFooterComponent } from '../../layout/site-footer/site-footer.component';
import { HeroComponent } from './sections/hero/hero.component';
import { GalleryComponent } from './sections/gallery/gallery.component';
import { AboutComponent } from './sections/about/about.component';
import { FeaturesComponent } from './sections/features/features.component';
import { SpecsComponent } from './sections/specs/specs.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { VideoShowcaseComponent } from './sections/video-showcase/video-showcase.component';
import { AudioService } from '../../core/services/audio.service';
import { ScrollAnimationService } from '../../core/services/scroll-animation.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    SiteHeaderComponent,
    SiteFooterComponent,
    HeroComponent,
    GalleryComponent,
    AboutComponent,
    FeaturesComponent,
    SpecsComponent,
    ExperienceComponent,
    VideoShowcaseComponent,
  ],
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit, OnDestroy {
  private revealObserver?: IntersectionObserver;
  private counterObserver?: IntersectionObserver;

  constructor(
    private readonly audioService: AudioService,
    private readonly scrollAnimationService: ScrollAnimationService
  ) {
    afterNextRender(() => {
      this.revealObserver = this.scrollAnimationService.observeRevealTargets();
      this.counterObserver = this.scrollAnimationService.observeAboutCounters((root) => {
        const statItems = root.querySelectorAll('.stat-item');
        statItems.forEach((item, index) => {
          setTimeout(() => {
            const numberElement = item.querySelector('.stat-number') as HTMLElement | null;
            const target = numberElement?.getAttribute('data-target');
            if (target && numberElement) {
              this.scrollAnimationService.animateCounter(
                numberElement,
                parseFloat(target),
                index === 2
              );
            }
          }, index * 200);
        });
      });
    });
  }

  ngOnInit(): void {
    this.audioService.playEngineSound();
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
    this.counterObserver?.disconnect();
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}