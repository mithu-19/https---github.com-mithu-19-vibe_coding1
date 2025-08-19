import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const trendingMovies = [
  { title: 'Dune: Part Two', year: '2024', image: 'https://placehold.co/300x450.png', hint: 'sci-fi desert' },
  { title: 'The Holdovers', year: '2023', image: 'https://placehold.co/300x450.png', hint: 'drama comedy' },
  { title: 'Oppenheimer', year: '2023', image: 'https://placehold.co/300x450.png', hint: 'biography history' },
  { title: 'Past Lives', year: '2023', image: 'https://placehold.co/300x450.png', hint: 'romance drama' },
  { title: 'Anatomy of a Fall', year: '2023', image: 'https://placehold.co/300x450.png', hint: 'crime thriller' },
  { title: 'Poor Things', year: '2023', image: 'https://placehold.co/300x450.png', hint: 'sci-fi romance' },
  { title: 'Killers of the Flower Moon', year: '2023', image: 'https://placehold.co/300x450.png', hint: 'crime drama' },
  { title: 'Spider-Man: Across the Spider-Verse', year: '2023', image: 'https://placehold.co/300x450.png', hint: 'animation action' },
  { title: 'Godzilla Minus One', year: '2023', image: 'https://placehold.co/300x450.png', hint: 'monster action' },
  { title: 'The Zone of Interest', year: '2023', image: 'https://placehold.co/300x450.png', hint: 'history drama' },
];

export default function TrendingPage() {
  return (
    <div className="w-full max-w-6xl space-y-8 text-center">
      <h1 className="font-headline text-5xl font-bold tracking-tight md:text-6xl">
        Recently Trending
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {trendingMovies.map((movie) => (
          <Card key={movie.title} className="overflow-hidden border-primary/20 bg-card/50 shadow-lg">
            <CardContent className="p-0">
              <Image
                src={movie.image}
                alt={`Poster for ${movie.title}`}
                width={300}
                height={450}
                className="w-full h-auto object-cover"
                data-ai-hint={movie.hint}
              />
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
