import Head from 'next/head';
import Portfolio from '../components/Portfolio';

export default function Home() {
  return (
    <>
      <Head>
        <title>Adi — AI Architect</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="AI Architect — GenAI • RAG • OCR • Azure" />
      </Head>
      <Portfolio />
    </>
  );
}
