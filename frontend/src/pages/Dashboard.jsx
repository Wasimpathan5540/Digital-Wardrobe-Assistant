import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { 
  LogOut, Plus, Trash2, Filter, Sparkles, Shirt, 
  Scissors, Footprints, CloudSun, Calendar, Search 
} from "lucide-react";

// --- Sub-Components ---

const Navbar = ({ onLogout }) => (
  <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center gap-2">
          <div className="bg-slate-900 text-white p-1.5 rounded-lg">
            <Shirt size={20} />
          </div>
          <span className="font-serif text-xl font-bold text-slate-900 tracking-tight">
            Digital Wardrobe
          </span>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-red-600 transition-colors px-3 py-2 rounded-lg hover:bg-red-50"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  </nav>
);

const SuggestionCard = ({ outfit, onSuggest, isLoading }) => (
  <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-lg overflow-hidden relative">
    <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
    <div className="relative z-10">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold mb-1">AI Stylist</h2>
          <p className="text-indigo-100 text-sm">Get the perfect look for today.</p>
        </div>
        <Sparkles className="text-yellow-300" size={24} />
      </div>

      {outfit ? (
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 mb-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg"><Shirt size={16} /></div>
              <div><span className="text-xs text-indigo-200 block">Top</span><span className="font-medium">{outfit.top.name}</span></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg"><Scissors size={16} /></div>
              <div><span className="text-xs text-indigo-200 block">Bottom</span><span className="font-medium">{outfit.bottom.name}</span></div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg"><Footprints size={16} /></div>
              <div><span className="text-xs text-indigo-200 block">Shoes</span><span className="font-medium">{outfit.shoes.name}</span></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-40 flex items-center justify-center text-indigo-200 border-2 border-dashed border-white/20 rounded-xl mb-4">
          <span className="text-sm">No outfit generated yet</span>
        </div>
      )}

      <button
        onClick={onSuggest}
        disabled={isLoading}
        className="w-full bg-white text-indigo-600 py-2.5 rounded-lg font-semibold hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
      >
        <Sparkles size={18} />
        {isLoading ? "Styling..." : "Suggest Outfit"}
      </button>
    </div>
  </div>
);

const AddItemForm = ({ formData, handleChange, handleAdd }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
      <Plus size={20} className="text-slate-400" />
      Add New Item
    </h3>
    <form onSubmit={handleAdd} className="space-y-4">
      <div>
        <input
          name="name"
          placeholder="Item Name (e.g. Navy Blazer)"
          className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 outline-none"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <input
          name="color"
          placeholder="Color"
          className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-slate-900 outline-none"
          value={formData.color}
          onChange={handleChange}
          required
        />
        <select name="type" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none" onChange={handleChange} value={formData.type}>
          <option value="shirt">Shirt</option>
          <option value="jeans">Jeans</option>
          <option value="pants">Pants</option>
          <option value="shoes">Shoes</option>
          <option value="jacket">Jacket</option>
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <select name="season" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none" onChange={handleChange} value={formData.season}>
          <option value="all">All Seasons</option>
          <option value="summer">Summer</option>
          <option value="winter">Winter</option>
        </select>
        <select name="occasion" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none" onChange={handleChange} value={formData.occasion}>
          <option value="casual">Casual</option>
          <option value="formal">Formal</option>
          <option value="party">Party</option>
        </select>
      </div>
      <button className="w-full bg-slate-900 text-white py-2.5 rounded-lg font-medium hover:bg-slate-800 transition-colors">
        Add to Wardrobe
      </button>
    </form>
  </div>
);

