import { Component, OnInit } from '@angular/core';
import { GameService } from './services/game.service';
import { RecommendationService } from './services/recommendation.service';
import { Game } from './models/game.model';

@Component({
  selector: 'app-root',
  template: `
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; padding: 20px;">
      <div style="background: white; border-radius: 20px; padding: 40px; max-width: 1000px; margin: 0 auto;">
        <h1 style="color: #667eea; font-size: 3rem; margin-bottom: 10px; text-align: center;">🎮 Game Library Manager</h1>
        <p style="text-align: center; color: #999; margin-bottom: 30px;">Sistema de Gestión de Medios con Microservicios</p>
        
        <!-- Sección de estadísticas -->
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 30px;">
          <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; text-align: center;">
            <h3 style="color: #667eea; margin: 0;">{{ games.length }}</h3>
            <p style="color: #666; margin: 5px 0 0 0;">Juegos Registrados</p>
          </div>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; text-align: center;">
            <h3 style="color: #667eea; margin: 0;">{{ recommendations.length }}</h3>
            <p style="color: #666; margin: 5px 0 0 0;">Recomendaciones</p>
          </div>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; text-align: center;">
            <h3 style="color: #667eea; margin: 0;">{{ stats?.total_games || 0 }}</h3>
            <p style="color: #666; margin: 5px 0 0 0;">DB Python</p>
          </div>
        </div>

        <!-- Estado de servicios -->
        <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; margin-bottom: 20px;">
          <h3 style="color: #4caf50; margin: 0 0 10px 0;">✅ Estado de Servicios</h3>
          <p style="margin: 5px 0; color: #666;">
            <strong>Backend Spring Boot:</strong> {{ backendStatus }}
          </p>
          <p style="margin: 5px 0; color: #666;">
            <strong>Python Flask:</strong> {{ pythonStatus }}
          </p>
          <p style="margin: 5px 0; color: #666;">
            <strong>Frontend Angular:</strong> Activo
          </p>
        </div>

        <!-- Lista de juegos -->
        <div *ngIf="games.length > 0" style="margin-bottom: 20px;">
          <h3 style="color: #667eea; margin-bottom: 15px;">📚 Juegos en el Sistema</h3>
          <div *ngFor="let game of games" style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 10px;">
            <h4 style="margin: 0 0 5px 0; color: #333;">{{ game.titulo }}</h4>
            <p style="margin: 0; color: #666; font-size: 0.9rem;">
              Tipo: {{ game.tipo }} | Año: {{ game.anio }} | Calificación: {{ game.calificacion }}/10
            </p>
          </div>
        </div>

        <!-- Recomendaciones de Python -->
        <div *ngIf="recommendations.length > 0">
          <h3 style="color: #667eea; margin-bottom: 15px;">🎯 Recomendaciones de Python</h3>
          <div *ngFor="let rec of recommendations" style="background: #fff3e0; padding: 15px; border-radius: 8px; margin-bottom: 10px;">
            <h4 style="margin: 0 0 5px 0; color: #333;">{{ rec.title }}</h4>
            <p style="margin: 0; color: #666; font-size: 0.9rem;">
              Género: {{ rec.genre }} | Rating: {{ rec.rating }}/10 | Año: {{ rec.year }}
            </p>
          </div>
        </div>

        <!-- Mensaje si no hay datos -->
        <div *ngIf="games.length === 0 && !loading" style="text-align: center; padding: 40px; color: #999;">
          <p>No hay juegos registrados. La base de datos está limpia.</p>
          <p style="font-size: 0.9rem;">Usa la API REST para agregar juegos: POST http://localhost:8080/api/media</p>
        </div>

        <!-- Loading -->
        <div *ngIf="loading" style="text-align: center; padding: 40px; color: #667eea;">
          <p>Cargando datos de los servicios...</p>
        </div>

        <!-- Error -->
        <div *ngIf="error" style="background: #ffebee; padding: 15px; border-radius: 10px; color: #c62828;">
          <strong>⚠️ Error:</strong> {{ error }}
        </div>
      </div>
    </div>
  `,
  styles: []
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
