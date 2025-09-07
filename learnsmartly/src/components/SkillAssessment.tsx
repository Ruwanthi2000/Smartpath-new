import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { 
  Brain, 
  Code, 
  BarChart, 
  Globe, 
  Smartphone, 
  Briefcase, 
  TrendingUp, 
  PieChart,
  Palette,
  Video,
  Languages
} from 'lucide-react';

interface SkillAssessmentProps {
  onComplete: (assessment: SkillAssessmentData) => void;
  onClose: () => void;
}

interface SkillAssessmentData {
  programming_skills: number;
  data_analysis: number;
  web_development: number;
  mobile_development: number;
  machine_learning: number;
  project_management: number;
  digital_marketing: number;
  business_analysis: number;
  graphic_design: number;
  video_editing: number;
  english_proficiency: number;
}

const SkillAssessment: React.FC<SkillAssessmentProps> = ({ onComplete, onClose }) => {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [assessment, setAssessment] = useState<SkillAssessmentData>({
    programming_skills: 1,
    data_analysis: 1,
    web_development: 1,
    mobile_development: 1,
    machine_learning: 1,
    project_management: 1,
    digital_marketing: 1,
    business_analysis: 1,
    graphic_design: 1,
    video_editing: 1,
    english_proficiency: 3,
  });

  const skillCategories = [
    {
      title: "Technical Skills",
      skills: [
        { key: 'programming_skills', label: 'Programming Skills', icon: Code, description: 'General programming knowledge (Python, Java, etc.)' },
        { key: 'data_analysis', label: 'Data Analysis', icon: BarChart, description: 'Data manipulation, statistics, and analysis' },
        { key: 'web_development', label: 'Web Development', icon: Globe, description: 'HTML, CSS, JavaScript, frameworks' },
        { key: 'mobile_development', label: 'Mobile Development', icon: Smartphone, description: 'iOS, Android, React Native, Flutter' },
        { key: 'machine_learning', label: 'Machine Learning', icon: Brain, description: 'AI, ML algorithms, deep learning' },
      ]
    },
    {
      title: "Business Skills",
      skills: [
        { key: 'project_management', label: 'Project Management', icon: Briefcase, description: 'Planning, organizing, and managing projects' },
        { key: 'digital_marketing', label: 'Digital Marketing', icon: TrendingUp, description: 'SEO, social media, online advertising' },
        { key: 'business_analysis', label: 'Business Analysis', icon: PieChart, description: 'Requirements analysis, process improvement' },
      ]
    },
    {
      title: "Creative Skills",
      skills: [
        { key: 'graphic_design', label: 'Graphic Design', icon: Palette, description: 'Visual design, Adobe Creative Suite' },
        { key: 'video_editing', label: 'Video Editing', icon: Video, description: 'Video production and post-processing' },
        { key: 'english_proficiency', label: 'English Proficiency', icon: Languages, description: 'English language skills' },
      ]
    }
  ];

  const skillLevels = [
    { value: 1, label: 'No Experience', description: 'Never worked with this' },
    { value: 2, label: 'Basic', description: 'Some exposure or learning' },
    { value: 3, label: 'Intermediate', description: 'Can work independently' },
    { value: 4, label: 'Advanced', description: 'Can teach others' },
    { value: 5, label: 'Expert', description: 'Industry expert level' },
  ];

  const totalSteps = skillCategories.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleSkillChange = (skillKey: keyof SkillAssessmentData, value: number[]) => {
    setAssessment(prev => ({
      ...prev,
      [skillKey]: value[0]
    }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/skill-assessment/', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(assessment),
      });

      if (response.ok) {
        toast({
          title: "Assessment Complete!",
          description: "Your skill assessment has been saved. Generating personalized recommendations...",
        });
        onComplete(assessment);
      } else {
        throw new Error('Failed to save assessment');
      }
    } catch (error) {
      console.error('Assessment submission error:', error);
      toast({
        title: "Error",
        description: "Failed to save your assessment. Please try again.",
        variant: "destructive",
      });
    }
  };

  const currentCategory = skillCategories[currentStep];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-2xl">Skill Assessment</CardTitle>
            <Button variant="ghost" onClick={onClose}>×</Button>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Step {currentStep + 1} of {totalSteps}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-4">{currentCategory.title}</h3>
            <p className="text-gray-600 mb-6">
              Rate your current skill level in each area. Be honest - this helps us recommend the best courses for you!
            </p>
          </div>

          <div className="space-y-8">
            {currentCategory.skills.map((skill) => {
              const IconComponent = skill.icon;
              const currentValue = assessment[skill.key as keyof SkillAssessmentData];
              const currentLevel = skillLevels.find(level => level.value === currentValue);

              return (
                <div key={skill.key} className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <IconComponent className="h-6 w-6 text-brand-blue" />
                    <div>
                      <h4 className="font-medium">{skill.label}</h4>
                      <p className="text-sm text-gray-600">{skill.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <Slider
                      value={[currentValue]}
                      onValueChange={(value) => handleSkillChange(skill.key as keyof SkillAssessmentData, value)}
                      max={5}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                    
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>No Experience</span>
                      <span>Expert</span>
                    </div>
                    
                    {currentLevel && (
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <div className="font-medium text-brand-blue">{currentLevel.label}</div>
                        <div className="text-sm text-gray-600">{currentLevel.description}</div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between pt-6">
            <Button 
              variant="outline" 
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              Previous
            </Button>
            
            <Button onClick={handleNext}>
              {currentStep === totalSteps - 1 ? 'Complete Assessment' : 'Next'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SkillAssessment;
