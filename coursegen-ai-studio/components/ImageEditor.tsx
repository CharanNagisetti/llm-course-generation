import React, { useState } from 'react';
import { X, Send, Download } from 'lucide-react';
import Button from './Button';
import { editImage } from '../services/geminiService';

interface ImageEditorProps {
  initialImage: string;
  onClose: () => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ initialImage, onClose }) => {
  const [currentImage, setCurrentImage] = useState(initialImage);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [history, setHistory] = useState<string[]>([initialImage]);

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsProcessing(true);
    try {
      // Use the current image state for the next edit
      const newImage = await editImage(currentImage, prompt);
      setCurrentImage(newImage);
      setHistory([...history, newImage]);
      setPrompt('');
    } catch (error) {
      alert("Failed to edit image. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = currentImage;
    link.download = `edited-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleUndo = () => {
      if (history.length > 1) {
          const newHistory = [...history];
          newHistory.pop();
          setHistory(newHistory);
          setCurrentImage(newHistory[newHistory.length - 1]);
      }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
          <div>
            <h3 className="text-xl font-bold text-gray-900">AI Image Studio</h3>
            <p className="text-sm text-gray-500">Powered by Gemini 2.5 Flash Image (Nano Banana)</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Canvas Area */}
          <div className="flex-1 bg-gray-100 p-8 flex items-center justify-center relative overflow-auto">
            <img 
              src={currentImage} 
              alt="Editing canvas" 
              className="max-w-full max-h-full object-contain shadow-lg rounded-lg"
            />
            {isProcessing && (
              <div className="absolute inset-0 bg-white/50 flex items-center justify-center">
                 <div className="bg-white px-6 py-4 rounded-full shadow-xl flex items-center gap-3">
                     <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                     <span className="font-medium text-gray-700">Applying magic...</span>
                 </div>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="w-full md:w-80 bg-white border-l border-gray-200 p-6 flex flex-col">
            <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-4">Edit Instructions</h4>
                <p className="text-sm text-gray-600 mb-6">
                    Describe what you want to change. For example:
                    <br/><br/>
                    • "Add a retro filter"
                    <br/>
                    • "Make it look like a sketch"
                    <br/>
                    • "Add a laptop on the table"
                </p>
                
                <form onSubmit={handleEdit}>
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="What should we change?"
                        className="w-full h-32 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none mb-4 text-sm"
                        disabled={isProcessing}
                    />
                    <Button 
                        type="submit" 
                        variant="primary" 
                        className="w-full"
                        disabled={!prompt.trim() || isProcessing}
                    >
                        <Send className="w-4 h-4 mr-2" />
                        Apply Edit
                    </Button>
                </form>
            </div>

            <div className="mt-auto space-y-3 pt-6 border-t border-gray-100">
                <div className="flex gap-2">
                    <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={handleUndo}
                        disabled={history.length <= 1 || isProcessing}
                    >
                        Undo
                    </Button>
                    <Button 
                        variant="secondary" 
                        className="flex-1"
                        onClick={handleDownload}
                    >
                        <Download className="w-4 h-4 mr-2" />
                        Save
                    </Button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;