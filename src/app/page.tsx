import { CineMatchForm } from '@/components/cinematch-form';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-8">
        <header className="text-center">
          <h1 className="font-headline text-5xl font-bold tracking-tighter md:text-7xl">
            <span className="bg-gradient-to-r from-primary via-green-400 to-primary bg-clip-text text-transparent">
              CineMatch
            </span>
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Your personal AI movie sommelier.
          </p>
        </header>
        <CineMatchForm />
      </div>
    </main>
  );
}
