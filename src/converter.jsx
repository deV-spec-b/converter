import React, { useState, useEffect } from 'react';
import './converter.css';

const rates = {
  RUB: 1,
  EUR: 0.011015,
  USD: 0.012779,
};

const currencies = Object.keys(rates);

function App() {
  const [amount, setAmount] = useState('100');
  const [fromCurrency, setFromCurrency] = useState('RUB');
  const [toCurrency, setToCurrency] = useState('USD');
  const [convertedAmount, setConvertedAmount] = useState(0);

  useEffect(() => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      setConvertedAmount(0);
      return;
    }

    const amountInUSD = numAmount / rates[fromCurrency];
    const result = amountInUSD * rates[toCurrency];
    setConvertedAmount(result);
  }, [amount, fromCurrency, toCurrency]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('ru-RU').format(num.toFixed(2));
  };

  return (
    <div className="app">
      <h1>Конвертер валют</h1>
      <h3>С фиктивными курсами</h3>
      
      <div className="input-group">
        <label>Сумма:</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
        />
      </div>

      <div className="currency-row">
        <div className="input-group">
          <label>Из:</label>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
          >
            {currencies.map(currency => (
              <option key={currency} value={currency}>{currency}</option>
            ))}
          </select>
        </div>

        <button className="swap-btn" onClick={handleSwap}>⇄</button>

        <div className="input-group">
          <label>В:</label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
          >
            {currencies.map(currency => (
              <option key={currency} value={currency}>{currency}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="result">
        <h2>
          {formatNumber(parseFloat(amount) || 0)} {fromCurrency} = {' '}
          {formatNumber(convertedAmount)} {toCurrency}
        </h2>
      </div>

    </div>
  );
}

export default App;