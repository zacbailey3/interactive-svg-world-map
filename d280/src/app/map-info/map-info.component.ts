import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-map-info',
  imports: [CommonModule],
  templateUrl: './map-info.component.html',
  styleUrls: ['./map-info.component.css']
})
export class MapInfoComponent implements OnInit {
  @Input() country: any;  

  constructor() {}

  ngOnInit(): void {
    console.log('Recieved country', this.country)
  }
}