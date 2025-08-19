import { CineMatchForm } from '@/components/cinematch-form';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8 bg-black/70">
      <div className="w-full max-w-4xl space-y-8 text-center">
        <h1 className="font-headline text-5xl font-bold tracking-tight md:text-6xl">
          CineMatch
        </h1>
        <p className="text-muted-foreground md:text-lg">
          Discover your next favorite movie.
        </p>
        <CineMatchForm />
      </div>
    </main>
  );
}
