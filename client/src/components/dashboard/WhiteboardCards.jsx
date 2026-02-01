import React from 'react';
import { ExternalLink, Calendar,Trash2, Loader2 } from 'lucide-react';
import useDeleteWhiteboard from '../../hooks/dashboard/useDeleteWhiteboard';

const WhiteboardCards = ({ board }) => {
  // Format the date to look clean (e.g., "Jan 25, 2026")
  const formattedDate = new Date(board.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const { mutate: deleteBoard, isPending } = useDeleteWhiteboard();

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this whiteboard?")) {
      deleteBoard(board.roomId);
    }
  }

  return (
    <a
      href={`/whiteboard/${board.roomId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-yellow-400 transition-all duration-300 overflow-hidden active:scale-[0.98]"
    >
      {/* 1. The Thumbnail Section (Generic White for now) */}
      <div className="relative aspect-video bg-gray-50 flex items-center justify-center overflow-hidden border-b border-gray-100">
        {/* Pattern Background to make the "White" look intentional, not empty */}
        <div className="absolute inset-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>
        
        {/* Centered Icon that pops on hover */}
        <div className="z-10 p-4 bg-white rounded-xl shadow-sm group-hover:rotate-3 group-hover:scale-110 transition-transform duration-300">
          <div className="w-8 h-8 border-2 border-dashed border-gray-300 rounded-md" />
        </div>

        <button 
        onClick={handleDelete}
        disabled={isPending}
        className="absolute top-3 right-3 p-2 bg-red-50 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white z-20"
      >
        {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
      </button>

      </div>

      {/* 2. Content Section */}
      <div className="p-4 flex flex-col gap-1">
        <h3 className="font-bold text-gray-800 truncate text-sm">
          {board.title || "Untitled Masterpiece"}
        </h3>
        
        <div className="flex items-center gap-2 text-gray-400">
          <Calendar className="w-3 h-3" />
          <span className="text-[11px] font-medium uppercase tracking-wider">
            {formattedDate}
          </span>
        </div>
      </div>
    </a>
  );
};

export default WhiteboardCards;