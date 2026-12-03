import { asset, cn } from '@/lib/utils'

type LogoProps = {
  /** `light` = sobre fundo escuro: o logo ganha um fundo claro para manter as cores legíveis */
  tone?: 'dark' | 'light'
  /** Mostra o slogan "Grandes passos todos os dias" */
  withSlogan?: boolean
  className?: string
}

export function Logo({ tone = 'dark', withSlogan = false, className }: LogoProps) {
  const img = (
    <img
      src={asset(withSlogan ? 'logo.svg' : 'logo-sem-slogan.svg')}
      alt="Clínica Crescer"
      width={389}
      height={withSlogan ? 104 : 76}
      className={cn(withSlogan ? 'h-20 w-auto' : 'h-10 w-auto sm:h-12', tone === 'dark' && className)}
    />
  )

  if (tone === 'light') {
    return <span className={cn('inline-block rounded-2xl bg-white px-4 py-3', className)}>{img}</span>
  }
  return img
}
