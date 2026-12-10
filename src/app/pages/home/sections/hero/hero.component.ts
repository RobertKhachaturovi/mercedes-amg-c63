import { Component, output } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  readonly scrollToGallery = output<void>();

  onExploreGallery(): void {
    this.scrollToGallery.emit();
  }
}