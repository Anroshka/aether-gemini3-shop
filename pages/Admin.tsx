import React, { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';
import { Product } from '../types';
import { Plus, Trash2, Edit2, X, Upload, PlusCircle, MinusCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Admin = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({});

  // Protect Route
  useEffect(() => {
    if (!user?.isAdmin) {
      navigate('/admin-login');
    }
  }, [user, navigate]);

  const initialProductState = {
    name: '',
    price: 0,
    category: 'Home',
    image: 'https://picsum.photos/seed/new/800/1000',
    description: '',
    details: ['Material: ', 'Dimensions: ', 'Origin: '],
    isNew: false
  };

  const handleEdit = (product: Product) => {
    setCurrentProduct(product);
    setIsEditing(true);
  };

  const handleAddNew = () => {
    setCurrentProduct(initialProductState);
    setIsEditing(true);
  };

  const handleDetailChange = (index: number, value: string) => {
    const newDetails = [...(currentProduct.details || [])];
    newDetails[index] = value;
    setCurrentProduct({ ...currentProduct, details: newDetails });
  };

  const addDetail = () => {
    setCurrentProduct({ ...currentProduct, details: [...(currentProduct.details || []), ''] });
  };

  const removeDetail = (index: number) => {
    const newDetails = [...(currentProduct.details || [])];
    newDetails.splice(index, 1);
    setCurrentProduct({ ...currentProduct, details: newDetails });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentProduct.id) {
      updateProduct(currentProduct.id, currentProduct);
    } else {
      addProduct({
        ...currentProduct,
        id: Date.now().toString(),
        details: currentProduct.details || []
      } as Product);
    }
    setIsEditing(false);
    setCurrentProduct({});
  };

  if (!user?.isAdmin) return null;

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto min-h-screen">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-serif">Dashboard</h1>
        <button 
          onClick={handleAddNew}
          className="flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 uppercase tracking-widest text-xs hover:bg-stone-800 transition-colors"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      {isEditing ? (
        <div className="bg-stone-50 p-8 max-w-3xl mx-auto animate-fade-in shadow-sm">
          <div className="flex justify-between items-center mb-8 border-b border-stone-200 pb-4">
            <h2 className="text-2xl font-serif">{currentProduct.id ? 'Edit Product' : 'New Product'}</h2>
            <button onClick={() => setIsEditing(false)} className="hover:text-stone-500"><X size={24} /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Name</label>
                  <input 
                    value={currentProduct.name || ''} 
                    onChange={e => setCurrentProduct({...currentProduct, name: e.target.value})}
                    className="w-full p-3 border border-stone-200 focus:outline-none focus:border-[#1A1A1A]"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Price</label>
                    <input 
                      type="number"
                      value={currentProduct.price || ''} 
                      onChange={e => setCurrentProduct({...currentProduct, price: Number(e.target.value)})}
                      className="w-full p-3 border border-stone-200 focus:outline-none focus:border-[#1A1A1A]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Category</label>
                    <select 
                      value={currentProduct.category || 'Home'} 
                      onChange={e => setCurrentProduct({...currentProduct, category: e.target.value})}
                      className="w-full p-3 border border-stone-200 focus:outline-none focus:border-[#1A1A1A]"
                    >
                      {['Home', 'Apparel', 'Wellness', 'Furniture', 'Lighting', 'Accessories'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Description</label>
                  <textarea 
                    value={currentProduct.description || ''} 
                    onChange={e => setCurrentProduct({...currentProduct, description: e.target.value})}
                    className="w-full p-3 border border-stone-200 focus:outline-none focus:border-[#1A1A1A] h-32 resize-none"
                    required
                  />
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Image URL</label>
                  <div className="flex gap-2">
                    <input 
                      value={currentProduct.image || ''} 
                      onChange={e => setCurrentProduct({...currentProduct, image: e.target.value})}
                      className="w-full p-3 border border-stone-200 focus:outline-none focus:border-[#1A1A1A]"
                      placeholder="https://..."
                      required
                    />
                  </div>
                  {currentProduct.image && (
                    <div className="mt-4 aspect-[3/4] bg-stone-200 overflow-hidden">
                      <img src={currentProduct.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs uppercase tracking-widest text-stone-500">Product Details</label>
                    <button type="button" onClick={addDetail} className="text-xs uppercase tracking-widest hover:text-stone-500 flex items-center gap-1">
                      <PlusCircle size={14} /> Add
                    </button>
                  </div>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {currentProduct.details?.map((detail, index) => (
                      <div key={index} className="flex gap-2">
                        <input 
                          value={detail}
                          onChange={(e) => handleDetailChange(index, e.target.value)}
                          className="w-full p-2 text-sm border border-stone-200 focus:outline-none focus:border-[#1A1A1A]"
                          placeholder="Detail..."
                        />
                        <button type="button" onClick={() => removeDetail(index)} className="text-stone-400 hover:text-red-500">
                          <MinusCircle size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-stone-200">
              <button type="submit" className="w-full bg-[#1A1A1A] text-white py-4 uppercase tracking-widest text-xs hover:bg-stone-800 transition-colors">
                Save Product
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200 text-xs uppercase tracking-widest text-stone-500 bg-stone-50">
                <th className="py-4 px-6 font-normal">Product</th>
                <th className="py-4 px-6 font-normal">Category</th>
                <th className="py-4 px-6 font-normal">Price</th>
                <th className="py-4 px-6 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} className="border-b border-stone-100 hover:bg-stone-50 transition-colors">
                  <td className="py-4 px-6 flex items-center gap-4">
                    <img src={product.image} alt="" className="w-12 h-12 object-cover bg-stone-200" />
                    <span className="font-medium">{product.name}</span>
                  </td>
                  <td className="py-4 px-6 text-stone-600">{product.category}</td>
                  <td className="py-4 px-6">${product.price}</td>
                  <td className="py-4 px-6 text-right">
                    <button onClick={() => handleEdit(product)} className="p-2 hover:text-stone-600 transition-colors"><Edit2 size={18} /></button>
                    <button onClick={() => deleteProduct(product.id)} className="p-2 hover:text-red-500 transition-colors ml-2"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
