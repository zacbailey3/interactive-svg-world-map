import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryApiService {
  private apiURL = 'https://api.worldbank.org/v2/country/';

  constructor(private http: HttpClient) {}

  getCountryInfo(countryCode: string): Observable<any> {
    return this.http.get(`${this.apiURL}${countryCode}?format=json`);
  }
}