import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Feature } from '../../../../core/models/feature.model';

@Component({
  selector: 'app-feature-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feature-modal.component.html',
  styleUrl: './feature-modal.component.css',
})
export class FeatureModalComponent {
  readonly isOpen = input<boolean>(false);
  readonly feature = input<Feature | null>(null);
  readonly closed = output<void>();

  onOverlayClick(): void {
    this.closed.emit();
  }

  onContentClick(event: MouseEvent): void {
    event.stopPropagation();
  }

  onCloseClick(): void {
    this.closed.emit();
  }
}