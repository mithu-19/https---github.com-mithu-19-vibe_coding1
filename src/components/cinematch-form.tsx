'use client';

import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Loader2,
  Search,
  PlusCircle,
  XCircle,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getRecommendationsAction } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  films: z.array(z.string()),
  genres: z.array(z.string()),
  directors: z.array(z.string()),
  actors: z.array(z.string()),
  languages: z.array(z.string()),
  preferences: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;
type Recommendation = string;

// Predefined lists
const allFilms = [
  'The Godfather', 'The Shawshank Redemption', 'Pulp Fiction', 'Forrest Gump', 
  'The Dark Knight', 'Fight Club', 'Inception', 'Goodfellas', 'The Matrix', 'Se7en',
  'Parasite', 'Interstellar', 'The Silence of the Lambs', 'Saving Private Ryan',
  'Spirited Away', 'The Green Mile', 'Léon: The Professional', 'Gladiator',
  'American History X', 'The Departed', 'The Prestige', 'Whiplash', 'Casablanca',
  'City of God', 'Psycho', 'Rear Window', 'Alien', 'Apocalypse Now', 'Blade Runner',
  'Star Wars: Episode V - The Empire Strikes Back', 'The Shining', 'Dr. Strangelove',
  '2001: A Space Odyssey', 'No Country for Old Men', 'There Will Be Blood',
  'Eternal Sunshine of the Spotless Mind', 'Amélie', 'Oldboy', 'Citizen Kane'
];

const initialGenres = [
  'Action', 'Adventure', 'Animation', 'Comedy', 'Crime',
  'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror',
  'Musical', 'Mystery', 'Romance', 'Sci-Fi', 'Sport', 'Thriller', 'War',
  'Western', 'Dark Comedy', 'Dystopian Future', 'Court Drama', 'Found Footage',
  'Gore', 'Neo-Noir', 'Biography',
];

const initialDirectors = [
  'Satyajit Ray', 'Mani Ratnam', 'Ram', 'Christopher Nolan', 'Quentin Tarantino',
  'Martin Scorsese', 'Stanley Kubrick', 'Alfred Hitchcock', 'Steven Spielberg',
  'Wes Anderson', 'Denis Villeneuve', 'Guillermo del Toro', 'Bong Joon-ho',
  'David Lynch', 'Shankar', 'David Fincher',
];

const initialActors = [
  'Kamal Hassan', 'Jackie Chan', 'Mammootty', 'Mohanlal', 'Tom Hanks',
  'Vikram', 'Irfan Khan', 'Christian Bale', 'Ranbir Kapoor', 'Aamir Khan',
  'Leonardo DiCaprio', 'Robert De Niro', 'Scarlett Johansson', 'Brad Pitt',
  'Morgan Freeman', 'Joaquin Phoenix', 'Daniel Day-Lewis', 'Samuel L. Jackson',
  'Al Pacino', 'Tom Cruise',
];

const initialLanguages = [
  'Tamil', 'Telugu', 'Hindi', 'Malayalam', 'English', 'Spanish', 'French', 
  'German', 'Italian', 'Japanese', 'Korean', 'Mandarin', 'Russian', 
  'Portuguese', 'Arabic', 'Cantonese', 'Swedish'
];

