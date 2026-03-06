const fs = require('fs');
const { parser } = require('stream-json');
const { streamObject } = require('stream-json/streamers/StreamObject');

const extract = () => {
    const pipeline = fs.createReadStream('src/Mockeddata/games.json')
        .pipe(parser())
        .pipe(streamObject());

    let games = [];
    let index = 0;

    pipeline.on('data', data => {
        if (index >= 100) {
            pipeline.destroy();
            return;
        }

        // Each data is { key: string, value: object }
        // Structure expected:
        // "2539430": { "name": "...", "header_image": "...", "short_description": "...", "price_overview": { "final": 100 } }
        const g = data.value;

        // Fallbacks just in case
        const title = g.name || `Game ${index}`;
        const desc = g.short_description || "A very immersive and fantastic game that you must play to believe.";
        const price = g.price_overview && g.price_overview.final ? g.price_overview.final / 100 : Math.floor(Math.random() * 59) + 4.99;
        const image = g.header_image || "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800";
        const rating = parseFloat(((Math.random() * 2.0) + 3.0).toFixed(1)); // 3.0 to 5.0
        const catArray = g.categories || [{ "description": "Action" }];
        const category = Array.isArray(catArray) && catArray.length > 0 ? catArray[0].description : "Action";
        const releaseDate = g.release_date && g.release_date.date ? g.release_date.date : "2020-01-01";

        games.push({
            id: data.key,
            title,
            description: desc,
            price,
            image,
            rating,
            category,
            releaseDate
        });

        index++;
    });

    pipeline.on('close', () => {
        const code = `export interface Game {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  category: string;
  releaseDate: string;
}

export const gamesData: Game[] = ${JSON.stringify(games, null, 2)};
`;
        fs.writeFileSync('src/Mockeddata/gamesData.ts', code, 'utf8');
        console.log("Extraction complete! 100 Games Saved.");
    });

    pipeline.on('error', (err) => {
        console.error("Pipeline Error:", err);
    });
};

extract();
