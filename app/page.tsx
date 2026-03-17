"use client"; // Neophodno za useState 

import { useState } from "react";
import Card from "./components/Card";

export default function Home() {
  const [inputValue, setInputValue] = useState("");// State za vrednost input polja
  const [cards, setCards] = useState<{ text: string; date: string }[]>([]);// State za niz kartica, svaki objekat ima text i date

  const handleAdd = () => {
    if (inputValue.trim() === "") return;// Provera da li je input prazan, ako jeste, funkcija se prekida
    
    const newCard = {// Kreiranje novog objekta kartice sa tekstom iz inputa i trenutnim datumom
      text: inputValue,
      date: new Date().toLocaleString()
    };

    setCards([...cards, newCard]); // Spread operator za dodavanje nove kartice u niz
    setInputValue("");// Resetovanje input polja nakon dodavanja kartice
  };

  return (
    <main className="p-10">
      <h1 className="text-2xl mb-4">Radionica: State & Props</h1>
      
      <div className="flex gap-2 mb-6">
        <input 
          type="text" 
          className="border p-2 rounded color-black"
          value={inputValue}// Vrednost input polja vezana za state
          onChange={(e) => setInputValue(e.target.value)} // Event handling za promenu vrednosti inputa, ažurira state
          placeholder="Unesi tekst..."
        />
        <button 
          onClick={handleAdd}// Event handling za klik na dugme, poziva funkciju za dodavanje kartice
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Dodaj karticu
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cards.map((card, index) => (// Mapiranje kroz niz kartica i renderovanje Card komponenti, prosleđujući text i date kao props
          <Card key={index} text={card.text} date={card.date} /> // key je važan za performanse i identifikaciju elemenata u listi
        ))}
      </div>
    </main>
  );
}