// skills.component.ts

import {
  AfterViewInit,
  Component,
  ElementRef
} from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrls: ['./skills.css']
})

export class Skills implements AfterViewInit {

  constructor(
    private el: ElementRef
  ) {}

  ngAfterViewInit(): void {

    const observer = new IntersectionObserver((entries) => {

      entries.forEach((entry) => {

        if(entry.isIntersecting){

          entry.target.classList.add('show');
        }

      });

    }, {
      threshold: 0.2
    });

    /* HEADER */

    const header =
    this.el.nativeElement.querySelector('.skills-header');

    observer.observe(header);

    /* SKILL ITEMS */

    const items =
    this.el.nativeElement.querySelectorAll('.skill-item');

    items.forEach((item: HTMLElement, index: number) => {

      item.style.transitionDelay =
      `${index * 0.08}s`;

      observer.observe(item);
    });
  }
}