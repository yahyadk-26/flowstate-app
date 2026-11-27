import React, { useState, useEffect } from 'react';
import { 
  BookMarked, X, Image as ImageIcon, Plus, Trash2, Copy, Check, 
  FolderPlus, Folder, ChevronRight 
} from 'lucide-react';
import { playClickSound } from '../utils/sound';

const DEFAULT_FORMULAS = {
  organic: [
    { title: 'Markovnikov vs Anti-Markovnikov', text: 'Markovnikov: H adds to carbon with more H. Anti-Markovnikov: Peroxide effect (HBr + ROOR).' },
    { title: 'Reducing Agents', text: 'LiAlH4: Strong reducer (Esters, Acids, Ketones -> Alcohols). NaBH4: Mild (only Aldehydes & Ketones).' },
    { title: 'Oxidizing Agents', text: 'PCC: 1° Alcohol -> Aldehyde (stops at aldehyde). KMnO4 / K2Cr2O7: 1° Alcohol -> Carboxylic Acid.' },
    { title: 'Grignard Reagent (R-Mg-X)', text: 'R-MgX + HCHO -> 1° Alcohol. R-MgX + R\'CHO -> 2° Alcohol. R-MgX + Ketone -> 3° Alcohol.' }
  ],
  physics: [
    { title: 'Kinematics', text: 'v = u + at | s = ut + ½at² | v² = u² + 2as' },
    { title: 'Rotational Dynamics', text: 'τ = Iα | L = Iω | K_rot = ½Iω² | Work = τΔθ' },
    { title: 'Electrostatics', text: 'F = kq1q2/r² | E = F/q | V = kq/r | U = kq1q2/r' },
    { title: 'Photoelectric Effect', text: 'E = hν = W + KE_max = hν0 + eV_s' }
  ],
  math: [
    { title: 'Calculus Integrals', text: '∫(1/x)dx = ln|x| | ∫e^(ax)dx = (1/a)e^(ax) | ∫sec²x dx = tan x' },
    { title: 'Trig Identities', text: 'sin(2θ) = 2sinθcosθ | cos(2θ) = cos²θ - sin²θ = 2cos²θ - 1 | tan(A+B) = (tanA + tanB)/(1 - tanA tanB)' },
    { title: 'Vectors & 3D', text: 'a·b = |a||b|cosθ | a×b = |a||b|sinθ n̂ | Distance: d = |ax1 + by1 + cz1 + d| / √(a² + b² + c²)' }
  ]
};

const DEFAULT_FOLDERS = ['General', 'Organic Chemistry', 'Physics Mechanics', 'Calculus'];

