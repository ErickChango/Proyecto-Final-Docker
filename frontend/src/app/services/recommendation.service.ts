import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RecommendationService {
  private apiUrl = `${environment.pythonApiUrl}`;

  constructor(private http: HttpClient) {}

  getRecommendations(count: number = 3): Observable<any> {
    return this.http.get(`${this.apiUrl}/recommendations?count=${count}`);
  }

  getRecommendationsByGame(gameId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/recommendations/${gameId}`);
  }

  getStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats`);
  }

  getRecommendationsByGenre(genre: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/recommendations/by-genre/${genre}`);
  }
}
