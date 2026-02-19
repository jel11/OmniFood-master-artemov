import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ViewEncapsulation,
  AfterViewInit,
  ElementRef,
  ViewChild,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.html',
  styleUrl: './app.css',
  encapsulation: ViewEncapsulation.None,
})
export class App implements AfterViewInit {
  navOpen = signal(false);
  isSticky = signal(false);
  currentYear = new Date().getFullYear();
  galleryItems = Array.from({ length: 12 }, (_, i) => i + 1);

  @ViewChild('heroSection') heroSection!: ElementRef;

  toggleNav() {
    this.navOpen.update((v) => !v);
  }

  scrollTo(href: string) {
    this.navOpen.set(false);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  ngAfterViewInit() {
    // Sticky navigation
    const obs = new IntersectionObserver(
      (entries) => {
        const ent = entries[0];
        this.isSticky.set(!ent.isIntersecting);
      },
      { root: null, threshold: 0, rootMargin: '-80px' }
    );

    if (this.heroSection) {
      obs.observe(this.heroSection.nativeElement);
    }

    // Safari flexbox gap check
    const flex = document.createElement('div');
    flex.style.display = 'flex';
    flex.style.flexDirection = 'column';
    flex.style.rowGap = '1px';
    flex.appendChild(document.createElement('div'));
    flex.appendChild(document.createElement('div'));
    document.body.appendChild(flex);
    const isSupported = flex.scrollHeight === 1;
    flex.parentNode?.removeChild(flex);
    if (!isSupported) document.body.classList.add('no-flexbox-gap');
  }

  onSubmit(event: Event) {
    event.preventDefault();
  }
}
