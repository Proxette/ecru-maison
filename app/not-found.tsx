import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="shell flex min-h-[80vh] flex-col items-center justify-center gap-6 text-center">
      <p className="eyebrow">Ошибка 404</p>
      <h1 className="font-serif text-5xl font-light md:text-7xl">Страница не найдена</h1>
      <p className="max-w-md text-pretty text-sm leading-relaxed text-ink-soft">
        Возможно, страница была перемещена или больше не существует.
      </p>
      <Link href="/" className="btn-primary mt-2">
        На главную
      </Link>
    </div>
  );
}
