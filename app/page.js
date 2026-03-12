import Profile from '../components/Profile';

export default function Home() {
  return (
    <main className="min-h-screen bg-white p-8">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-10">
        Site criado para a disciplina Programação Front-End
      </h1>
      
      {/* Chamada do seu componente */}
      <Profile />
    </main>
  );
}