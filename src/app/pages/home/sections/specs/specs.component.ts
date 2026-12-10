import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  SPEC_POINT_POSITIONS,
  SPECIFICATIONS,
  SPECS_CAR_IMAGE_URL,
} from '../../../../core/data/home.data';
import { Specification } from '../../../../core/models/specification.model';

@Component({
  selector: 'app-specs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './specs.component.html',
  styleUrl: './specs.component.css',
})
export class SpecsComponent {
  readonly specifications = signal(SPECIFICATIONS);
  readonly specsCarImageUrl = SPECS_CAR_IMAGE_URL;
  readonly activeSpecIndex = signal<number | null>(null);

  readonly activeSpecification = computed((): Specification | null => {
    const index = this.activeSpecIndex();
    if (index === null) {
      return null;
    }
    return this.specifications()[index] ?? null;
  });

  getSpecPointPosition(index: number): { x: number; y: number } {
    return SPEC_POINT_POSITIONS[index] ?? { x: 50, y: 50 };
  }

  private canUseHover(): boolean {
    return (
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches
    );
  }

  openSpec(index: number): void {
    if (this.canUseHover()) {
      this.activeSpecIndex.set(index);
    }
  }

  closeSpec(): void {
    if (this.canUseHover()) {
      this.activeSpecIndex.set(null);
    }
  }

  selectSpec(index: number, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    if (!this.canUseHover()) {
      this.activeSpecIndex.set(index);
    }
  }
}