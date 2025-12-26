import { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import { RefreshCw, X, ChevronDown } from 'lucide-react';

export default function Home() {
  const { products, headers, loading, error, retry } = useProducts();
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filterSpecs = useMemo(() => {
    if (!headers.length) return [];
    return headers.map(key => {
      const uniqueValues = Array.from(new Set(products.map(p => p[key]).filter(v => v && v !== '0' && v !== 'N/A'))).sort();
      if (uniqueValues.length > 0 && uniqueValues.length < 30) {
        return { key, label: key, options: uniqueValues };
      }
      return null;
    }).filter(Boolean);
  }, [products, headers]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const searchStr = search.toLowerCase();
      const matchesSearch = Object.values(p).some(val => 
        val?.toString().toLowerCase().includes(searchStr)
      );

      const matchesFilters = Object.entries(filters).every(([key, value]) => {
        return !value || p[key] === value;
      });

      return matchesSearch && matchesFilters;
    });
  }, [products, search, filters]);

  if (error && products.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center bg-[#F4ECD8]">
        <h2 className="font-serif text-[32px] mb-4 text-[#2B2B2B]">Catalog Unavailable</h2>
        <button onClick={retry} className="bg-[#8A9A5B] text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-[#8A9A5B]/20 active:scale-95 transition-transform">
          Reconnect
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4ECD8] pb-20 selection:bg-[#8A9A5B]/20">
      <div className="max-w-[1200px] mx-auto px-[4%] py-8">
        <header className="mb-8">
          <h1 className="font-serif text-[48px] text-[#2B2B2B] leading-none mb-6">Catalog</h1>
          
          <div className="space-y-4">
            <div className="bg-[#F4ECD8] rounded-[12px] border border-[#C8C2B8] shadow-sm overflow-hidden">
              <SearchBar 
                value={search} 
                onChange={setSearch} 
                placeholder="Search by name, design, or price code..."
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {filterSpecs.map(spec => (
                <div key={spec.key} className="relative group">
                  <div className="relative">
                    <select
                      value={filters[spec.key] || ''}
                      onChange={(e) => setFilters(prev => ({ ...prev, [spec.key]: e.target.value }))}
                      className="appearance-none bg-white border border-[#C8C2B8] rounded-full px-5 py-2.5 pr-10 text-[13px] font-medium text-[#2B2B2B] cursor-pointer hover:border-[#8A9A5B] hover:bg-[#8A9A5B]/5 transition-all outline-none"
                    >
                      <option value="">{spec.label}</option>
                      {spec.options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#2B2B2B]/30 pointer-events-none" />
                  </div>
                </div>
              ))}
              {Object.values(filters).some(Boolean) && (
                <button 
                  onClick={() => setFilters({})}
                  className="text-[11px] uppercase tracking-[1px] text-[#8A9A5B] font-bold hover:text-[#8A9A5B]/70 px-4"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>
        </header>

        {loading && products.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[20px]">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-white rounded-[12px] h-[200px] mb-[20px] animate-pulse border border-[#C8C2B8]" />
            ))}
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
            gap: '32px',
            width: '100%'
          }}>
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={index}
                product={product}
                headers={headers}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        )}

        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-32">
            <p className="font-serif text-[24px] text-[#2B2B2B]/30 italic">No matches in our collection</p>
          </div>
        )}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 bg-[rgba(0,0,0,0.45)] backdrop-blur-sm flex items-center justify-center z-50 transition-all duration-300 px-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="bg-white rounded-[12px] p-[24px] w-full max-w-[90%] md:max-w-[60%] max-h-[85vh] overflow-y-auto shadow-[0_4px_16px_rgba(0,0,0,0.1)] relative"
            onClick={e => e.stopPropagation()}
          >
            <div className="border-b border-[#C8C2B8]/20 flex justify-between items-start sticky top-[-24px] bg-white z-10 mb-6 pb-4 pt-1">
              <h2 className="font-serif text-[32px] text-[#2B2B2B] leading-tight pr-8">
                {selectedProduct[headers[0]]}
              </h2>
              <button 
                onClick={() => setSelectedProduct(null)}
                className="p-2 hover:bg-[#F4ECD8] rounded-full transition-colors text-[#2B2B2B]/30 hover:text-[#2B2B2B]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-6">
              {headers.map(header => {
                const value = selectedProduct[header];
                if (!value || value === '0' || value === 'N/A') return null;
                
                const isNumeric = !isNaN(parseFloat(value.toString().replace(/[^0-9.]/g, ''))) && 
                                 (header.toLowerCase().includes('price') || header.toLowerCase().includes('rrp') || header.toLowerCase().includes('rate') || header.toLowerCase().includes('roll') || header.toLowerCase().includes('cut'));

                return (
                  <div key={header} className="flex flex-col gap-1 border-b border-[#C8C2B8]/10 pb-4 last:border-0">
                    <span className="text-[11px] uppercase tracking-[2px] text-[#2B2B2B]/40 font-bold font-sans">
                      {header}
                    </span>
                    <span className="text-[18px] text-[#2B2B2B] font-medium font-sans">
                      {isNumeric ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(parseFloat(value.toString().replace(/[^0-9.]/g, ''))) : value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
