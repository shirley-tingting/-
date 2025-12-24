import React, { useState, useRef } from 'react';
import Experience from './components/Experience';
import { TreeMorphState } from './types';

const App: React.FC = () => {
  const [treeState, setTreeState] = useState<TreeMorphState>(TreeMorphState.SCATTERED);
  // Store up to 12 image URLs
  const [images, setImages] = useState<(string | undefined)[]>(new Array(12).fill(undefined));
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleState = () => {
    setTreeState((prev) => 
      prev === TreeMorphState.SCATTERED 
        ? TreeMorphState.TREE_SHAPE 
        : TreeMorphState.SCATTERED
    );
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const newImages = [...images];
      let fileIndex = 0;
      
      // Find empty slots first, then overwrite if needed
      for (let i = 0; i < newImages.length; i++) {
        if (!newImages[i] && fileIndex < files.length) {
          newImages[i] = URL.createObjectURL(files[fileIndex]);
          fileIndex++;
        }
      }
      
      // If we still have files left, overwrite from beginning
      if (fileIndex < files.length) {
          let i = 0;
          while(fileIndex < files.length && i < 12) {
             newImages[i] = URL.createObjectURL(files[fileIndex]);
             fileIndex++;
             i++;
          }
      }

      setImages(newImages);
      // Auto-assemble tree on upload for immediate satisfaction
      if (treeState === TreeMorphState.SCATTERED) {
          setTreeState(TreeMorphState.TREE_SHAPE);
      }
    }
  };

  const isTree = treeState === TreeMorphState.TREE_SHAPE;

  return (
    <div className="relative w-full h-screen bg-black">
      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Experience state={treeState} images={images} />
      </div>

      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
        accept="image/*" 
        multiple 
      />

      {/* UI Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6 md:p-12">
        {/* Header */}
        <header className="flex flex-col items-center md:items-start text-center md:text-left pt-2 md:pt-0">
          <h1 className="text-3xl md:text-6xl font-serif text-[#FFD700] tracking-wider drop-shadow-[0_2px_10px_rgba(255,215,0,0.5)]" style={{ fontFamily: 'Cinzel, serif' }}>
            CHRISTMAS
          </h1>
          <h2 className="text-sm md:text-2xl text-emerald-100 uppercase tracking-[0.3em] font-light mt-1 md:mt-2" style={{ fontFamily: 'Playfair Display, serif' }}>
            Memories
          </h2>
        </header>

        {/* Controls */}
        <footer className="flex flex-col items-center justify-center pb-4 md:pb-8 gap-4">
            <div className="pointer-events-auto flex flex-row gap-3 items-center justify-center">
              {/* Primary Action Button - Compact on Mobile */}
              <button 
                onClick={toggleState}
                className={`
                  relative group px-6 py-3 md:px-12 md:py-4 overflow-hidden rounded-full 
                  transition-all duration-700 ease-out
                  border border-[#FFD700]
                  ${isTree ? 'bg-[#002211]/80' : 'bg-transparent'}
                  hover:bg-[#FFD700]
                  whitespace-nowrap
                `}
              >
                <span className={`
                  relative z-10 font-serif text-xs md:text-lg tracking-widest uppercase transition-colors duration-300
                  ${isTree ? 'text-[#FFD700]' : 'text-[#FFD700]'}
                  group-hover:text-[#002211]
                `}>
                  {isTree ? "Release Magic" : "Assemble Tree"}
                </span>
                <div className="absolute inset-0 bg-[#FFD700] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
              </button>

              {/* Upload Button - Compact on Mobile */}
              <button 
                onClick={handleUploadClick}
                className="
                  relative group px-4 py-3 md:px-8 md:py-4 overflow-hidden rounded-full 
                  transition-all duration-500 ease-out
                  bg-white/5 backdrop-blur-sm hover:bg-white/10
                  border border-white/20 hover:border-[#FFD700]/50
                  whitespace-nowrap
                "
              >
                 <span className="relative z-10 font-serif text-xs md:text-sm text-white/80 tracking-widest uppercase group-hover:text-[#FFD700] transition-colors">
                    + Add Memories
                 </span>
              </button>
            </div>
            
            <p className="text-[10px] md:text-xs text-[#FFD700]/40 tracking-widest uppercase font-light">
              Interactive 3D Experience • {images.filter(Boolean).length} / 12 Memories Added
            </p>
        </footer>
      </div>
      
      {/* Loading Overlay (Simple version) */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FFD700] to-transparent opacity-20"></div>
    </div>
  );
};

export default App;