const ItemCard = ({ item, onDelete }) => {
  // Helper to choose icon based on type
  const getIcon = (type) => {
    switch(type) {
      case 'shoes': return <Footprints size={24} />;
      case 'jeans': case 'pants': return <Scissors size={24} />;
      default: return <Shirt size={24} />;
    }
  };

  return (
    <div className="group bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 relative">
      <div className="flex justify-between items-start mb-3">
        <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-colors">
          {getIcon(item.type)}
        </div>
        <button 
          onClick={() => onDelete(item._id)}
          className="text-gray-300 hover:text-red-500 transition-colors p-1"
        >
          <Trash2 size={18} />
        </button>
      </div>
      
      <h4 className="font-bold text-slate-900 mb-1">{item.name}</h4>
      <p className="text-xs text-gray-500 mb-3 capitalize">{item.color} • {item.type}</p>
      
      <div className="flex gap-2">
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-[10px] font-medium uppercase tracking-wide">
          <CloudSun size={10} /> {item.season}
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-purple-50 text-purple-700 text-[10px] font-medium uppercase tracking-wide">
          <Calendar size={10} /> {item.occasion}
        </span>
      </div>
    </div>
  );
};

// --- Main Component ---

function Dashboard() {
  const navigate = useNavigate();
  const [outfit, setOutfit] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    type: "shirt",
    color: "",
    season: "all",
    occasion: "casual",
  });

  // Filter State
  const [filters, setFilters] = useState({
    season: "",
    occasion: "",
  });

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await api.get("/wardrobe");
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilter = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams(filters).toString();
      const res = await api.get(`/wardrobe/filter?${query}`);
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/wardrobe", formData);
      setFormData({
        name: "",
        type: "shirt",
        color: "",
        season: "all",
        occasion: "casual",
      });
      fetchItems();
    } catch (err) {
      alert("Failed to add item");
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`/wardrobe/${id}`);
      fetchItems();
    } catch (err) {
      console.error(err);
    }
  };

  const suggestOutfit = async () => {
    setAiLoading(true);
    try {
      const res = await api.get(
        `/wardrobe/suggest?season=${filters.season}&occasion=${filters.occasion}`
      );
      setOutfit(res.data);
    } catch (error) {
      alert(error.response?.data?.message || "Could not generate outfit");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar onLogout={handleLogout} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Top Section: AI & Add Item */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* AI Suggestions Panel */}
          <div className="md:col-span-1">
             <SuggestionCard 
                outfit={outfit} 
                onSuggest={suggestOutfit} 
                isLoading={aiLoading} 
             />
          </div>

          {/* Quick Add Form */}
          <div className="md:col-span-2">
            <AddItemForm 
              formData={formData} 
              handleChange={handleChange} 
              handleAdd={handleAdd} 
            />
          </div>
        </div>

        <div className="border-t border-gray-200 my-8"></div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">My Collection</h2>
            <p className="text-gray-500 text-sm">{items.length} items in wardrobe</p>
          </div>
          
          <div className="flex gap-2 bg-white p-2 rounded-lg shadow-sm border border-gray-100">
             <div className="relative">
                <select
                  name="season"
                  className="pl-8 pr-4 py-2 bg-gray-50 border border-transparent hover:bg-gray-100 rounded-md text-sm outline-none appearance-none cursor-pointer"
                  onChange={handleFilterChange}
                >
                  <option value="">All Seasons</option>
                  <option value="summer">Summer</option>
                  <option value="winter">Winter</option>
                </select>
                <CloudSun size={14} className="absolute left-2.5 top-3 text-gray-500 pointer-events-none"/>
             </div>

             <div className="relative">
                <select
                  name="occasion"
                  className="pl-8 pr-4 py-2 bg-gray-50 border border-transparent hover:bg-gray-100 rounded-md text-sm outline-none appearance-none cursor-pointer"
                  onChange={handleFilterChange}
                >
                  <option value="">All Occasions</option>
                  <option value="casual">Casual</option>
                  <option value="formal">Formal</option>
                  <option value="party">Party</option>
                </select>
                <Calendar size={14} className="absolute left-2.5 top-3 text-gray-500 pointer-events-none"/>
             </div>

             <button
              onClick={applyFilter}
              className="bg-slate-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-800 flex items-center gap-2"
            >
              <Filter size={14} /> Filter
            </button>
          </div>
        </div>

        {/* Items Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
          </div>
        ) : items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((item) => (
              <ItemCard key={item._id} item={item} onDelete={handleDelete} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
            <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
               <Shirt size={24} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">Your wardrobe is empty</h3>
            <p className="text-gray-500">Add some items above to get started.</p>
          </div>
        )}

      </main>
    </div>
  );
}

export default Dashboard;