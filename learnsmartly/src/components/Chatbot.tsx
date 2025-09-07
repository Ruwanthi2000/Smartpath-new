import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  MessageCircle, 
  Send, 
  X, 
  Bot, 
  User,
  Minimize2,
  Maximize2,
  Sparkles
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isTyping?: boolean;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your AI learning assistant. I can help you find courses, answer questions about our platform, or provide personalized learning recommendations. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = [
    "Find courses for beginners",
    "Career change guidance",
    "Programming vs Data Science",
    "Take skill assessment",
    "Learning path recommendations",
    "Course platform comparison",
    "Tech skills in demand",
    "Certification advice"
  ];

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();

    // Course recommendations
    if (message.includes('course') || message.includes('find') || message.includes('recommend')) {
      if (message.includes('beginner')) {
        return "🎯 **Great choice for beginners!** Here are my top recommendations:\n\n**Programming:**\n• Python for Everybody (Coursera) - Perfect first language\n• Complete Web Developer Course (Udemy) - Build real projects\n\n**Data Science:**\n• Google Data Analytics Certificate (Coursera)\n• Python for Data Science Bootcamp (Udemy)\n\n**Business:**\n• Google Digital Marketing Certificate (Coursera)\n• Project Management Basics (Multiple platforms)\n\n💡 **Pro tip:** Take our skill assessment first for personalized recommendations based on your goals!";
      }
      return "I'd be happy to help you find the perfect courses! 🚀\n\nOur AI analyzes 100+ courses from:\n• **Coursera** - University partnerships & certificates\n• **Udemy** - Practical skills & bootcamps  \n• **edX** - Academic programs & free courses\n\n**To get personalized recommendations:**\n1. Take our 10-minute skill assessment\n2. Get AI-powered course matches with reasoning\n3. See match percentages for each course\n\nWhat field interests you most? Programming, Data Science, Business, or Design?";
    }
    
    if (message.includes('ai') || message.includes('recommendation') || message.includes('algorithm')) {
      return "Our AI recommendation system works by:\n\n🧠 **Analyzing your profile**: Skills, goals, and learning preferences\n📊 **Processing course data**: Content, difficulty, reviews from 10,000+ courses\n🎯 **Matching algorithms**: Finding courses that align with your objectives\n📈 **Continuous learning**: Improving recommendations based on your progress\n\nThe system considers factors like your skill level, time availability, preferred learning style, and career goals to suggest the most relevant courses.";
    }
    
    if (message.includes('platform') || message.includes('coursera') || message.includes('udemy') || message.includes('edx')) {
      return "We integrate with the top 3 online learning platforms:\n\n🎓 **Coursera**: 3,500+ university courses and professional certificates\n💻 **Udemy**: 5,000+ practical skills and bootcamp-style courses\n🏛️ **edX**: 1,500+ academic programs from top universities\n\nOur AI analyzes courses from all platforms to find the best matches for your learning goals, regardless of where they're hosted!";
    }
    
    if (message.includes('assessment') || message.includes('skill') || message.includes('test')) {
      return "Our skill assessment is designed to understand your current abilities and learning goals:\n\n✅ **Quick & Easy**: Takes about 10-15 minutes\n🎯 **Comprehensive**: Covers technical skills, soft skills, and interests\n🤖 **AI-Powered**: Results feed into our recommendation algorithm\n📊 **Personalized**: Creates your unique learner profile\n\nAfter completing the assessment, you'll get personalized course recommendations with match percentages. Would you like to start your assessment now?";
    }
    
    if (message.includes('price') || message.includes('cost') || message.includes('free') || message.includes('pricing')) {
      return "LearnSmartly offers flexible pricing options:\n\n🆓 **Free Plan**: Basic course browsing and limited recommendations\n⭐ **Pro Plan ($19/month)**: Unlimited AI recommendations, skill assessments, and progress tracking\n🚀 **Premium Plan ($39/month)**: Everything in Pro plus priority support, advanced analytics, and learning path creation\n\nMany courses on our partner platforms also offer free content, and we'll help you find free alternatives when available!";
    }
    
    if (message.includes('help') || message.includes('support') || message.includes('contact')) {
      return "I'm here to help! You can:\n\n💬 **Chat with me**: Ask any questions about courses or our platform\n📧 **Contact support**: support@learnsmartly.com\n📞 **Call us**: +1 (555) 123-4567\n🎯 **Take a tour**: Try our interactive platform walkthrough\n📚 **Visit help center**: Comprehensive guides and FAQs\n\nWhat specific area would you like help with?";
    }
    
    // Career change guidance
    if (message.includes('career change') || message.includes('switch career') || message.includes('new career')) {
      return "🚀 **Career change is exciting!** Here's my roadmap:\n\n**Step 1: Assess Your Goals**\n• What field interests you? (Tech, Data, Business, Design)\n• Timeline for transition?\n• Current transferable skills?\n\n**Step 2: Skill Gap Analysis**\n• Take our comprehensive skill assessment\n• Identify what you need to learn\n• Get personalized learning path\n\n**Step 3: Strategic Learning**\n• Start with foundational courses\n• Build portfolio projects\n• Get industry certifications\n\n**Popular Career Paths:**\n• **Tech**: Web Development (6-12 months)\n• **Data**: Data Analysis/Science (8-15 months)\n• **Business**: Digital Marketing (3-6 months)\n• **Design**: UX/UI Design (6-10 months)\n\nWhat field are you considering?";
    }

    // Programming vs Data Science
    if (message.includes('programming vs data') || message.includes('python vs javascript') || message.includes('which language')) {
      return "🤔 **Great question!** Here's the breakdown:\n\n**Programming (Web Development):**\n• **Languages**: JavaScript, Python, Java\n• **Timeline**: 6-12 months to job-ready\n• **Jobs**: Frontend/Backend Developer, Full-Stack\n• **Salary**: $60k-$120k+\n• **Best if**: You like building apps/websites\n\n**Data Science:**\n• **Languages**: Python, R, SQL\n• **Timeline**: 8-15 months (more math/stats)\n• **Jobs**: Data Analyst, Data Scientist, ML Engineer\n• **Salary**: $70k-$150k+\n• **Best if**: You love analyzing data/patterns\n\n**My Recommendation:**\n• **Start with Python** - works for both paths!\n• **Try both** - Take intro courses in each\n• **Consider your interests** - Building vs Analyzing\n\nWant specific course recommendations for either path?";
    }

    // Learning path recommendations
    if (message.includes('learning path') || message.includes('roadmap') || message.includes('study plan')) {
      return "🗺️ **Personalized Learning Paths** - Here's how I create them:\n\n**For Beginners:**\n1. **Foundation** (2-4 weeks)\n   • Basic computer skills\n   • Introduction to chosen field\n\n2. **Core Skills** (2-6 months)\n   • Essential tools and languages\n   • Hands-on projects\n\n3. **Specialization** (3-6 months)\n   • Advanced topics\n   • Industry-specific skills\n\n4. **Portfolio & Certification** (1-2 months)\n   • Real-world projects\n   • Professional certifications\n\n**Popular Paths:**\n• **Web Developer**: HTML/CSS → JavaScript → React → Node.js\n• **Data Analyst**: Excel → SQL → Python → Tableau\n• **Digital Marketer**: Fundamentals → SEO → Social Media → Analytics\n\n**Want a custom path?** Take our skill assessment for AI-generated recommendations!";
    }

    // Tech skills in demand
    if (message.includes('in demand') || message.includes('trending') || message.includes('2024') || message.includes('hot skills')) {
      return "🔥 **Most In-Demand Tech Skills for 2024:**\n\n**Programming & Development:**\n• **Python** - AI/ML, Web Development, Data\n• **JavaScript** - Web Development, Mobile Apps\n• **React/Vue** - Frontend Frameworks\n• **Node.js** - Backend Development\n\n**Data & AI:**\n• **Machine Learning** - Huge growth area\n• **Data Analysis** - Every company needs this\n• **SQL** - Database skills always needed\n• **Power BI/Tableau** - Data visualization\n\n**Cloud & DevOps:**\n• **AWS/Azure** - Cloud computing\n• **Docker/Kubernetes** - Containerization\n• **DevOps** - Automation and deployment\n\n**Business & Design:**\n• **Digital Marketing** - SEO, Social Media\n• **UX/UI Design** - User experience\n• **Project Management** - Agile, Scrum\n\n**💡 Pro Tip:** Combine technical + business skills for maximum value!\n\nWhich area interests you most?";
    }

    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! 👋 Welcome to LearnSmartly! I'm your AI learning assistant, and I'm excited to help you on your learning journey. \n\nI can help you:\n• Find personalized course recommendations\n• Understand how our AI works\n• Navigate the platform\n• Answer questions about pricing and features\n\nWhat would you like to explore first?";
    }
    
    // Default response
    return "That's a great question! While I'm still learning, I can help you with:\n\n🎯 Course recommendations and search\n🤖 Information about our AI system\n📚 Platform features and navigation\n💰 Pricing and subscription details\n🎓 Skill assessments and learning paths\n\nCould you rephrase your question or choose one of these topics? You can also contact our human support team at support@learnsmartly.com for more complex inquiries.";
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentMessage = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    try {
      // Send message to OpenAI-powered chatbot API
      const response = await fetch('http://127.0.0.1:8000/api/recommendations/chatbot/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          message: currentMessage,
          history: messages.slice(-10).map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'assistant',
            content: msg.text
          }))
        }),
      });

      if (response.ok) {
        const data = await response.json();

        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: data.response,
          sender: 'bot',
          timestamp: new Date(),
        };

        setMessages(prev => [...prev, botResponse]);
      } else {
        throw new Error('Failed to get response');
      }
    } catch (error) {
      console.error('Chatbot error:', error);

      // Fallback to local response
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(currentMessage),
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickReply = (reply: string) => {
    setInputMessage(reply);
    setTimeout(() => handleSendMessage(), 100);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`w-96 shadow-2xl transition-all duration-300 ${isMinimized ? 'h-16' : 'h-[500px]'}`}>
        <CardHeader className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-white/20 p-1 rounded-full">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-sm">AI Learning Assistant</CardTitle>
                <p className="text-xs opacity-90">Online • Powered by AI</p>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-white hover:bg-white/20 p-1 h-auto"
              >
                {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 p-1 h-auto"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-[436px]">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`p-2 rounded-full ${message.sender === 'user' ? 'bg-blue-600' : 'bg-gray-200'}`}>
                      {message.sender === 'user' ? (
                        <User className="h-4 w-4 text-white" />
                      ) : (
                        <Bot className="h-4 w-4 text-gray-600" />
                      )}
                    </div>
                    <div
                      className={`p-3 rounded-lg ${
                        message.sender === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2">
                    <div className="p-2 rounded-full bg-gray-200">
                      <Bot className="h-4 w-4 text-gray-600" />
                    </div>
                    <div className="bg-gray-100 p-3 rounded-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length === 1 && (
              <div className="p-4 border-t bg-gray-50">
                <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickReplies.slice(0, 3).map((reply, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickReply(reply)}
                      className="text-xs"
                    >
                      {reply}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask me anything about learning..."
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};

export default Chatbot;