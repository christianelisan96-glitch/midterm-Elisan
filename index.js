const expres = require ('express');
const app = express();
const port = 3000;
const data = {
    movies: [
        { Id: "301", Title: "Inception", Director: "Christopher Nolan", Genre: "Science Fiction", ReleaseYear: "2010", Runtime_min:"148", Rating: "8.8"},
        { Id: "302", Title: "the Shawshank Redemption", Director: "Frank darabont", Genre: "Drama", ReleaseYear: "1994", Runtime_min: "142", Rating: "9.3"},
        { Id: "303", Title: "Pulp Fiction", Director: "Quentin Tarantina", Genre: "Crime", ReleaseYear: "1994", Runtime_min:"154", Rating: "8.9"},
        { Id: "304", Title: "The Dark Knight", Director: "Christopher Nolan", Genre: "Superhero", ReleaseYear: "2008", Runtime_min: "152", Rating: "9.0"},
        { Id: "305", Title: "Forrest Gump", Director: "Robert Zemeckis", Genre: "Drama", ReleaseYear: "1994", Runtime_min:"142", Rating: "8.8"},
        { Id: "306", Title: "The Matrix", Director: "Lana and Lilly Wachowski", Genre: "Science Fiction", ReleaseYear: "1999", Runtime_min: "136", Rating: "8.7"},
        { Id: "307", Title: "Fight Club", Director: "David Fincher", Genre: "Drama", ReleaseYear: "1999", Runtime_min:"139", Rating: "8.8"},
        { Id: "308", Title: "Interstellar", Director: "Christopher Nolan", Genre: "Science Fiction", ReleaseYear: "2014", Runtime_min: "169", Rating: "8.7"},
        { Id: "309", Title: "Goodfellas", Director: "Martin Scorsese", Genre: "Crime", ReleaseYear: "1990", Runtime_min:"146", Rating: "8.7"},
    ]
}

      app.get("/api/developer", (res,req) =>{
        res.status (200).json({developer: "Christian Clark Elisan", Year: "3rd Year", });
      });
        app.get ("/api/movies", (res,req) =>{
            res.status (200).json(data.movies);
    

            console.log (list_of_all_movies);
            res.status (200).json (list_of_all_movies);
      });
      app.get("/api/movies/genre/crime", (res,req) =>{
        res.status (200).json(data.genre);
        console.log(Crime_genre);
        res.status (200).json(Crime_genre);
      });
      app.get ("/api/movies/id", (res, req) =>{
        res.status (200).json















    


