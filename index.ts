import Fastify from "fastify"
import Sqlite3 from "better-sqlite3"
import cors from "@fastify/cors"

const fastify = Fastify();
fastify.register(cors);



fastify.get("/", (request, reply) =>{
    reply.send("hello world")
})





const db = Sqlite3("C:/Users/Chedy/Desktop/Bibliotheque musicale/api/database/music.sqlite")
db.exec(`
    create table if not exists artist(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        Name TEXT NOT NULL
        );
    
    CREATE TABLE IF NOT EXISTS ALBUM(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        year INTEGER NOT NULL,
        artist_id INTEGER NOT NULL, 
        FOREIGN KEY (artist_id) REFERENCES artist(id)
        );    
`)


fastify.get("/artists", (request,reply) => {
    const query = db.prepare("SELECT * FROM artist");
    const artists = query.all();
    reply.send(artists);
})

fastify.get("/albums", (request,reply) => {
    const query = db.prepare(`
        SELECT album.id, album.title, album.year, artist.name
        FROM album
        JOIN artist on album.artist_id = artist.id
        `);
    const albums = query.all();
    reply.send(albums);
})

fastify.post("/artists", (request,reply) => {
    const { name } = request.body as {name : string};
    const query = db.prepare("INSERT INTO artist (name) VALUES (?)");
    query.run(name);
    reply.code(201).send();
})


fastify.post("/albums", (request,reply) => {
    const { title, year, artist_id } = request.body as {title : string, year : number, artist_id : number  };
    const query = db.prepare("INSERT INTO album (title, year, artist_id ) VALUES (?, ?, ?)");
    query.run(title, year, artist_id);
    reply.code(201).send();
})



fastify.listen({port: 3000});