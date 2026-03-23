import React, { useState, useEffect } from 'react';
import { Package, Search, Plus, Edit2, Trash2, CheckCircle, XCircle, FolderPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { PRODUCTS as INITIAL_PRODUCTS, CATEGORY_TYPES } from '../../constants';

interface Product {
  _id?: string;
  id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  type?: string;
  image: string;
  details: string[];
  inStock: boolean;
  isBulk?: boolean;
  moq?: number;
}

const ProductManager: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [backendError, setBackendError] = useState<string | null>(null);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [selectedCategoryForNew, setSelectedCategoryForNew] = useState<string>('');
  
  // Form State
  const [formData, setFormData] = useState<Product>({
    name: '',
    description: '',
    price: 0,
    category: '',
    type: '',
    image: '',
    details: [],
    inStock: true,
    isBulk: false,
    moq: 1
  });

  useEffect(() => {
    loadFrontendProducts();
  }, []);

  const loadFrontendProducts = async () => {
    setIsLoading(true);
    setBackendError(null);
    try {
      const res = await fetch('http://localhost:5000/api/products');
      if (res.ok) {
        const backendProducts = await res.json();
        setProducts(backendProducts);
        setBackendError(null);
      } else {
        throw new Error('Failed to fetch from backend');
      }
    } catch (error) {
      console.error('Error loading products:', error);
      setBackendError('Error loading products from backend');
      setProducts(INITIAL_PRODUCTS); // Fallback so UI is not completely empty
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenModal = (product?: Product, categoryForNew?: string) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
      setSelectedCategoryForNew(product.category || '');
    } else {
      setEditingProduct(null);
      setSelectedCategoryForNew(categoryForNew || '');
      setFormData({
        name: '',
        description: '',
        price: 0,
        category: categoryForNew || '',
        type: '',
        image: '',
        details: [],
        inStock: true,
        isBulk: false,
        moq: 1
      });
    }
    setIsModalOpen(true);
  };

  const handleCategoryChange = (newCategory: string) => {
    setFormData({
      ...formData,
      category: newCategory,
      type: '' // Reset type when category changes
    });
  };

  const toggleCategory = (category: string) => {
    const newSet = new Set(expandedCategories);
    if (newSet.has(category)) {
      newSet.delete(category);
    } else {
      newSet.add(category);
    }
    setExpandedCategories(newSet);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name.trim() || !formData.description.trim() || !formData.category.trim() || !formData.image.trim()) {
      toast.error('All fields are required');
      return;
    }
    
    if (formData.price <= 0) {
      toast.error('Price must be greater than 0');
      return;
    }
    
    try {
      // Editing existing frontend product - add to backend
      if (editingProduct) {
        const url = `http://localhost:5000/api/products/${editingProduct._id}`;
        const res = await fetch(url, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        
        if (res.ok) {
          // Update in frontend state
          setProducts(products.map(p => p.id === editingProduct.id ? formData : p));
          toast.success('Product updated successfully!');
          setIsModalOpen(false);
        } else {
          const errorData = await res.json();
          toast.error(`Failed to update product: ${errorData.message || 'Unknown error'}`);
        }
      } else {
        // Creating new product - always to backend
        const url = `http://localhost:5000/api/products`;
        const productPayload = {
          ...formData,
          inStock: formData.inStock !== undefined ? formData.inStock : true,
          isBulk: formData.isBulk !== undefined ? formData.isBulk : false,
          moq: formData.moq || 1
        };
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productPayload)
        });
        
        if (res.ok) {
          const data = await res.json();
          console.log('Product created:', data);
          toast.success('New product created successfully!');
          setIsModalOpen(false);
          // Reload products immediately
          setTimeout(() => loadFrontendProducts(), 500);
        } else {
          const errorData = await res.json();
          toast.error(`Failed to create product: ${errorData.message || 'Unknown error'}`);
          console.error('API Error:', errorData);
        }
      }
    } catch (error) {
      console.error('Network error:', error);
      toast.error('⚠️ Cannot connect to backend. New products need backend server running on http://localhost:5000');
    }
  };

  const handleDelete = async (product: Product) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    
    try {
      // If it's a frontend product (has id but no _id), just remove from display
      if (product.id && !product._id) {
        setProducts(products.filter(p => p.id !== product.id));
        toast.success('Product removed from display');
        return;
      }
      
      // If it's a backend product (has _id), delete from server
      if (product._id) {
        const res = await fetch(`http://localhost:5000/api/products/${product._id}`, {
          method: 'DELETE'
        });
        
        if (res.ok) {
          toast.success('Product deleted successfully');
          loadFrontendProducts();
        } else {
          const errorData = await res.json();
          toast.error(`Failed to delete: ${errorData.message || 'Unknown error'}`);
        }
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('⚠️ Cannot connect to backend to delete product');
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  // Group products by category
  const groupedByCategory = filteredProducts.reduce((acc, product) => {
    const category = product.category || 'Uncategorized';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {} as Record<string, Product[]>);

  const sortedCategories = Object.keys(groupedByCategory).sort();

  return (
    <div className="space-y-6">
      {/* Backend Error Banner */}
      {backendError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-300 rounded-lg p-4 flex items-start gap-3"
        >
          <div className="text-red-600 font-bold text-lg">⚠️</div>
          <div>
            <h3 className="font-bold text-red-700">Backend Connection Error</h3>
            <p className="text-red-600 text-sm">{backendError}</p>
            <button
              onClick={loadFrontendProducts}
              className="mt-2 text-sm font-bold text-red-700 hover:text-red-800 underline"
            >
              Try Reconnecting
            </button>
          </div>
        </motion.div>
      )}
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#282c3f] flex items-center">
            <Package className="mr-3 text-[#7b2cbf]" /> Manage Products by Category
          </h2>
          <p className="text-gray-500 text-sm mt-1">Organize and manage products across categories.</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-3">
          <button 
            onClick={() => handleOpenModal(undefined, '')}
            className="bg-[#10002b] hover:bg-[#7b2cbf] text-white px-4 py-2 rounded-lg flex items-center justify-center text-sm font-bold transition-colors whitespace-nowrap hidden md:flex"
          >
            <Plus size={18} className="mr-2" /> Add Product
          </button>
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#7b2cbf]"
            />
          </div>
          <button 
            onClick={() => handleOpenModal(undefined, '')}
            className="bg-[#10002b] text-white px-4 py-2 rounded-lg flex md:hidden items-center justify-center transition-colors"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center text-gray-500">
            Loading products...
          </div>
        ) : sortedCategories.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
            <p className="text-gray-500 mb-4">No products yet. Create your first product!</p>
            <button 
              onClick={() => handleOpenModal(undefined, '')}
              className="bg-[#10002b] hover:bg-[#7b2cbf] text-white px-6 py-2 rounded-lg flex items-center mx-auto text-sm font-bold transition-colors"
            >
              <Plus size={18} className="mr-2" /> Add First Product
            </button>
          </div>
        ) : (
          sortedCategories.map((category) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              {/* Category Header */}
              <div 
                onClick={() => toggleCategory(category)}
                className="p-6 bg-gradient-to-r from-[#10002b] to-[#7b2cbf] text-white cursor-pointer hover:shadow-lg transition-all flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold">{category}</h3>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-bold">
                    {groupedByCategory[category].length} {groupedByCategory[category].length === 1 ? 'product' : 'products'}
                  </span>
                </div>
                <div className="text-2xl">
                  {expandedCategories.has(category) ? '−' : '+'}
                </div>
              </div>

              {/* Products in Category */}
              {expandedCategories.has(category) && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-6 border-t border-gray-100"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    {groupedByCategory[category].map((product) => (
                      <motion.div
                        key={product._id || product.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all hover:border-[#7b2cbf]"
                      >
                        {/* Product Image */}
                        <div className="mb-3 overflow-hidden rounded-lg bg-gray-100 h-40">
                          <img 
                            src={product.image || 'https://via.placeholder.com/200'} 
                            alt={product.name} 
                            className="w-full h-full object-cover hover:scale-110 transition-transform"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="mb-3">
                          <h4 className="font-bold text-[#282c3f] text-sm line-clamp-2">{product.name}</h4>
                          <p className="text-xs text-gray-500 line-clamp-2 mt-1">{product.description}</p>
                        </div>

                        {/* Price & Stock Badge */}
                        <div className="flex justify-between items-center mb-3">
                          <span className="font-bold text-[#7b2cbf] text-lg">₹{product.price}</span>
                          {product.inStock ? (
                            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-bold bg-green-100 text-green-700">
                              <CheckCircle size={12} className="mr-1" /> In Stock
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-bold bg-red-100 text-red-700">
                              <XCircle size={12} className="mr-1" /> Out
                            </span>
                          )}
                        </div>

                        {/* Bulk Badge */}
                        {product.isBulk && (
                          <div className="mb-3 text-xs font-bold bg-purple-100 text-purple-700 px-2 py-1 rounded inline-block">
                            Bulk (MOQ: {product.moq})
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-2 pt-3 border-t border-gray-100">
                          <button 
                            onClick={() => handleOpenModal(product)}
                            className="flex-1 p-2 text-blue-600 hover:bg-blue-50 rounded text-sm font-bold transition-colors flex items-center justify-center gap-1"
                          >
                            <Edit2 size={14} /> Edit
                          </button>
                          <button 
                            onClick={() => handleDelete(product)}
                            className="flex-1 p-2 text-red-600 hover:bg-red-50 rounded text-sm font-bold transition-colors flex items-center justify-center gap-1"
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </motion.div>
                    ))}

                  </div>
                </motion.div>
              )}
            </motion.div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-gray-50 to-[#f5f0ff]">
              <h3 className="text-lg font-bold text-[#282c3f]">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <XCircle size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Product Name *</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                    className="w-full p-3 border border-gray-200 rounded-lg focus:border-[#7b2cbf] focus:ring-2 focus:ring-[#7b2cbf]/20 outline-none transition-all" 
                    placeholder="e.g. Premium Silk Saree"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Price (₹) *</label>
                  <input 
                    required 
                    type="number" 
                    min="0" 
                    value={formData.price} 
                    onChange={e => setFormData({...formData, price: Number(e.target.value)})} 
                    className="w-full p-3 border border-gray-200 rounded-lg focus:border-[#7b2cbf] focus:ring-2 focus:ring-[#7b2cbf]/20 outline-none transition-all" 
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Category *</label>
                  <select 
                    required 
                    value={formData.category} 
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:border-[#7b2cbf] focus:ring-2 focus:ring-[#7b2cbf]/20 outline-none transition-all bg-white"
                  >
                    <option value="">Select a category...</option>
                    {Object.keys(CATEGORY_TYPES).map((category) => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-400 mt-1">Choose a category (Men, Women, or Bulk Orders)</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Type</label>
                  <select 
                    value={formData.type || ''} 
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:border-[#7b2cbf] focus:ring-2 focus:ring-[#7b2cbf]/20 outline-none transition-all bg-white disabled:bg-gray-100 disabled:text-gray-400"
                    disabled={!formData.category} // Disable if no category is selected
                  >
                    <option value="">Select a type (optional)...</option>
                    {formData.category && CATEGORY_TYPES[formData.category as keyof typeof CATEGORY_TYPES]?.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-400 mt-1">Specific type under the category</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Image URL *</label>
                  <input 
                    required 
                    type="url" 
                    placeholder="https://..." 
                    value={formData.image} 
                    onChange={e => setFormData({...formData, image: e.target.value})} 
                    className="w-full p-3 border border-gray-200 rounded-lg focus:border-[#7b2cbf] focus:ring-2 focus:ring-[#7b2cbf]/20 outline-none transition-all" 
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Description *</label>
                <textarea 
                  required 
                  rows={3} 
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})} 
                  className="w-full p-3 border border-gray-200 rounded-lg focus:border-[#7b2cbf] focus:ring-2 focus:ring-[#7b2cbf]/20 outline-none transition-all resize-none" 
                  placeholder="Describe the product, its features, and materials..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Details / Specs (comma separated)</label>
                <input 
                  type="text" 
                  value={(formData.details || []).join(', ')} 
                  onChange={e => setFormData({...formData, details: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})} 
                  className="w-full p-3 border border-gray-200 rounded-lg focus:border-[#7b2cbf] focus:ring-2 focus:ring-[#7b2cbf]/20 outline-none transition-all" 
                  placeholder="e.g. 100% Cotton, Machine Washable, Available in all sizes"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                 <label className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity">
                    <input 
                      type="checkbox" 
                      checked={formData.inStock} 
                      onChange={e => setFormData({...formData, inStock: e.target.checked})} 
                      className="rounded text-[#7b2cbf] focus:ring-[#7b2cbf] w-4 h-4" 
                    />
                    <span className="text-sm font-bold text-gray-700">In Stock</span>
                 </label>
                 <label className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity">
                    <input 
                      type="checkbox" 
                      checked={formData.isBulk} 
                      onChange={e => setFormData({...formData, isBulk: e.target.checked})} 
                      className="rounded text-[#7b2cbf] focus:ring-[#7b2cbf] w-4 h-4" 
                    />
                    <span className="text-sm font-bold text-gray-700">Bulk Product</span>
                 </label>
                 {formData.isBulk && (
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Min Order Qty</label>
                      <input 
                        type="number" 
                        min="1" 
                        value={formData.moq} 
                        onChange={e => setFormData({...formData, moq: Number(e.target.value)})} 
                        className="w-full p-2 border border-gray-200 rounded focus:border-[#7b2cbf] outline-none" 
                      />
                    </div>
                 )}
              </div>

              <div className="mt-4 flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)} 
                  className="px-6 py-2 rounded-lg font-bold text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-2 rounded-lg font-bold bg-gradient-to-r from-[#10002b] to-[#7b2cbf] text-white hover:shadow-lg hover:shadow-[#7b2cbf]/30 transition-all"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ProductManager;
