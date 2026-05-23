import { useEffect, useState } from 'react';
import CryptoCard from './components/CryptoCard';

function App() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true); // Estado inicial de carga
  const [error, setError] = useState(null);    // Estado para capturar posibles errores

  const fetchCrypto = async () => {
    try {
      const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana');
      
      if (!response.ok) {
        throw new Error('Error al conectar con la API');
      }

      const data = await response.json();
      setCoins(data);
      setLoading(false); // Datos cargados correctamente
    } catch (error) {
      console.error("Error al obtener datos:", error);
      setError("No se pudieron cargar los datos.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCrypto();
    const interval = setInterval(fetchCrypto, 60000);
    return () => clearInterval(interval);
  }, []);

  // Renderizado condicional para el estado de carga
  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}><h1>Cargando datos del mercado... ⏳</h1></div>;
  }

  // Renderizado condicional en caso de error
  if (error) {
    return <div style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}><h1>{error}</h1></div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard de Criptomonedas 🚀</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {coins.map(coin => (
          <CryptoCard key={coin.id} coin={coin} />
        ))}
      </div>
    </div>
  );
}

export default App;