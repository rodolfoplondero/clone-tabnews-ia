import { Suspense } from 'react'
import Link from 'next/link'
import Celebration from './celebration'

const tabNewsUrl = 'https://www.tabnews.com.br'
const formatCount = new Intl.NumberFormat('pt-BR')

async function ContentTotal() {
  let total

  try {
    const response = await fetch(
      `${tabNewsUrl}/api/v1/contents?strategy=new&per_page=1`,
      {
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      },
    )
    const totalRows = response.headers.get('X-Pagination-Total-Rows')
    if (response.ok && totalRows !== null && /^\d+$/.test(totalRows)) {
      total = formatCount.format(BigInt(totalRows))
    }
    await response.body?.cancel()
  } catch {
    // A página continua disponível se a API estiver fora do ar.
  }

  return total === undefined ? (
    <p className="total">Total de conteúdos indisponível no momento.</p>
  ) : (
    <p className="total">
      <strong>{total}</strong> conteúdos publicados no TabNews
    </p>
  )
}

export default function Home() {
  return (
    <>
      <Celebration />
      <header className="site-header">
        <Link href="/">TabNews</Link>
      </header>
      <main className="landing">
        <h1>Em Construção</h1>
        <p className="intro">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto.
        </p>
        <div className="content-summary" aria-live="polite">
          <Suspense
            fallback={
              <p className="total">Consultando o total de conteúdos…</p>
            }
          >
            <ContentTotal />
          </Suspense>
        </div>
        <a href={tabNewsUrl}>Visitar o TabNews oficial</a>
      </main>
    </>
  )
}
