import { useState } from 'react';
import TemperatureInput from './TemperatureInput';

function TemperatureConvertor() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');

  const handleCelsiusChange = (value) => {
    setCelsius(value);
    setFahrenheit(value ? (value * 9/5 + 32).toFixed(2) : '');
  };

  const handleFahrenheitChange = (value) => {
    setFahrenheit(value);
    setCelsius(value ? ((value - 32) * 5/9).toFixed(2) : '');
  };

  return (
    <div>
      <TemperatureInput
        temperature={celsius}
        onTemperatureChange={handleCelsiusChange}
      />

      <TemperatureInput
        temperature={fahrenheit}
        onTemperatureChange={handleFahrenheitChange}
      />

      <p>
        {celsius
          ? `Température : ${celsius} °C / ${fahrenheit} °F`
          : 'Aucune température saisie'}
      </p>
    </div>
  );
}

export default TemperatureConvertor;