import { Directive, ElementRef, inject, input, OnDestroy, OnInit } from '@angular/core';

@Directive({ selector: '[reveal]' })
export class Reveal implements OnInit, OnDestroy {
  delai = input(0, { alias: 'revealDelay' });
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit() {
    const node = this.el.nativeElement;
    node.classList.add('reveal');
    node.style.transitionDelay = `${this.delai()}ms`;

    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('visible');
        this.observer?.disconnect();
      }
    }, { threshold: 0.15 });

    this.observer.observe(node);
  }

  ngOnDestroy() { this.observer?.disconnect(); }

}
