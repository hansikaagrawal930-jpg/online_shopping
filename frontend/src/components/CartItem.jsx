import { motion } from 'framer-motion';
import { Plus, Minus, Trash2 } from 'lucide-react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-md"
    >
      <img
        src={item.image_url}
        alt={item.name}
        className="w-24 h-24 object-cover rounded-lg"
      />
      
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800">{item.name}</h3>
        <p className="text-blue-600 font-bold mt-1">${item.price}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="font-semibold w-8 text-center">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="text-right">
        <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
      </div>

      <button
        onClick={() => onRemove(item.id)}
        className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </motion.div>
  );
};

export default CartItem;