import { Component, signal } from '@angular/core';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Header } from './header/header';

@Component({
  imports: [RouterOutlet, Header, Footer],
  providers: [{ provide: LocationStrategy, useClass: HashLocationStrategy }],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('mytown-guest-website');
}
