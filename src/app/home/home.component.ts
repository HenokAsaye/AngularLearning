import { Component,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeLocationComponent } from '../home-location/home-location.component';
import { HousingLocation } from '../housing-location';
import { HousingService } from '../housing.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,HomeLocationComponent],
  template: `
      <section>
        <form>
          <input type="text" placeholder ="Filter by city">
          <button class="primary">Search</button>
        </form>
      </section>
      <section class="results">
        <app-home-location *ngFor = "let housingLocation of housingLocationList" [housingLocation] = "housingLocation"></app-home-location>
      </section>
  `,
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  housingLocationList:HousingLocation[] = []
  housingService:HousingService = inject(HousingService)

  constructor(){
    this.housingLocationList = this.housingService.getAllHousingLocation()
  }
  
}
