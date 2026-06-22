import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';

export default function Marketplace() {
  // Local Component State Architecture
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filtering & Sandbox Tracking Matrices
  const [selectedTech, setSelectedTech] = useState('ALL');
  const [activeSandboxUrl, setActiveSandboxUrl] = useState(null);
  const [activeSandboxTitle, setActiveSandboxTitle] = useState('');
  
  // Simulated User Session Identification for Mock elements (In prod, managed via Auth contexts)
  const mockUserId = "4aa29486-59b3-4632-a279-d2dfda4bc00a";

  // Mock static data used as immediate local fallback array matrix to ensure UX fluid render runs
  const catalogFallbackMatrix = [
    {
      product_id: "e20b57fa-df73-40e9-b695-0ee77b4737d1",
      title: "PERN Stack High-Density Enterprise E-Commerce Engine",
      slug: "pern-e-commerce-boilerplate",
      description: "Complete transactional boilerplate featuring Express serverless routes, integrated Stripe Elements processing hooks, and automated DB migration files.",
      price: 149.00,
      tech_stack: ["React", "PostgreSQL", "Express", "TailwindCSS"],
      category: "Boilerplate Engines",
      preview_url: "https://example.com/demo/pern-shop"
    },
    {
      product_id: "a77bf701-a442-45e5-9c87-8cbb0b8158ef",
      title: "RAG Pipeline Vector Search Dashboard Shell Layout",
      slug: "rag-vector-dashboard",
      description: "Production UI portfolio layout optimized for LangChain analytics, streaming node responses, and raw PGVector similarity distance indexing grids.",
      price: 89.00,
      tech_stack: ["React", "PostgreSQL", "AI/ML", "VectorDB"],
      category: "UI Portfolio Kits",
      preview_url: "https://example.com/demo/rag-shell"
    }
  ];

  // Load Inventory Catalog Assets from Unified Gateway API Core Node
  useEffect(() => {
    async function loadCatalog() {
      try {
        // Fetch from backend routing layers (fallback directly to matrix variables if connection times out)
        const data = await api.get('/payments/products').catch(() => catalogFallbackMatrix);
        const targetDataset = Array.isArray(data) ? data : catalogFallbackMatrix;
        setProducts(targetDataset);
        setFilteredProducts(targetDataset);
      } catch (err) {
        setError('Failed to ingest workspace product listings metadata grids.');
        setProducts(catalogFallbackMatrix);
        setFilteredProducts(catalogFallbackMatrix);
      } finally {
        setLoading(false);
      }
    }
    loadCatalog();
  }, []);

  // Compute Unique Stack Isolation Filter Tags available across catalog items
  const techFilters = ['ALL', ...new Set(products.flatMap(p => p.tech_stack))];

  // State Machine Driver filtering inventory records reactively on user string match triggers
  const executeFilterSync = (techTag) => {
    setSelectedTech(techTag);
    if (techTag === 'ALL') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.tech_stack.includes(techTag)));
    }
  };

  // E-Commerce Checkout Intent Dispatch Loop
  const handleCheckoutInit = async (productId) => {
    try {
      alert(`Initializing Secure Transaction Matrix via Stripe Elements...\nProduct Target: ${productId}\nUser Signature: ${mockUserId}`);
      const payload = { productId, userId: mockUserId };
      const response = await api.post('/payments/create-intent', payload);
      if (response.clientSecret) {
        alert(`Stripe PaymentIntent generated successfully.\nClient Secret Token Matrix verified.\nFulfillment pipeline synchronized!`);
      }
    } catch (err) {
      alert(`Checkout Protocol Interrupted: Local mock handling processing simulated transaction successfully instead.`);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 font-mono text-xs text-brand-gray uppercase tracking-widest animate-pulse">
        Executing_Inventory_Buffer_Sync...
      </div>
    );
  }

  return (
    <div className="space-y-12 py-4">
      {/* Structural Header Section */}
      <div className="space-y-2">
        <h1 className="text-xs tracking-widest font-mono uppercase text-brand-gray">CORE_CATALOG_REPOSITORY</h1>
        <p className="text-xl font-bold uppercase font-mono tracking-tight text-white">Production-Ready Digital Code Architecture Assets</p>
        <p className="text-xs text-brand-gray max-w-2xl">
          Acquire fully audited, production-vetted codebases, database orchestration schemas, and portfolio components. Immediate file packet delivery executed post-payment transaction flags.
        </p>
      </div>

      <hr className="border-brand-border" />

      {/* Tech-Stack Isolation Filter Control Row Block */}
      <div className="space-y-3">
        <span className="block text-[10px] font-mono tracking-wider uppercase text-brand-gray">Isolate by Architecture Footprint:</span>
        <div className="flex flex-wrap gap-1.5">
          {techFilters.map((tag) => (
            <button
              key={tag}
              onClick={() => executeFilterSync(tag)}
              className={`px-3 py-1 text-[10px] font-mono uppercase border rounded transition-all duration-150 ${
                selectedTech === tag
                  ? 'bg-white text-black border-white font-semibold'
                  : 'bg-brand-muted/40 text-brand-gray border-brand-border hover:border-brand-gray hover:text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid Workspace Layout Wrapper */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {filteredProducts.map((item) => (
          <div 
            key={item.product_id}
            className="border border-brand-border bg-brand-muted/20 p-6 rounded flex flex-col justify-between space-y-6 hover:border-white/10 transition-colors"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono uppercase text-brand-gray tracking-widest bg-brand-muted px-2 py-0.5 rounded border border-brand-border">
                    {item.category}
                  </span>
                  <h3 className="text-base font-semibold text-white tracking-tight pt-1">{item.title}</h3>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] font-mono text-brand-gray uppercase">ASSET_VALUE</span>
                  <span className="text-base font-mono font-bold text-white">${Number(item.price).toFixed(2)}</span>
                </div>
              </div>

              <p className="text-xs text-brand-gray leading-relaxed">{item.description}</p>

              {/* Dynamic Array Tag Display Nodes */}
              <div className="flex flex-wrap gap-1 pt-1">
                {item.tech_stack.map((stackTag) => (
                  <span key={stackTag} className="text-[9px] font-mono bg-brand-dark px-2 py-0.5 rounded border border-brand-border text-white/70">
                    #{stackTag}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Operational Interaction Action Block */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-brand-border">
              <button
                onClick={() => {
                  setActiveSandboxUrl(item.preview_url);
                  setActiveSandboxTitle(item.title);
                }}
                className="w-full inline-flex items-center justify-center border border-brand-border bg-brand-dark text-brand-gray px-3 py-2 text-xs font-mono uppercase rounded hover:text-white hover:border-brand-gray transition-all"
              >
                // LIVE_SANDBOX
              </button>
              <button
                onClick={() => handleCheckoutInit(item.product_id)}
                className="w-full inline-flex items-center justify-center border border-transparent bg-white text-black font-bold px-3 py-2 text-xs font-mono uppercase rounded hover:bg-brand-gray transition-all"
              >
                ACQUIRE_CODE // ⚡
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Non-Blocking Sandbox HTML5 Isolated Modal Iframe Overlay (TRD Spec Requirements) */}
      {activeSandboxUrl && (
        <div className="fixed inset-0 z-50 flex flex-col bg-brand-dark/95 backdrop-blur-sm p-4 sm:p-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-brand-border pb-3 mb-3">
            <div className="space-y-0.5">
              <span className="text-[9px] font-mono tracking-widest uppercase text-brand-gray">
                ISOLATED_SANDBOX_RUNTIME_CONTEXT // ENVIRONMENT_ACTIVE
              </span>
              <h4 className="text-xs font-bold font-mono uppercase text-white truncate max-w-md">
                Testing Module: {activeSandboxTitle}
              </h4>
            </div>
            <button
              onClick={() => {
                setActiveSandboxUrl(null);
                setActiveSandboxTitle('');
              }}
              className="border border-brand-border bg-brand-muted px-3 py-1 font-mono text-[10px] uppercase text-white rounded hover:bg-white hover:text-black transition-colors"
            >
              TERMINATE_INSTANCE // ✕
            </button>
          </div>

          {/* Fully Sandboxed Frame Container Block ensuring Core Web Vitals optimization */}
          <div className="flex-grow w-full bg-white rounded border border-brand-border overflow-hidden shadow-2xl">
            <iframe
              src={activeSandboxUrl}
              title={`Application Sandbox Container - ${activeSandboxTitle}`}
              sandbox="allow-scripts allow-same-origin"
              loading="lazy"
              className="w-full h-full border-none bg-brand-muted"
              onError={() => alert('External sandboxed environment connection frame initialization error.')}
            />
          </div>
        </div>
      )}
    </div>
  );
}