const UserInput = ({
  field,
  onAdd,
}: {
  field: 'genres' | 'directors' | 'actors' | 'languages';
  onAdd: (field: 'genres' | 'directors' | 'actors' | 'languages', value: string) => void;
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
  const [languages, setLanguages] = useState(initialLanguages);
  const [filmSearch, setFilmSearch] = useState('');

  const form = useForm<FormValues>({
    defaultValues: {
      films: [],
      genres: [],
      directors: [],
      actors: [],
      languages: [],
      preferences: '',
    },
  });

  const { watch, setValue, getValues, register } = form;
  const selectedFilms = watch('films');
  const selectedGenres = watch('genres');
  const selectedDirectors = watch('directors');
  const selectedActors = watch('actors');
  const selectedLanguages = watch('languages');

  const filteredFilms = useMemo(() => {
    if (!filmSearch) return [];
    return allFilms.filter(film => 
      film.toLowerCase().includes(filmSearch.toLowerCase()) &&
      !selectedFilms.includes(film)
    ).slice(0, 5); // Limit results
  }, [filmSearch, selectedFilms]);

  const toggleSelection = (
    field: 'films' | 'genres' | 'directors' | 'actors' | 'languages',
    value: string
  ) => {
    const currentValues = getValues(field);
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    setValue(field, newValues, { shouldDirty: true });
  };
  
  const addFilm = (film: string) => {
    toggleSelection('films', film);
    setFilmSearch('');
  }

  const addCustomValue = (
    field: 'genres' | 'directors' | 'actors' | 'languages',
    value: string
  ) => {
    const currentValues = getValues(field);
    if (!currentValues.includes(value)) {
      setValue(field, [...currentValues, value], { shouldDirty: true });
      if (field === 'genres' && !genres.includes(value)) setGenres(g => [...g, value]);
      if (field === 'directors' && !directors.includes(value)) setDirectors(d => [...d, value]);
      if (field === 'actors' && !actors.includes(value)) setActors(a => [...a, value]);
      if (field === 'languages' && !languages.includes(value)) setLanguages(l => [...l, value]);
    }
  };

  const onSubmit = async () => {
    setIsLoading(true);
    setRecommendations([]);

    const values = getValues();

    if (values.genres.length === 0 && values.films.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please select at least one genre or add a favorite film.',
      });
      setIsLoading(false);
      return;
    }

    try {
      const result = await getRecommendationsAction({
        films: values.films.join(', '),
        genres: values.genres.join(', '),
        directors: values.directors.join(', '),
        actors: values.actors.join(', '),
        languages: values.languages.join(', '),
        preferences: values.preferences || '',
      });

      if (result.success && result.data) {
        const rawText = result.data.recommendations;
        const recommendationList = rawText.split(/\d+\.\s/).filter(Boolean);
        setRecommendations(recommendationList);
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error || 'Failed to fetch recommendations.',
        });
      }
    } catch (err: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: err.message || 'Unexpected error while getting recommendations.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 text-left">
      <header className="space-y-4">
        <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          Films You've Loved
        </h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search films to add to your favorites..." 
            className="pl-10"
            value={filmSearch}
            onChange={(e) => setFilmSearch(e.target.value)}
          />
          {filteredFilms.length > 0 && (
            <Card className="absolute z-10 w-full mt-2">
              <CardContent className="p-2">
                {filteredFilms.map(film => (
                  <Button
                    key={film}
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => addFilm(film)}
                  >
                    {film}
                  </Button>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
        {selectedFilms.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {selectedFilms.map(film => (
              <Button key={film} variant="default" size="sm" onClick={() => toggleSelection('films', film)}>
                {film}
                <XCircle className="ml-2 h-4 w-4" />
              </Button>
            ))}
          </div>
        )}
      </header>

      {/* Genres */}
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

      {/* Directors */}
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

      {/* Actors */}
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

      {/* Languages */}
      <div className="space-y-4">
        <h3 className="font-headline text-2xl font-bold">Favorite Languages</h3>
        <UserInput field="languages" onAdd={addCustomValue} />
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {languages.map((language) => (
            <Button
              key={language}
              variant={selectedLanguages.includes(language) ? 'default' : 'secondary'}
              onClick={() => toggleSelection('languages', language)}
              className="justify-center"
            >
              {language}
            </Button>
          ))}
        </div>
      </div>

      {/* Preferences */}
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
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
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
              <Card className="flex flex-col">
                <CardContent className="flex-grow pt-6">
                  <ol className="list-decimal list-inside space-y-2 font-body">
                    {recommendations.map((rec, index) => (
                      <li key={index}>{rec.trim()}</li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
