import React from 'react';
import { useState } from 'react';
import './App.css';

const App = () => {
  const [color, setColor] = useState('green');
  return (
    <div className='h-screen w-full flex justify-center' style={{ backgroundColor: color }}>
      <div className='fixed bottom-3 w-full flex justify-center items-center rounded-xl flex-wrap bg-white py-2 gap-3 text-white'>
        <button className='bg-red-600 px-2 py-1 rounded-xl' onClick={() => setColor('red')}>Red</button>

        <button className='bg-yellow-300 px-2 py-1 rounded-xl' onClick={() => setColor('yellow')}>Yellow</button>


        <button className='bg-green-600 px-2 py-1 rounded-xl' onClick={() => setColor('green')}>Green</button>

        <button className='bg-blue-600 px-2 py-1 rounded-xl' onClick={() => setColor('blue')}>Blue</button>

        <button className='bg-pink-600 px-2 py-1 rounded-xl' onClick={() => setColor('pink')}>Pink</button>
        <button className='bg-orange-600 px-2 py-1 rounded-xl' onClick={() => setColor('orange')}>Orange</button>
        <button className='bg-purple-600 px-2 py-1 rounded-xl' onClick={() => setColor('purple')}>Purple</button>
        <button className='bg-teal-600 px-2 py-1 rounded-xl' onClick={() => setColor('teal')}>Teal</button>
        <button className='bg-indigo-600 px-2 py-1 rounded-xl' onClick={() => setColor('indigo')}>Indigo</button>
      </div>
    </div>
  );
}

export default App;
