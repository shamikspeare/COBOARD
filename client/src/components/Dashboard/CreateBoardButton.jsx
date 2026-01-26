import {useState} from 'react';
import { Plus, Loader2 } from 'lucide-react';
import useCreateWhiteboard from '../../hooks/Dashboard/useCreateWhiteboard';
import CreateModal from './CreateModal';

const CreateBoardButton = () => {

  const [isModalOpen, setIsModalOpen] = useState(false);

  const { createBoard, isPending } = useCreateWhiteboard();

  const handleCreateWhiteboard = (title) => {
      createBoard(title, {
      onSuccess: () => setIsModalOpen(false) 
    });
  };

  return (
    <>
    <button
      onClick={() => setIsModalOpen(true)}
      disabled={isPending}
      className="group relative h-full w-full bg-yellow-100/30 rounded-2xl border-2 border-dashed border-gray-200 hover:border-yellow-400 hover:bg-yellow-50/30 transition-all duration-300 flex items-center justify-center overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <div className="flex flex-col items-center gap-3">
        {/* The Action Circle */}
        <div className={`p-4 bg-yellow-400 rounded-full shadow-md transition-all duration-350 
          ${isPending ? 'animate-pulse' : 'group-hover:scale-110 group-hover:rotate-90'}`}
        >
          <Plus className="w-8 h-8 text-gray-900" />
        </div>

        {/* Semantic Label */}
        <span className="font-bold text-yellow-500 group-hover:text-yellow-600 transition-colors text-xs uppercase tracking-widest">
          {isPending ? 'Generating...' : 'New Whiteboard'}
        </span>
      </div>

      {/* Hover Tint Overlay */}
      <div className="absolute inset-0 bg-yellow-400/0 group-hover:bg-yellow-400/5 transition-colors pointer-events-none" />
    </button>

    <CreateModal
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
      onSubmit={handleCreateWhiteboard}
      isPending={isPending}
    />
    </>
  );
};

export default CreateBoardButton;