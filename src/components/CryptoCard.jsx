const CryptoCard = ({ coin }) => {
  // Ajustamos el color del precio según si subió o bajó
  const priceColor = coin.price_change_percentage_24h >= 0 ? 'green' : 'red';

  return (
    <div style={{ 
      border: '1px solid #ddd', 
      padding: '20px', 
      borderRadius: '10px', 
      margin: '10px',
      width: '200px',
      textAlign: 'center'
    }}>
      <img src={coin.image} alt={coin.name} style={{ width: '50px' }} />
      <h3>{coin.name}</h3>
      <p style={{ fontSize: '1.2em', fontWeight: 'bold' }}>${coin.current_price.toLocaleString()}</p>
      <p style={{ color: priceColor }}>
        {coin.price_change_percentage_24h.toFixed(2)}%
      </p>
    </div>
  );
};

export default CryptoCard;