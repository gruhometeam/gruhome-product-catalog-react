export default function ProductCard({ product, headers, onClick }) {
  const title = product[headers[0]] || '';
  const subtitle1 = product[headers[1]] || '';
  const subtitle2 = product[headers[2]] || '';

  const gstHeader = headers.find(h => h.toLowerCase().includes('gst'));
  const gstValue = gstHeader ? product[gstHeader] : null;

  const numericHeaders = headers.slice(3, 8).filter(h => {
    const val = product[h];
    return val && !isNaN(parseFloat(val.toString().replace(/[^0-9.]/g, ''))) && !h.toLowerCase().includes('gst');
  }).slice(0, 2);

  const formatCurrency = (val) => {
    if (!val) return '';
    const num = parseFloat(val.toString().replace(/[^0-9.]/g, ''));
    if (isNaN(num)) return val;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <div
      onClick={onClick}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '14px',
        padding: '20px',
        marginBottom: '24px',
        boxShadow: '0 3px 12px rgba(0,0,0,0.10)',
        border: '1px solid rgba(43, 43, 43, 0.2)',
        width: '100%',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '220px',
        boxSizing: 'border-box'
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '16px' }}>
        <h3 style={{ 
          fontFamily: "'Cormorant Garamond', serif", 
          fontSize: '24px', 
          color: '#2B2B2B', 
          lineHeight: '1.2', 
          marginBottom: '8px',
          fontWeight: '600',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {title}
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {subtitle1 && <p style={{ fontSize: '14px', color: '#5B5B5B', fontFamily: 'Inter, sans-serif', margin: 0 }}>{subtitle1}</p>}
          {subtitle2 && <p style={{ fontSize: '14px', color: '#5B5B5B', fontFamily: 'Inter, sans-serif', margin: 0 }}>{subtitle2}</p>}
        </div>
        {gstValue && gstValue !== '0' && (
          <span style={{ 
            backgroundColor: 'rgba(138, 154, 91, 0.15)', 
            color: '#8A9A5B', 
            padding: '4px 8px', 
            borderRadius: '9999px', 
            fontSize: '10px', 
            fontWeight: '600', 
            textTransform: 'uppercase', 
            letterSpacing: '0.05em', 
            width: 'fit-content', 
            marginTop: '8px' 
          }}>
            {gstValue}
          </span>
        )}
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '12px', 
        paddingTop: '12px', 
        borderTop: '1px solid rgba(200, 194, 184, 0.3)', 
        marginTop: 'auto' 
      }}>
        {numericHeaders.map(header => (
          <div key={header} style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'rgba(43, 43, 43, 0.5)', fontWeight: 'bold', marginBottom: '2px' }}>
              {header}
            </span>
            <span style={{ fontSize: '18px', fontWeight: '600', color: '#2B2B2B' }}>
              {formatCurrency(product[header])}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
