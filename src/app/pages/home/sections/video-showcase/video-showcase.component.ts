import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { C63_YOUTUBE_VIDEO_ID } from '../../../../core/data/home.data';

@Component({
  selector: 'app-video-showcase',
  standalone: true,
  templateUrl: './video-showcase.component.html',
  styleUrl: './video-showcase.component.css',
})
export class VideoShowcaseComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly safeVideoUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${C63_YOUTUBE_VIDEO_ID}?rel=0&modestbranding=1`
  );
}