export default function FormulaDrawer({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('saved'); // 'saved', 'organic', 'physics', 'math'
  const [folders, setFolders] = useState(() => {
    try {
      const saved = localStorage.getItem('flow_formula_folders');
      return saved ? JSON.parse(saved) : DEFAULT_FOLDERS;
    } catch (e) {
      return DEFAULT_FOLDERS;
    }
  });
  const [selectedFolder, setSelectedFolder] = useState('All');
  const [newFolderName, setNewFolderName] = useState('');
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);

  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('flow_rich_formula_notes');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Note creation form state
  const [noteTitle, setNoteTitle] = useState('');
  const [noteText, setNoteText] = useState('');
  const [noteFolder, setNoteFolder] = useState(folders[0] || 'General');
  const [noteImages, setNoteImages] = useState([]); // Array of base64 images
  const [copiedIndex, setCopiedIndex] = useState(null);

  // Paste listener to add image to the current draft note or create a new note
  useEffect(() => {
    if (!isOpen || activeTab !== 'saved') return;

    const handlePaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          const reader = new FileReader();
          reader.onload = (event) => {
            const base64 = event.target.result;
            setNoteImages(prev => [...prev, base64]);
          };
          reader.readAsDataURL(file);
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [isOpen, activeTab]);

  const handleCreateFolder = (e) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    const name = newFolderName.trim();
    if (!folders.includes(name)) {
      playClickSound();
      const updated = [...folders, name];
      setFolders(updated);
      localStorage.setItem('flow_formula_folders', JSON.stringify(updated));
      setSelectedFolder(name);
      setNoteFolder(name);
      setNewFolderName('');
      setIsCreatingFolder(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target.result;
      setNoteImages(prev => [...prev, base64]);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveDraftImage = (index) => {
    setNoteImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!noteTitle.trim() && noteImages.length === 0) return;

    playClickSound();
    const newNote = {
      id: Date.now(),
      title: noteTitle.trim() || 'Untitled Formula Note',
      folder: noteFolder || 'General',
      text: noteText.trim(),
      images: noteImages,
      createdAt: new Date().toLocaleDateString([], { month: 'short', day: 'numeric' })
    };

    const updated = [newNote, ...notes];
    setNotes(updated);
    localStorage.setItem('flow_rich_formula_notes', JSON.stringify(updated));

    // Reset draft form
    setNoteTitle('');
    setNoteText('');
    setNoteImages([]);
  };

  const handleDeleteNote = (id) => {
    playClickSound();
    const updated = notes.filter(n => n.id !== id);
    setNotes(updated);
    localStorage.setItem('flow_rich_formula_notes', JSON.stringify(updated));
  };

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  if (!isOpen) return null;

  const filteredNotes = selectedFolder === 'All' 
    ? notes 
    : notes.filter(n => n.folder === selectedFolder);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl h-[90vh] bg-zinc-950/95 border border-white/15 rounded-3xl shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden animate-in slide-in-from-right-8 duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
              <BookMarked className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">Formula & Reaction Cheat-Sheet</h3>
              <p className="text-xs text-zinc-400">Organized in Folders • Text & Multiple Pictures per Note</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Primary Tabs */}
        <div className="flex items-center gap-2 px-5 py-2.5 border-b border-white/10 bg-black/40">
          {[
            { id: 'saved', label: `⭐ My Saved Folders (${notes.length})` },
            { id: 'organic', label: '🧪 Organic Chem' },
            { id: 'physics', label: '⚛️ Physics' },
            { id: 'math', label: '📐 Math' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                playClickSound();
                setActiveTab(tab.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-lg'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Body */}
        {activeTab === 'saved' ? (
          <div className="flex-1 flex overflow-hidden">
            {/* Left Column: Folders List */}
            <div className="w-48 border-r border-white/10 p-3 flex flex-col bg-black/40">
              <div className="flex items-center justify-between px-2 mb-2">
                <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold">Folders</span>
                <button
                  onClick={() => setIsCreatingFolder(true)}
                  className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10"
                  title="New Folder"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                </button>
              </div>

              {isCreatingFolder && (
                <form onSubmit={handleCreateFolder} className="mb-2 px-1">
                  <input
                    type="text"
                    placeholder="Folder name..."
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    autoFocus
                    className="w-full bg-white/10 text-white text-xs px-2 py-1 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-400 mb-1"
                  />
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => setIsCreatingFolder(false)}
                      className="text-[10px] text-zinc-500 hover:text-zinc-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="text-[10px] text-purple-400 font-bold"
                    >
                      Add
                    </button>
                  </div>
                </form>
              )}

              <div className="flex-1 overflow-y-auto space-y-1">
                <button
                  onClick={() => setSelectedFolder('All')}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    selectedFolder === 'All'
                      ? 'bg-purple-500/20 text-purple-300 font-bold'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Folder className="w-3.5 h-3.5" />
                    <span>All Notes</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-600">{notes.length}</span>
                </button>

                {folders.map(f => {
                  const count = notes.filter(n => n.folder === f).length;
                  return (
                    <button
                      key={f}
                      onClick={() => {
                        setSelectedFolder(f);
                        setNoteFolder(f);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        selectedFolder === f
                          ? 'bg-purple-500/20 text-purple-300 font-bold'
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Folder className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{f}</span>
                      </div>
                      <span className="text-[10px] font-mono text-zinc-600 shrink-0">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Notes & Rich Creation Form */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              
              {/* Rich Note Creator */}
              <form onSubmit={handleSaveNote} className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    placeholder="Note or Reaction Title (e.g. SN1 vs SN2 mechanism)..."
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-purple-500 font-bold"
                  />

                  {/* Folder Selector Dropdown */}
                  <select
                    value={noteFolder}
                    onChange={(e) => setNoteFolder(e.target.value)}
                    className="bg-black/60 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-purple-300 focus:outline-none font-medium"
                  >
                    {folders.map(f => (
                      <option key={f} value={f} className="bg-zinc-900 text-white">{f}</option>
                    ))}
                  </select>
                </div>

                <textarea
                  rows={2}
                  placeholder="Formulas, key conditions, reagents, or notes..."
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-xs text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-purple-500"
                />

                {/* Attached pictures preview in draft note */}
                {noteImages.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {noteImages.map((imgSrc, i) => (
                      <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border border-white/20 bg-black/50 group">
                        <img src={imgSrc} alt="attachment" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveDraftImage(i)}
                          className="absolute top-1 right-1 p-1 rounded-full bg-black/80 text-rose-400 hover:text-white"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bottom Action Bar */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    <label className="shiny-bling flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer border border-white/10">
                      <ImageIcon className="w-3.5 h-3.5 text-purple-400" />
                      <span>Add Picture</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                    <span className="text-[10px] text-zinc-500">Or press <strong>Ctrl+V</strong> to paste diagram screenshot</span>
                  </div>

                  <button
                    type="submit"
                    className="shiny-bling px-4 py-1.5 rounded-xl bg-purple-500 text-white text-xs font-bold hover:bg-purple-400 shadow-lg"
                  >
                    Save to {noteFolder}
                  </button>
                </div>
              </form>

              {/* Notes List */}
              {filteredNotes.length === 0 ? (
                <div className="text-center py-12 text-xs text-zinc-500">
                  No notes in this folder yet. Create your first one above!
                </div>
              ) : (
                filteredNotes.map((note) => (
                  <div
                    key={note.id}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all space-y-3 group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs uppercase font-mono px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold">
                          {note.folder}
                        </span>
                        <h4 className="text-sm font-bold text-white tracking-wide">{note.title}</h4>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-zinc-600">{note.createdAt}</span>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="p-1 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100"
                          title="Delete note"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {note.text && (
                      <p className="font-mono text-xs text-purple-200/90 bg-black/40 p-2.5 rounded-xl border border-white/5 whitespace-pre-wrap leading-relaxed">
                        {note.text}
                      </p>
                    )}

                    {/* Rendered pictures inside note */}
                    {note.images && note.images.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {note.images.map((imgSrc, i) => (
                          <div key={i} className="rounded-xl overflow-hidden border border-white/10 bg-black/50 max-h-56 flex items-center justify-center p-1">
                            <img src={imgSrc} alt="formula diagram" className="max-w-full max-h-52 object-contain rounded-lg" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          /* Pre-seeded Formulas view */
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {DEFAULT_FORMULAS[activeTab]?.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all group"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <h4 className="text-sm font-bold text-white tracking-wide">{item.title}</h4>
                  <button
                    onClick={() => handleCopy(item.text, idx)}
                    className="p-1 rounded-lg text-zinc-500 hover:text-white hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100"
                    title="Copy formula"
                  >
                    {copiedIndex === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="font-mono text-xs text-purple-200/90 leading-relaxed bg-black/40 p-2.5 rounded-xl border border-white/5">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
