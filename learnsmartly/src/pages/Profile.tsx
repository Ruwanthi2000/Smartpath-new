import React, { useState } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useSession } from '@/hooks/useAuth';
import { 
  User, 
  Mail, 
  Calendar, 
  MapPin, 
  Briefcase, 
  GraduationCap,
  Settings,
  Award,
  BookOpen,
  Clock,
  Target,
  Edit,
  Save,
  X
} from 'lucide-react';

const Profile = () => {
  const { user } = useSession();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: user?.first_name || 'Ruwanthi',
    lastName: user?.last_name || 'Wathsala',
    email: user?.email || 'wathsala@gmail.com',
    bio: 'Passionate learner focused on web development and data science.',
    location: 'Kurunegala, Sri Lanka',
    occupation: 'Software Developer',
    company: 'NewTech',
    linkedIn: 'linkedin.com/in/wathsala',
    github: 'github.com/wathsala'
  });

  const skills = [
    { name: 'JavaScript', level: 85 },
    { name: 'Python', level: 78 },
    { name: 'React', level: 82 },
    { name: 'Data Analysis', level: 65 },
    { name: 'Machine Learning', level: 45 },
    { name: 'Node.js', level: 70 }
  ];

  const achievements = [
    { title: 'First Course Completed', date: '2025-01-15', icon: <BookOpen className="h-5 w-5" /> },
    { title: 'JavaScript Expert', date: '2025-02-20', icon: <Award className="h-5 w-5" /> },
    { title: '100 Hours Learned', date: '2025-03-10', icon: <Clock className="h-5 w-5" /> },
    { title: 'Assessment Master', date: '2025-05-25', icon: <Target className="h-5 w-5" /> }
  ];

  const learningStats = {
    coursesCompleted: 12,
    coursesInProgress: 3,
    totalHours: 156,
    certificates: 5,
    currentStreak: 7
  };

  const handleSave = () => {
    // Save profile data
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset changes
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow py-8 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Your Profile</h1>
            <p className="text-gray-600">Manage your learning profile and track your progress</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Profile Info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Basic Info Card */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <User className="h-5 w-5 mr-2" />
                      Profile Information
                    </CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditing(!isEditing)}
                    >
                      {isEditing ? <X className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Profile Picture */}
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                      {profileData.firstName[0]}{profileData.lastName[0]}
                    </div>
                    {isEditing && (
                      <Button variant="outline" size="sm">Change Photo</Button>
                    )}
                  </div>

                  {/* Editable Fields */}
                  <div className="space-y-3">
                    <div>
                      <Label>First Name</Label>
                      {isEditing ? (
                        <Input
                          value={profileData.firstName}
                          onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                        />
                      ) : (
                        <p className="text-sm text-gray-600">{profileData.firstName}</p>
                      )}
                    </div>

                    <div>
                      <Label>Last Name</Label>
                      {isEditing ? (
                        <Input
                          value={profileData.lastName}
                          onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                        />
                      ) : (
                        <p className="text-sm text-gray-600">{profileData.lastName}</p>
                      )}
                    </div>

                    <div>
                      <Label>Email</Label>
                      <p className="text-sm text-gray-600 flex items-center">
                        <Mail className="h-4 w-4 mr-2" />
                        {profileData.email}
                      </p>
                    </div>

                    <div>
                      <Label>Bio</Label>
                      {isEditing ? (
                        <textarea
                          className="w-full p-2 border rounded-md"
                          rows={3}
                          value={profileData.bio}
                          onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                        />
                      ) : (
                        <p className="text-sm text-gray-600">{profileData.bio}</p>
                      )}
                    </div>

                    <div>
                      <Label>Location</Label>
                      {isEditing ? (
                        <Input
                          value={profileData.location}
                          onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                        />
                      ) : (
                        <p className="text-sm text-gray-600 flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          {profileData.location}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label>Occupation</Label>
                      {isEditing ? (
                        <Input
                          value={profileData.occupation}
                          onChange={(e) => setProfileData({...profileData, occupation: e.target.value})}
                        />
                      ) : (
                        <p className="text-sm text-gray-600 flex items-center">
                          <Briefcase className="h-4 w-4 mr-2" />
                          {profileData.occupation}
                        </p>
                      )}
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex gap-2 pt-4">
                      <Button onClick={handleSave} className="flex-1">
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button variant="outline" onClick={handleCancel}>
                        Cancel
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Learning Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <GraduationCap className="h-5 w-5 mr-2" />
                    Learning Statistics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-blue-600">{learningStats.coursesCompleted}</p>
                      <p className="text-xs text-gray-600">Completed</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-600">{learningStats.coursesInProgress}</p>
                      <p className="text-xs text-gray-600">In Progress</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-purple-600">{learningStats.totalHours}</p>
                      <p className="text-xs text-gray-600">Hours</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-orange-600">{learningStats.certificates}</p>
                      <p className="text-xs text-gray-600">Certificates</p>
                    </div>
                  </div>
                  <div className="text-center pt-4 border-t">
                    <p className="text-lg font-semibold">{learningStats.currentStreak} Day Streak! 🔥</p>
                    <p className="text-sm text-gray-600">Keep it up!</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Skills & Achievements */}
            <div className="lg:col-span-2 space-y-6">
              {/* Skills */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Skills & Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {skills.map((skill, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-sm text-gray-600">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} />
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    Retake Skill Assessment
                  </Button>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                        <div className="bg-yellow-100 p-2 rounded-full mr-3">
                          {achievement.icon}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{achievement.title}</p>
                          <p className="text-xs text-gray-600">{achievement.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Account Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    Account Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Email Notifications</p>
                      <p className="text-sm text-gray-600">Receive course updates and recommendations</p>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Privacy Settings</p>
                      <p className="text-sm text-gray-600">Control who can see your profile</p>
                    </div>
                    <Button variant="outline" size="sm">Manage</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Data Export</p>
                      <p className="text-sm text-gray-600">Download your learning data</p>
                    </div>
                    <Button variant="outline" size="sm">Export</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
