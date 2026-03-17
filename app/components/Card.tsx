import React from 'react';

interface CardProps {// Definisanje tipova za props 
  text: string;
  date: string;
}

const Card: React.FC<CardProps> = ({ text, date }) => {//React.FC je tip koji definiše funkcionalnu komponentu, a CardProps su tipovi koje očekujemo kao props
  return (
    <div className="border p-4 m-2 rounded-lg shadow-sm bg-white">
      {/* border, padding, margin, rounded corners, shadow i pozadina */}
      <h3 className="text-lg text-red-500 font-bold">{text}</h3>
      {/* text-lg i font-bold za veći i podebljani tekst */}
      <p className="text-sm text-gray-500">Kreirano: {date}</p>
      {/* text-sm i text-gray-500 za manji i sivkasti tekst */}
    </div>
  );
};

export default Card;