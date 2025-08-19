import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const trendingMovies = [
  { title: 'Captain America: Brave New World', year: '2025', image: 'https://miro.medium.com/v2/resize:fit:1400/0*4PnAjiB7dfuztlcd', hint: 'action superhero' },
  { title: 'Fantastic Four', year: '2025', image: 'https://m.media-amazon.com/images/M/MV5BOGM5MzA3MDAtYmEwMi00ZDNiLTg4MDgtMTZjOTc0ZGMyNTIwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg', hint: 'action superhero' },
  { title: 'Snow White', year: '2025', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoS1fbS34tBMXG-90-q3bGPSL6DtYdkolFSA&s', hint: 'fantasy musical' },
  { title: 'Elio', year: '2025', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLsqZKf9QyNvB9tAhtbUhB0nqgzjl81h06xA&s', hint: 'animation adventure' },
  { title: 'How to Train Your Dragon', year: '2025', image: 'https://image.tmdb.org/t/p/original/zcnh5s4sZLokulZ6hoXBzQuwf5q.jpg', hint: 'fantasy adventure' },
  { title: 'Superman', year: '2025', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2vX-H0eQy9VmpXj8RM8XJK-u2BvuONwRmVA&s', hint: 'action superhero' },
  { title: 'Blade', year: '2025', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Qd8oTrfzRkcdlKLqA_1pkXYEHsrSV2QmVg&s', hint: 'action horror' },
  { title: 'Coolie', year: '2025', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2E3EleR3aCvN9BHqbobAM_-vHcjffdHiaBA&s', hint: 'action thriller' },
  { title: 'War 2', year: '2025', image: 'https://i.pinimg.com/736x/ca/c5/9e/cac59e4da04c33082848e1a2cb30c043.jpg', hint: 'action thriller' },
  { title: 'F1', year: '2025', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYM-n43PQtpAwELvfISM3H80EOtio20To2qA&s', hint: 'sports drama' },
];

export default function TrendingPage() {
  return (
    <div className="w-full max-w-6xl space-y-8 text-center">
      <h1 className="font-headline text-5xl font-bold tracking-tight md:text-6xl">
        Trending in 2025
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {trendingMovies.map((movie) => (
          <Card key={movie.title} className="overflow-hidden border-primary/20 bg-card/50 shadow-lg flex flex-col">
            <CardContent className="p-0 flex-grow">
              <div className="aspect-[2/3] w-full">
                <Image
                  src={movie.image}
                  alt={`Poster for ${movie.title}`}
                  width={300}
                  height={450}
                  className="w-full h-full object-cover"
                  data-ai-hint={movie.hint}
                />
              </div>
              <div className="p-4 text-left">
                <p className="font-bold font-headline">{movie.title}</p>
                <p className="text-sm text-muted-foreground">{movie.year}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
