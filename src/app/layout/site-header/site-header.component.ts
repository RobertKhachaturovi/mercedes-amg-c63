import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css',
})
export class SiteHeaderComponent implements OnInit, OnDestroy {
  readonly isScrolled = signal(false);
  readonly menuOpen = signal(false);

  private readonly onScroll = () => {
    this.isScrolled.set(window.scrollY > 50);
  };

  ngOnInit(): void {
    this.setBodyScrollLocked(false);
    window.addEventListener('scroll', this.onScroll, { passive: true });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    this.setBodyScrollLocked(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) {
      this.closeMenu();
    }
  }

  toggleMenu(): void {
    const nextOpen = !this.menuOpen();
    this.menuOpen.set(nextOpen);
    this.setBodyScrollLocked(nextOpen);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    this.setBodyScrollLocked(false);
  }

  private setBodyScrollLocked(locked: boolean): void {
    document.body.style.overflow = locked ? 'hidden' : '';
  }
}