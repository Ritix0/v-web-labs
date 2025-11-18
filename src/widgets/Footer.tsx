export const Footer = () => {
  return (
    <footer className='border-t border-white/20 p-6 text-zinc-400'>
      <div className='container mx-auto flex flex-col items-center justify-between gap-4 text-sm md:flex-row'>
        <span>© 2025 Магазин</span>
        <div className='flex gap-4'>
          <a href='#' className='transition-colors hover:text-white'>
            Политика и Безопасность
          </a>
          <a href='#' className='transition-colors hover:text-white'>
            Cookie
          </a>
        </div>
      </div>
    </footer>
  );
};