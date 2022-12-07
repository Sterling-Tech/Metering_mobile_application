import React from 'react';
import {StatusBar} from 'react-native';
import Navigation from '../metering/src/screen/navigation';
import { TailwindProvider } from 'tailwindcss-react-native';
const App = () => {
  return (
    <>
    
    <TailwindProvider>
      <StatusBar hidden = {true} backgroundColor="#007ec7" />
        <Navigation />
    
    </TailwindProvider>
    </>
  );
};


export default App;