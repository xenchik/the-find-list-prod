import Header from '../components/Header';
import SearchBar from '../components/SearchBar';

export default function Home() {
  return (
    <div>
      <Header />
      <main className="p-4 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Find your dream vintage bag</h2>
        <SearchBar />
      </main>
    </div>
  );
}
