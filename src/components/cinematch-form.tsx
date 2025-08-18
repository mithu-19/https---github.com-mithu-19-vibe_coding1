'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Clapperboard,
  Film,
  Loader2,
  User,
  Search,
  Sparkles,
  Wand2,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { getRecommendationsAction } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  genres: z.array(z.string()),
  directors: z.array(z.string()),
  actors: z.array(z.string()),
  preferences: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const genres = [
  'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 'Crime',
  'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror',
  'Musical', 'Mystery', 'Romance', 'Sci-Fi', 'Sport', 'Thriller', 'War',
  'Western', 'Dark Comedy',
];

const directors = [
    'Christopher Nolan', 'Quentin Tarantino', 'Martin Scorsese', 'Stanley Kubrick',
    'Alfred Hitchcock', 'Steven Spielberg', 'Coen Brothers', 'Paul Thomas Anderson',
    'Wes Anderson', 'Denis Villeneuve', 'Guillermo del Toro', 'Jordan Peele',
    'Greta Gerwig', 'Barry Jenkins', 'Chloé Zhao', 'Bong Joon-ho',
];

const actors = [
    'Tom Hanks', 'Meryl Streep', 'Leonardo DiCaprio', 'Denzel Washington',
    'Robert De Niro', 'Scarlett Johansson', 'Brad Pitt', 'Morgan Freeman',
    'Viola Davis', 'Anthony Hopkins', 'Cate Blanchett', 'Joaquin Phoenix',
    'Frances McDormand', 'Daniel Day-Lewis', 'Tilda Swinton', 'Samuel L. Jackson',
];

export function CineMatchForm() {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    defaultValues: {
      genres: [],
      directors: [],
      actors: [],
      preferences: '',
    },
  });

  const { watch, setValue, getValues } = form;
  const selectedGenres = watch('genres');
  const selectedDirectors = watch('directors');
  const selectedActors = watch('actors');

  const toggleSelection = (
    field: 'genres' | 'directors' | 'actors',
    value: string
  ) => {
    const currentValues = getValues(field);
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    setValue(field, newValues, { shouldDirty: true });
  };


  async function onSubmit() {
    setIsLoading(true);
    setRecommendations([]);

    const values = getValues();

    if (values.genres.length === 0) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Please select at least one genre.',
        });
        setIsLoading(false);
        return;
    }

    const result = await getRecommendationsAction({
      genres: values.genres.join(', '),
      directors: values.directors.join(', '),
      actors: values.actors.join(', '),
      preferences: values.preferences || '',
    });

    setIsLoading(false);

    if (result.success && result.data) {
      setRecommendations(result.data);
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  }

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          Films You've Loved
        </h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search films to add to your favorites..." className="pl-10" />
        </div>
      </header>

      <div className="space-y-4">
        <h2 className="font-headline text-2xl font-bold">Favorite Genres</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {genres.map((genre) => (
                <Button
                    key={genre}
                    variant={selectedGenres.includes(genre) ? 'default' : 'secondary'}
                    onClick={() => toggleSelection('genres', genre)}
                    className="justify-center"
                >
                    {genre}
                </Button>
            ))}
        </div>
      </div>
      
      <div className="space-y-4">
        <h2 className="font-headline text-2xl font-bold">Favorite Directors</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {directors.map((director) => (
                <Button
                    key={director}
                    variant={selectedDirectors.includes(director) ? 'default' : 'secondary'}
                    onClick={() => toggleSelection('directors', director)}
                    className="justify-center"
                >
                    {director}
                </Button>
            ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-headline text-2xl font-bold">Favorite Actors</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {actors.map((actor) => (
                <Button
                    key={actor}
                    variant={selectedActors.includes(actor) ? 'default' : 'secondary'}
                    onClick={() => toggleSelection('actors', actor)}
                    className="justify-center"
                >
                    {actor}
                </Button>
            ))}
        </div>
      </div>
      
      <Button
        onClick={onSubmit}
        disabled={isLoading}
        className="!mt-12 w-full"
        size="lg"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          'Get Recommendations'
        )}
      </Button>

      {(isLoading || recommendations.length > 0) && (
        <div className="mt-8 w-full">
          <Card className="border-primary/20 bg-card/50 shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">
                Your CineMatches
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-6 w-5/6" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-6 w-4/6" />
                  <Skeleton className="h-6 w-full" />
                </div>
              ) : (
                <ol className="list-inside list-decimal space-y-3 text-lg">
                  {recommendations.map((rec, index) => (
                    <li
                      key={index}
                      className="transition-colors hover:text-primary"
                    >
                      {rec.replace(/^\d+\.\s*/, '')}
                    </li>
                  ))}
                </ol>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
