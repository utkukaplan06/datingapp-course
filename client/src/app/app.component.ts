import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavComponent } from './nav/nav.component';
import {
  trigger,
  transition,
  style,
  query,
  animate,
  group
} from '@angular/animations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        style({ position: 'relative' }),

        query(
          ':enter, :leave',
          [
            style({
              position: 'absolute',
              width: '100%'
            })
          ],
          { optional: true }
        ),

        query(
          ':enter',
          [
            style({
              opacity: 0,
              transform: 'translateY(15px)'
            })
          ],
          { optional: true }
        ),

        group([
          query(
            ':leave',
            [
              animate(
                '200ms ease-out',
                style({
                  opacity: 0,
                  transform: 'translateY(-15px)'
                })
              )
            ],
            { optional: true }
          ),

          query(
            ':enter',
            [
              animate(
                '250ms ease-out',
                style({
                  opacity: 1,
                  transform: 'translateY(0)'
                })
              )
            ],
            { optional: true }
          )
        ])
      ])
    ])
  ]
})
export class AppComponent {
  title = 'DatingApp';

  prepareRoute(outlet: RouterOutlet) {
    return outlet?.activatedRouteData?.['animation'];
  }
}