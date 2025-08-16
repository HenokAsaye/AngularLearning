import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HousingLocation } from '../housing-location';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-home-location',
  standalone: true,
  imports: [CommonModule,RouterModule],
  template: `
    <section>
      <img class="listing-photo" [src] = "housingLocation.photo" alt = "name of the image is {{housingLocation.name}}}"/>
      <h2 class="listing-header">{{housingLocation.name}}</h2>
      <p class="listing-location">{{housingLocation.city}}, {{housingLocation.state}}</p>
      <a [routerLink]="['/details', housingLocation.id]">Learnmore</a>
    </section>
  `,
  styleUrls: ['./home-location.component.css']
})
export class HomeLocationComponent {
  @Input() housingLocation!:HousingLocation;
}
