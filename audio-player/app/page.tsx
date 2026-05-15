import AudioPlayer from '@/components/AudioPlayer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-black p-4">
      <main className="w-full max-w-4xl flex flex-col items-center gap-12 text-center">
        <header className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            Desafio de Áudio Next.js
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Uma aplicação simples para demonstração de manipulação de áudio com Play, Pause e controle de Volume.
          </p>
        </header>

        <AudioPlayer />

        <footer className="text-sm text-zinc-500 dark:text-zinc-400">
          Desenvolvido com Next.js 16 e Tailwind CSS
        </footer>
      </main>
    </div>
  );
}
