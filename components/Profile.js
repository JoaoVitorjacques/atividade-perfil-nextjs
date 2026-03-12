import Image from 'next/image';

export default function Profile() {
  return (
    <div className="flex flex-col items-center p-6 bg-gray-100 rounded-lg shadow-md max-w-sm mx-auto mt-10">
      {/* Imagem do Perfil */}
      <img 
        src="IMG_1406.png" 
        alt="Sua Foto" 
        className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-blue-500"
      />
      
      {/* Nome */}
      <h2 className="text-2xl font-bold text-gray-800">João Vitor Jacques</h2>
      
      {/* Mini Bio */}
      <p className="text-center text-gray-600 mt-2">
        Estudante de C. Da Computação e Sistemas Para Internet. 
        Gosto de resolver problemas através do código e aprender novas tecnologias. 
        Atualmente cursando a disciplina de Programação Front-End.
      </p>
    </div>
  );
}