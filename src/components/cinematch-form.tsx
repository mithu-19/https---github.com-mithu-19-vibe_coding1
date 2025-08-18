'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  Clapperboard,
  Film,
  Loader2,
  User,
  Sparkles,
  Wand2,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { getRecommendationsAction } from '@/app/actions';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  genres: z.string().min(2, { message: 'Please enter at least one genre.' }),
  directors: z.string().optional(),
  actors: z.string().optional(),
  preferences: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function CineMatchForm() {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      genres: '',
      directors: '',
      actors: '',
      preferences: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setRecommendations([]);

    const result = await getRecommendationsAction({
      genres: values.genres,
      directors: values.directors || '',
      actors: values.actors || '',
      preferences: values.preferences || '',
    });

    setIsLoading(false);

    if (result.success && result.data) {
      setRecommendations(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  }

  return (
    <>
      <Card className="w-full border-primary/20 bg-card/50 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-2xl">
            <Wand2 className="text-primary" />
            Tell Us What You Like
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="genres"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <Clapperboard className="h-4 w-4" />
                      Genres (required)
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Sci-Fi, Comedy, Thriller"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="directors"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Film className="h-4 w-4" />
                        Favorite Directors
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., Quentin Tarantino"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="actors"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Favorite Actors
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Tom Hanks" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="preferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4" />
                      Other Preferences
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., mind-bending plots, beautiful cinematography, 90s movies"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                disabled={isLoading}
                className="!mt-8 w-full"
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
            </form>
          </Form>
        </CardContent>
      </Card>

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
    </>
  );
}
