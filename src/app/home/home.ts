import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
   maskX = 0;

  maskY = 0;

  showMask = false;

  moveMask(event: MouseEvent) {

    const rect =
    (event.currentTarget as HTMLElement)
    .getBoundingClientRect();

    this.maskX =
    event.clientX - rect.left;

    this.maskY =
    event.clientY - rect.top;
  }

  showCursorMask() {

    this.showMask = true;
  }

  hideCursorMask() {

    this.showMask = false;
  }

  scrollToContact() {
    const section =
    document.getElementById('contact');

    section?.scrollIntoView({
      behavior: 'smooth'
    });
  }
}
