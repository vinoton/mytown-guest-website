import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header implements OnInit, OnDestroy {
  isMenuOpen = signal(false);
  isPlanYourTrip = signal(false);
  private routerSubscription?: Subscription;

  constructor(private router: Router) {}

  ngOnInit() {
    this.updatePlanYourTripState(this.router.url);

    this.routerSubscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.isMenuOpen.set(false);
        this.updatePlanYourTripState(event.urlAfterRedirects);
      });
  }

  toggleMenu() {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  ngOnDestroy() {
    this.routerSubscription?.unsubscribe();
  }

  private updatePlanYourTripState(url: string) {
    const pathname = url.split('?')[0].split('#')[0];
    this.isPlanYourTrip.set(pathname === '/plan-your-trip');
  }
}
