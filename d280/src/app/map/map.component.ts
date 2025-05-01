import { Component, EventEmitter, Output, AfterViewInit } from '@angular/core';
import { CountryApiService } from '../api-service/api.service';
import { MapInfoComponent } from '../map-info/map-info.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [MapInfoComponent, CommonModule],  
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css']
})
export class MapComponent implements AfterViewInit {
onMapClick($event: MouseEvent) {
throw new Error('Method not implemented.');
}
  countryDetails: any;  
  constructor(private countryAPI: CountryApiService) {}

  ngAfterViewInit(): void {
    const accessSVG = document.querySelector('svg');
    const allpaths = accessSVG?.querySelectorAll('path');

    allpaths?.forEach((path: SVGPathElement) => {
      path.addEventListener('click', this.selectedcountry.bind(this));
    });
  }

  selectedcountry(event: MouseEvent) {
    const path = event.target as SVGAElement;
    const countryID = path.id;
  
    console.log("Country Clicked", countryID);
  
    this.countryAPI.getCountryInfo(countryID).subscribe((data: any) => {
      const country = data[1][0];
  
      this.countryDetails = {
        name: country.name,
        capital: country.capitalCity,
        region: country.region.value,
        incomeLevel: country.incomeLevel.value,
        latitude: country.latitude,
        longitude: country.longitude
      };
  
      console.log("Country data:", this.countryDetails);
    });
  }
}