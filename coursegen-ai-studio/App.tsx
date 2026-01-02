import React, { useState } from 'react';
import { Sparkles, ArrowLeft } from 'lucide-react';
import CourseGenerator from './components/CourseGenerator';
import CourseViewer from './components/CourseViewer';
import ImageEditor from './components/ImageEditor';
import ChatBot from './components/ChatBot';
import { Course } from './types';
import { generateCoursePlan } from './services/geminiService';

function App() {
  const [course, setCourse] = useState<Course | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [editingImage, setEditingImage] = useState<string | null>(null);

  const handleGenerateCourse = async (topic: string, chapters: number) => {
    setIsGenerating(true);
    try {
      const generatedCourse = await generateCoursePlan(topic, chapters);
      setCourse(generatedCourse);
    } catch (error) {
      console.error(error);
      alert("Failed to generate course. Please ensure your API key is valid and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCourse(null)}>
              <div className="bg-blue-600 p-2 rounded-lg">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                CourseGen AI
              </span>
            </div>
            {course && (
                <button 
                    onClick={() => setCourse(null)}
                    className="text-gray-500 hover:text-gray-900 flex items-center text-sm font-medium"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    New Course
                </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!course ? (
          <div className="animate-fadeIn">
             <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
                  Master Any Subject with <span className="text-blue-600">AI</span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Instantly generate comprehensive course structures, visual aids, and interactive content powered by Google's Gemini models.
                </p>
             </div>
            <CourseGenerator onGenerate={handleGenerateCourse} isGenerating={isGenerating} />
            
            {/* Feature Highlights */}
            <div className="grid md:grid-cols-3 gap-8 mt-20">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                        <Sparkles className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Instant Curriculum</h3>
                    <p className="text-gray-500 text-sm">Get structured learning paths with chapters, timelines, and key topics in seconds using Gemini 3 Flash.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mb-4">
                        <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <h3 className="font-bold text-lg mb-2">Visual Learning</h3>
                    <p className="text-gray-500 text-sm">Auto-generate beautiful, flat-style illustrations for each chapter using Gemini 2.5 Flash Image.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center mb-4">
                        <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                    </div>
                    <h3 className="font-bold text-lg mb-2">Smart Editing</h3>
                    <p className="text-gray-500 text-sm">Customize your course images with natural language prompts using the Nano Banana powered editor.</p>
                </div>
            </div>
          </div>
        ) : (
          <CourseViewer course={course} onEditImage={setEditingImage} />
        )}
      </main>

      {/* Overlays */}
      {editingImage && (
        <ImageEditor 
          initialImage={editingImage} 
          onClose={() => setEditingImage(null)} 
        />
      )}
      
      <ChatBot />
    </div>
  );
}

export default App;