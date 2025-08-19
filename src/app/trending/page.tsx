import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const trendingMovies = [
  { title: 'Joker: Folie à Deux', year: '2024', image: 'https://placehold.co/300x450.png', hint: 'musical thriller' },
  { title: 'Gladiator 2', year: '2024', image: 'https://placehold.co/300x450.png', hint: 'action drama' },
  { title: 'Wicked', year: '2024', image: 'https://placehold.co/300x450.png', hint: 'fantasy musical' },
  { title: 'Mufasa: The Lion King', year: '2024', image: 'https://placehold.co/300x450.png', hint: 'animation adventure' },
  { title: 'Captain America: Brave New World', year: '2025', image: 'https://placehold.co/300x450.png', hint: 'action superhero' },
  { title: 'Venom: The Last Dance', year: '2024', image: 'https://placehold.co/300x450.png', hint: 'action sci-fi' },
  { title: 'Beetlejuice Beetlejuice', year: '2024', image: 'https://placehold.co/300x450.png', hint: 'comedy fantasy' },
  { title: 'The Lord of the Rings: The War of the Rohirrim', year: '2024', image: 'https://placehold.co/300x450.png', hint: 'animation fantasy' },
  { title: 'A Real Pain', year: '2024', image: 'https://placehold.co/300x450.png', hint: 'comedy drama' },
  { title: 'Twisters', year: '2024', image: 'https://placehold.co/300x450.png', hint: 'action disaster' },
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
