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
  PlusCircle,
  X,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { getRecommendationsAction } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import type { GenerateMovieRecommendationsOutput } from '@/ai/flows/generate-movie-recommendations';

const formSchema = z.object({
  genres: z.array(z.string()),
  directors: z.array(z.string()),
  actors: z.array(z.string()),
  preferences: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;
type Recommendation = GenerateMovieRecommendationsOutput['recommendations'][0];

const initialGenres = [
  'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 'Crime',
  'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror',
  'Musical', 'Mystery', 'Romance', 'Sci-Fi', 'Sport', 'Thriller', 'War',
  'Western', 'Dark Comedy', 'Dystopian Future', 'Court Drama', 'Found Footage',
  'Gore', 'Neo-Noir',
];

const initialDirectors = [
    'Satyajit Ray', 'Mani Ratnam', 'Ram', 'Christopher Nolan', 'Quentin Tarantino',
    'Martin Scorsese', 'Stanley Kubrick', 'Alfred Hitchcock', 'Steven Spielberg',
    'Wes Anderson', 'Denis Villeneuve', 'Guillermo del Toro', 'Bong Joon-ho',
    'David Lynch', 'Shankar', 'David Fincher',
];

const initialActors = [
    'Kamal Hassan',
    'Jackie Chan',
    'Mammootty',
    'Mohanlal',
    'Tom Hanks',
    'Vikram',
    'Irfan Khan',
    'Christian Bale',
    'Ranbir Kapoor',
    'Aamir Khan',
    'Leonardo DiCaprio',
    'Robert De Niro',
    'Scarlett Johansson',
    'Brad Pitt',
    'Morgan Freeman',
    'Joaquin Phoenix',
    'Daniel Day-Lewis',
    'Samuel L. Jackson',
    'Al Pacino',
    'Tom Cruise',
];

const UserInput = ({
  field,
  onAdd,
}: {
  field: 'genres' | 'directors' | 'actors';
  onAdd: (field: 'genres' | 'directors' | 'actors', value: string) => void;
}) => {
  const [value, setValue] = useState('');
  const placeholder = `Add a custom ${field.slice(0, -1)}...`;

  const handleAdd = () => {
    if (value.trim()) {
      onAdd(field, value.trim());
      setValue('');
    }
  };

  return (
    <div className="flex gap-2">
      <Input
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
      />
      <Button type="button" onClick={handleAdd} variant="secondary">
        <PlusCircle className="mr-2" /> Add
      </Button>
    </div>
  );
};


export function CineMatchForm() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const [genres, setGenres] = useState(initialGenres);
  const [directors, setDirectors] = useState(initialDirectors);
  const [actors, setActors] = useState(initialActors);

  const form = useForm<FormValues>({
    defaultValues: {
      genres: [],
      directors: [],
      actors: [],
      preferences: '',
    },
  });

  const { watch, setValue, getValues, register } = form;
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

  const addCustomValue = (
    field: 'genres' | 'directors' | 'actors',
    value: string
  ) => {
    const currentValues = getValues(field);
    if (!currentValues.includes(value)) {
      setValue(field, [...currentValues, value], { shouldDirty: true });
      if (field === 'genres' && !genres.includes(value)) setGenres(g => [...g, value]);
      if (field === 'directors' && !directors.includes(value)) setDirectors(d => [...d, value]);
      if (field === 'actors' && !actors.includes(value)) setActors(a => [...a, value]);
    }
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
    <div className="space-y-8 text-left">
      <header className="space-y-4">
        <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          Films You've Loved
        </h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search films to add to your favorites..." className="pl-10" />
        </div>
      </header>

      <div className="space-y-4">
        <h3 className="font-headline text-2xl font-bold">Favorite Genres</h3>
        <UserInput field="genres" onAdd={addCustomValue} />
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
        <h3 className="font-headline text-2xl font-bold">Favorite Directors</h3>
        <UserInput field="directors" onAdd={addCustomValue} />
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
        <h3 className="font-headline text-2xl font-bold">Favorite Actors</h3>
        <UserInput field="actors" onAdd={addCustomValue} />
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

      <div className="space-y-4">
        <h3 className="font-headline text-2xl font-bold">Preferences</h3>
        <Textarea
          placeholder="Any other preferences? e.g. 'movies with a strong female lead', 'mind-bending plots'"
          {...register('preferences')}
        />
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
            {isLoading ? (
                <Card className="border-primary/20 bg-card/50 shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl text-primary">
                        Your CineMatches
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-5/6" />
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-4/6" />
                        <Skeleton className="h-6 w-full" />
                    </CardContent>
              </Card>
            ) : (
                <div className="space-y-6">
                    <h3 className="font-headline text-2xl font-bold text-primary">Your CineMatches</h3>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {recommendations.map((rec, index) => (
                            <Card key={index} className="flex flex-col">
                                <CardHeader>
                                    <CardTitle>{rec.title}</CardTitle>
                                    <CardDescription>{rec.year}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p>{rec.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
      )}
    </div>
  );
}
