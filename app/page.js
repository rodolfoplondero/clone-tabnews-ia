const tabNewsUrl = 'https://www.tabnews.com.br'

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a href="/">TabNews</a>
      </header>
      <main className="landing">
        <h1>Em Construção</h1>
        <p className="intro">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na internet para quem trabalha com tecnologia e precisa consumir conteúdos com valor concreto.
        </p>
        <a href={tabNewsUrl}>Visitar o TabNews oficial</a>
      </main>
    </>
  )
}
