import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FEATURES } from '../../../../core/data/home.data';
import { Feature } from '../../../../core/models/feature.model';
import { FeatureModalComponent } from './feature-modal.component';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule, FeatureModalComponent],
  templateUrl: './features.component.html',
  styleUrl: './features.component.css',
})
export class FeaturesComponent {
  readonly features = signal(FEATURES);
  readonly selectedFeature = signal<Feature | null>(null);
  readonly isModalOpen = signal(false);

  openFeatureModal(feature: Feature): void {
    this.selectedFeature.set(feature);
    this.isModalOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    this.isModalOpen.set(false);
    this.selectedFeature.set(null);
    document.body.style.overflow = '';
  }
}