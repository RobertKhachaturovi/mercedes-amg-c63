import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

@Component({
  selector: 'app-gallery',
  standalone: true,
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css',
})
export class GalleryComponent implements AfterViewInit, OnDestroy {
  @ViewChild('cubeElement') cubeElement!: ElementRef<HTMLDivElement>;

  private rotateY = 0;
  private isDragging = false;
  private startX = 0;
  private autoRotateInterval?: ReturnType<typeof setInterval>;
  private readonly onMouseUp = () => this.endDrag();
  private readonly onMouseMove = (event: MouseEvent) => this.onMouseDrag(event);

  ngAfterViewInit(): void {
    this.setupCubeInteraction();
  }

  ngOnDestroy(): void {
    document.removeEventListener('mouseup', this.onMouseUp);
    document.removeEventListener('mousemove', this.onMouseMove);
    if (this.autoRotateInterval) {
      clearInterval(this.autoRotateInterval);
    }
  }

  private setupCubeInteraction(): void {
    const cube = this.cubeElement?.nativeElement;
    if (!cube) {
      return;
    }

    cube.addEventListener('mousedown', (event) => {
      this.isDragging = true;
      this.startX = event.clientX;
      cube.style.cursor = 'grabbing';
    });

    document.addEventListener('mouseup', this.onMouseUp);
    document.addEventListener('mousemove', this.onMouseMove);

    let touchStartX = 0;

    cube.addEventListener('touchstart', (event) => {
      touchStartX = event.touches[0].clientX;
      this.isDragging = true;
    });

    cube.addEventListener('touchend', () => {
      this.isDragging = false;
    });

    cube.addEventListener('touchmove', (event) => {
      if (!this.isDragging) {
        return;
      }
      event.preventDefault();
      const deltaX = event.touches[0].clientX - touchStartX;
      this.rotateY += deltaX * 0.5;
      this.applyRotation(cube);
      touchStartX = event.touches[0].clientX;
    });

    this.autoRotateInterval = setInterval(() => {
      if (!this.isDragging) {
        this.rotateY += 0.5;
        this.applyRotation(cube);
      }
    }, 50);
  }

  private onMouseDrag(event: MouseEvent): void {
    const cube = this.cubeElement?.nativeElement;
    if (!this.isDragging || !cube) {
      return;
    }

    const deltaX = event.clientX - this.startX;
    this.rotateY += deltaX * 0.5;
    this.applyRotation(cube);
    this.startX = event.clientX;
  }

  private endDrag(): void {
    this.isDragging = false;
    const cube = this.cubeElement?.nativeElement;
    if (cube) {
      cube.style.cursor = 'grab';
    }
  }

  private applyRotation(cube: HTMLDivElement): void {
    cube.style.transform = `rotateY(${this.rotateY}deg) rotateX(10deg)`;
  }
}