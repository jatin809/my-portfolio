import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class Projects {

  projects = [

  {
    title: 'QR Code Generator',
    category: 'Angular',
    image: 'images/qr-img-1.png',
    description:
      'Generate custom QR codes instantly with download support and responsive design.',

    live: 'https://jatin809.github.io/QR-generater/',

    github: 'https://github.com/jatin809'
  },

  {
    title: 'Portfolio Website',
    category: 'Frontend',
    image: 'images/port.png',
    description:
      'Modern personal portfolio built using Angular with animations and responsive layout.',

    live: '',

    github: 'https://github.com/jatin809'
  },

  {
    title: 'FurnitureHub',
    category: 'UI Design',
    image: 'images/eco-web.png',
    description:
      'simple furniture website designed to showcase furniture products with a clean layout.',

    live: 'https://jatin809.github.io/FurnitureHub/',

    github: 'https://github.com/jatin809'
  },

  // {
  //   title: 'Prompt Marketplace',
  //   category: 'Web App',
  //   image: 'images/default.jpg',
  //   description:
  //     'Platform for discovering, sharing and selling AI prompts.',

  //   live: '',

  //   github: 'https://github.com/jatinsh9010-lab'
  // }

];
}