import dynamic from 'next/dynamic'
const FickleFlight = dynamic(() => import('../components/FickleFlight'), { ssr: false })

export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <h1>Fickle Flight (placeholder)</h1>
      <FickleFlight />
    </main>
  )
}
