import dynamic from 'next/dynamic'

const EditorContainer = dynamic(() => import('@/components/EditorContainer'), {
  ssr: false,
})

export default function Home() {
  return <EditorContainer />
}

