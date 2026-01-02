import React, { useState } from 'react';
import { BookOpen, Layers } from 'lucide-react';
import Button from './Button';

interface CourseGeneratorProps {
  onGenerate: (topic: string, chapters: number) => void;
  isGenerating: boolean;
}

const CourseGenerator: React.FC<CourseGeneratorProps> = ({ onGenerate, isGenerating }) => {
  const [topic, setTopic] = useState('React js');
  const [chapters, setChapters] = useState(3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim()) {
      onGenerate(topic, chapters);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
          <BookOpen className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Create Your Course</h2>
        <p className="text-gray-500 mt-2">Enter a topic and let Gemini structure your learning journey.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-1">
            Topic to Learn
          </label>
          <div className="relative">
            <input
              type="text"
              id="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none"
              placeholder="e.g., Python for Data Science"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="chapters" className="block text-sm font-medium text-gray-700 mb-1">
            Number of Chapters
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Layers className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="number"
              id="chapters"
              min="1"
              max="10"
              value={chapters}
              onChange={(e) => setChapters(parseInt(e.target.value))}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none"
              required
            />
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          isLoading={isGenerating}
        >
          {isGenerating ? 'Designing Course...' : 'Generate Course'}
        </Button>
      </form>
    </div>
  );
};

export default CourseGenerator;