import { Link } from 'react-router-dom'
import { especialidades } from '@/data/especialidades'

export function Footer() {
  return (
    <footer className="bg-[#0D1F17] text-white/70 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <img
            src="/logo.svg"
            alt="Spirare Pneumologia"
            className="h-14 w-auto mb-3"
            style={{ filter: 'brightness(0) invert(1)', opacity: 0.85 }}
          />
          <p className="text-sm leading-relaxed mb-4">
            Cuidados de vida em cada respiração.
            <br />
            Dr. Dimas Marano Angelo — CRM/PE
          </p>
          <p className="text-sm leading-loose">
            Recife, Pernambuco
            <br />
            (81) 9 8445-3117
          </p>
        </div>

        <div>
          <p className="text-white font-medium mb-4 text-xs uppercase tracking-[0.25em]">
            Especialidades
          </p>
          <ul className="space-y-2">
            {especialidades.map((e) => (
              <li key={e.slug}>
                <Link
                  to={`/especialidades/${e.slug}`}
                  className="text-sm hover:text-white transition-colors"
                >
                  {e.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-white font-medium mb-4 text-xs uppercase tracking-[0.25em]">
            Links
          </p>
          <ul className="space-y-2 text-sm">
            <li><a href="/#sobre" className="hover:text-white transition-colors">Sobre o Dr. Dimas</a></li>
            <li><a href="/#conteudo" className="hover:text-white transition-colors">Conteúdo</a></li>
            <li><a href="/#depoimentos" className="hover:text-white transition-colors">Depoimentos</a></li>
            <li>
              <a
                href="https://www.instagram.com/spirarepneumologia/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
        <p>© {new Date().getFullYear()} Spirare Pneumologia. Todos os direitos reservados.</p>
        <p>Feito com cuidado em Recife, PE</p>
      </div>
    </footer>
  )
}
