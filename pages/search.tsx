import { useRouter } from 'next/router';
import useSWR from 'swr';
import Header from '../components/Header';
import BagCard from '../components/BagCard';
import axios from 'axios';

const fetcher = (url: string) => axios.get(url).then(res => res.data);

export default function SearchPage() {
  const { query } = useRouter();
  const q = query.q as string;
  const { data, isLoading } = useSWR(q ? `/api/search?q=${q}` : null, fetcher);

  return (
    <div>
      <Header />
      <main className="p-4 max-w-5xl mx-auto">
        <h2 className="text-xl mb-4">Search results for "{q}"</h2>
        {isLoading && <p>Loading...</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {data?.map((bag: any, i: number) => (
            <BagCard key={i} bag={bag} />
          ))}
        </div>
      </main>
    </div>
  );
}