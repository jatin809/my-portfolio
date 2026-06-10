import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  downloadResume() {
  window.open('/resume/jatin-resume.pdf', '_blank');
}
}
