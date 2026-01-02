import React, { useState } from 'react';
import { Course, Chapter } from '../types';
import { Clock, CheckCircle, Image as ImageIcon, Wand2, Edit } from 'lucide-react';
import Button from './Button';
import { generateImage } from '../services/geminiService';

interface CourseViewerProps {
  course: Course;
  onEditImage: (imageUrl: string) => void;
}

const CourseViewer: React.FC<CourseViewerProps> = ({ course, onEditImage }) => {
  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>({});
  const [loadingImages, setLoadingImages] = useState<Record<string, boolean>>({});

  // Generate banner separately if not exists
  const [bannerImage, setBannerImage] = useState<string | null>(null);
  const [isBannerLoading, setIsBannerLoading] = useState(false);

  const handleGenerateImage = async (chapterIndex: number, prompt: string) => {
    setLoadingImages(prev => ({ ...prev, [chapterIndex]: true }));
    try {
      const imageUrl = await generateImage(prompt);
      setGeneratedImages(prev => ({ ...prev, [chapterIndex]: imageUrl }));
    } catch (error) {
      alert("Failed to generate image. Please try again.");
    } finally {
      setLoadingImages(prev => ({ ...prev, [chapterIndex]: false }));
    }
  };

  const handleGenerateBanner = async () => {
    if (!course.bannerPrompt) return;
    setIsBannerLoading(true);
    try {
      const url = await generateImage(course.bannerPrompt);
      setBannerImage(url);
    } catch (e) {
      alert("Failed to generate banner.");
    } finally {
      setIsBannerLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      {/* Course Header */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
        <div className="h-64 bg-gradient-to-r from-blue-600 to-purple-600 relative flex items-center justify-center">
            {bannerImage ? (
                <img src={bannerImage} alt="Course Banner" className="w-full h-full object-cover" />
            ) : (
                 <div className="text-center p-6 text-white">
                    <h1 className="text-4xl font-bold mb-4">{course.name}</h1>
                    {course.bannerPrompt && (
                         <Button 
                            variant="secondary" 
                            size="sm" 
                            onClick={handleGenerateBanner}
                            isLoading={isBannerLoading}
                         >
                            <Wand2 className="w-4 h-4 mr-2" />
                            Generate 3D Banner
                         </Button>
                    )}
                 </div>
            )}
           
            {bannerImage && (
                 <div className="absolute top-4 right-4">
                     <Button variant="secondary" size="sm" onClick={() => onEditImage(bannerImage)}>
                         <Edit className="w-4 h-4 mr-2" /> Edit Banner
                     </Button>
                 </div>
            )}
        </div>
        
        <div className="p-8">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">{course.category}</span>
            <span className="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full">{course.level}</span>
            <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">{course.noOfChapters} Chapters</span>
          </div>
          
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            {course.description}
          </p>
        </div>
      </div>

      {/* Chapters */}
      <div className="space-y-6">
        {course.chapters.map((chapter, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="md:flex">
              {/* Image Section */}
              <div className="md:w-1/3 bg-gray-50 relative min-h-[200px] flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-100">
                {generatedImages[index] ? (
                  <>
                    <img 
                      src={generatedImages[index]} 
                      alt={chapter.chapterName} 
                      className="w-full h-full object-cover absolute inset-0"
                    />
                    <div className="absolute bottom-3 right-3 flex gap-2">
                        <Button 
                            variant="secondary" 
                            size="sm"
                            className="shadow-md bg-white/90 hover:bg-white"
                            onClick={() => onEditImage(generatedImages[index])}
                        >
                            <Edit className="w-4 h-4" />
                        </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center p-4">
                    <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleGenerateImage(index, chapter.imagePrompt)}
                      isLoading={loadingImages[index]}
                    >
                      <Wand2 className="w-4 h-4 mr-2" />
                      Generate Visual
                    </Button>
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="md:w-2/3 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Chapter {index + 1}</span>
                    <h3 className="text-xl font-bold text-gray-900 mt-1">{chapter.chapterName}</h3>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    {chapter.duration}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-700">Topics covered:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {chapter.topics.map((topic, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseViewer;