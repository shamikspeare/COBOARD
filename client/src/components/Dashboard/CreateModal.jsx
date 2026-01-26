import { useState } from 'react';

const CreateModal = ({ isOpen, onClose, onSubmit, isPending }) => {
    const [title, setTitle] = useState("");

    if (!isOpen) return null;
    
    return (
        /* 1. Full-screen Overlay with iOS Blur */
        <div 
            className="fixed inset-0 z-20 flex items-center justify-center p-4 animate-in fade-in duration-300"
            onClick={onClose} // Close if clicking on the blurred background
        >
            {/* The Blur Layer */}
            <div className="absolute inset-0 bg-black/50 " />

            {/* 2. The Modal Box (The "Glass" Card) */}
            <div 
                className="relative w-full max-w-sm bg-white/90 backdrop-blur-md rounded-[2.5rem] p-8 shadow-2xl border border-white/20 animate-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside the card
            >
                {/* Visual Handle for iOS feel */}
                <div className="flex justify-center mb-6">
                    <div className="w-12 h-1.5 bg-gray-300/50 rounded-full" />
                </div>

                <div className="text-center mb-8">
                    <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">New Whiteboard</h2>
                    <p className="text-gray-500 text-sm mt-1 font-medium">Give your idea a name</p>
                </div>
                
                <input
                    autoFocus
                    className="w-full px-4 py-4 bg-gray-200/50 rounded-2xl border-2 border-transparent focus:border-yellow-400 focus:bg-white outline-none transition-all duration-300 mb-8 text-gray-800 font-bold text-lg text-center placeholder:text-gray-400"
                    placeholder="e.g. Drone Brainstorm"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && title.trim() && onSubmit(title)}
                />

                <div className="flex flex-col gap-3">
                    <button
                        disabled={!title.trim() || isPending}
                        onClick={() => onSubmit(title)}
                        className="w-full py-4 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-2xl font-bold text-lg shadow-xl shadow-yellow-400/20 active:scale-[0.98] transition-all disabled:opacity-50 disabled:grayscale"
                    >
                        {isPending ? "Setting up..." : "Create Board"}
                    </button>
                    
                    <button 
                        onClick={onClose} 
                        className="w-full py-2 text-gray-400 hover:text-gray-600 font-bold text-md transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CreateModal;