from flask import Flask, jsonify, request
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

# Base de datos simulada de juegos
GAMES_DATABASE = [
    {"id": 1, "titulo": "The Legend of Zelda", "tipo": "Aventura", "anio": 2017, "calificacion": 9.5},
    {"id": 2, "titulo": "God of War", "tipo": "Acción", "anio": 2018, "calificacion": 9.2},
    {"id": 3, "titulo": "Elden Ring", "tipo": "RPG", "anio": 2022, "calificacion": 9.8},
    {"id": 4, "titulo": "FIFA 23", "tipo": "Deportes", "anio": 2023, "calificacion": 7.5},
    {"id": 5, "titulo": "Civilization VI", "tipo": "Estrategia", "anio": 2016, "calificacion": 8.9},
    {"id": 6, "titulo": "Halo Infinite", "tipo": "Shooter", "anio": 2021, "calificacion": 8.3},
    {"id": 7, "titulo": "Super Mario Odyssey", "tipo": "Plataformas", "anio": 2017, "calificacion": 9.7},
    {"id": 8, "titulo": "Portal 2", "tipo": "Puzzle", "anio": 2011, "calificacion": 9.6},
    {"id": 9, "titulo": "The Sims 4", "tipo": "Simulación", "anio": 2014, "calificacion": 7.8},
    {"id": 10, "titulo": "Forza Horizon 5", "tipo": "Carreras", "anio": 2021, "calificacion": 9.1},
]

@app.route('/')
def home():
    return jsonify({
        "service": "Game Recommendations API",
        "version": "1.0.0",
        "status": "running",
        "endpoints": {
            "/health": "Health check",
            "/recommendations": "Get game recommendations",
            "/recommendations/<game_id>": "Get recommendations based on game ID",
            "/stats": "Get statistics"
        }
    })

@app.route('/health')
def health():
    return jsonify({"status": "healthy", "service": "python-recommendations"})

@app.route('/recommendations', methods=['GET'])
def get_recommendations():
    """Obtener recomendaciones aleatorias de juegos"""
    count = request.args.get('count', default=3, type=int)
    recommendations = random.sample(GAMES_DATABASE, min(count, len(GAMES_DATABASE)))
    return jsonify({
        "recommendations": recommendations,
        "count": len(recommendations)
    })

@app.route('/recommendations/<int:game_id>', methods=['GET'])
def get_recommendations_by_game(game_id):
    """Obtener recomendaciones basadas en un juego específico"""
    # Buscar el juego
    game = next((g for g in GAMES_DATABASE if g["id"] == game_id), None)
    
    if not game:
        return jsonify({"error": "Game not found"}), 404
    
    # Filtrar juegos del mismo tipo
    same_type = [g for g in GAMES_DATABASE if g["tipo"] == game["tipo"] and g["id"] != game_id]
    
    # Si no hay suficientes del mismo tipo, agregar juegos similares en calificación
    if len(same_type) < 3:
        similar_rating = [
            g for g in GAMES_DATABASE 
            if abs(g["calificacion"] - game["calificacion"]) <= 1.0 
            and g["id"] != game_id 
            and g not in same_type
        ]
        same_type.extend(similar_rating)
    
    # Tomar máximo 5 recomendaciones
    recommendations = same_type[:5]
    
    return jsonify({
        "based_on": game,
        "recommendations": recommendations,
        "count": len(recommendations),
        "criteria": f"Games similar to {game['titulo']} (same genre: {game['tipo']})"
    })

@app.route('/stats', methods=['GET'])
def get_stats():
    """Obtener estadísticas de la base de datos de juegos"""
    # Calcular estadísticas
    total_games = len(GAMES_DATABASE)
    avg_rating = sum(g["calificacion"] for g in GAMES_DATABASE) / total_games
    
    # Agrupar por tipo
    genres = {}
    for game in GAMES_DATABASE:
        genre = game["tipo"]
        if genre not in genres:
            genres[genre] = {"count": 0, "avg_rating": 0, "games": []}
        genres[genre]["count"] += 1
        genres[genre]["games"].append(game["titulo"])
        genres[genre]["avg_rating"] += game["calificacion"]
    
    # Calcular promedios por género
    for genre in genres:
        genres[genre]["avg_rating"] = round(genres[genre]["avg_rating"] / genres[genre]["count"], 2)
    
    # Juego mejor calificado
    best_game = max(GAMES_DATABASE, key=lambda x: x["calificacion"])
    
    return jsonify({
        "total_games": total_games,
        "average_rating": round(avg_rating, 2),
        "best_rated": best_game,
        "genres": genres,
        "year_range": {
            "oldest": min(g["anio"] for g in GAMES_DATABASE),
            "newest": max(g["anio"] for g in GAMES_DATABASE)
        }
    })

@app.route('/recommendations/by-genre/<genre>', methods=['GET'])
def get_recommendations_by_genre(genre):
    """Obtener recomendaciones por género"""
    filtered_games = [g for g in GAMES_DATABASE if g["tipo"].lower() == genre.lower()]
    
    if not filtered_games:
        return jsonify({"error": f"No games found for genre: {genre}"}), 404
    
    # Ordenar por calificación
    filtered_games.sort(key=lambda x: x["calificacion"], reverse=True)
    
    return jsonify({
        "genre": genre,
        "recommendations": filtered_games,
        "count": len(filtered_games)
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
