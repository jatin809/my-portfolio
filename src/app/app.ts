import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Home } from './home/home';
import { About } from './about/about';
import { Projects } from './projects/projects';
import { Footer } from './footer/footer';
import { Skills } from './skills/skills';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header,Home,About,Projects,Skills,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app');
}
