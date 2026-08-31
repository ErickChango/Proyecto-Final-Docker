import { Component, OnInit } from '@angular/core';
import { GameService } from './services/game.service';
import { RecommendationService } from './services/recommendation.service';
import { Game } from './models/game.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Game Library Manager';
  games: Game[] = [];
  recommendations: any[] = [];
  stats: any = null;
  backendStatus = 'Conectando...';
  pythonStatus = 'Conectando...';
  loading = true;
  error = '';

  constructor(
    private gameService: GameService,
    private recommendationService: RecommendationService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    
    // Cargar juegos del backend
    this.gameService.getAllGames().subscribe({
      next: (data: Game[]) => {
        this.games = data;
        this.backendStatus = '✅ Conectado';
        console.log('Juegos cargados:', data);
      },
      error: (err: any) => {
        this.backendStatus = '❌ Error de conexión';
        console.error('Error al cargar juegos:', err);
        this.error = 'No se pudo conectar al backend Spring Boot';
      }
    });

    // Cargar recomendaciones de Python
    this.recommendationService.getRecommendations(5).subscribe({
      next: (data: any) => {
        this.recommendations = data;
        this.pythonStatus = '✅ Conectado';
        console.log('Recomendaciones cargadas:', data);
      },
      error: (err: any) => {
        this.pythonStatus = '❌ Error de conexión';
        console.error('Error al cargar recomendaciones:', err);
      }
    });

    // Cargar estadísticas de Python
    this.recommendationService.getStats().subscribe({
      next: (data: any) => {
        this.stats = data;
        console.log('Estadísticas cargadas:', data);
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error al cargar estadísticas:', err);
        this.loading = false;
      }
    });
  }
}
