from django.core.management.base import BaseCommand
from courses.models import Category, Course
from recommendations.models import AssessmentQuestion, AssessmentOption
import random

class Command(BaseCommand):
    help = 'Create comprehensive sample data for the AI course selection system'

    def handle(self, *args, **options):
        self.stdout.write('Creating sample data...')
        
        # Create categories
        categories_data = [
            {'name': 'Programming', 'description': 'Programming and software development courses'},
            {'name': 'Data Science', 'description': 'Data science and analytics courses'},
            {'name': 'Web Development', 'description': 'Web development and design courses'},
            {'name': 'Mobile Development', 'description': 'Mobile app development courses'},
            {'name': 'AI/ML', 'description': 'Artificial Intelligence and Machine Learning courses'},
            {'name': 'Business', 'description': 'Business and entrepreneurship courses'},
            {'name': 'Design', 'description': 'Graphic design and UI/UX courses'},
            {'name': 'Marketing', 'description': 'Digital marketing and social media courses'},
            {'name': 'Project Management', 'description': 'Project management and leadership courses'},
            {'name': 'Cybersecurity', 'description': 'Information security and cybersecurity courses'},
        ]

        categories = {}
        for cat_data in categories_data:
            category, created = Category.objects.get_or_create(
                name=cat_data['name'],
                defaults={'description': cat_data['description']}
            )
            categories[cat_data['name']] = category
            if created:
                self.stdout.write(f'Created category: {category.name}')

        # Create comprehensive course data from all platforms
        courses_data = [
            # Coursera courses
            {
                'title': 'Python for Everybody Specialization',
                'description': 'Learn to Program and Analyze Data with Python. Develop programs to gather, clean, analyze, and visualize data.',
                'instructor': 'Charles Russell Severance',
                'platform': 'coursera',
                'external_url': 'https://www.coursera.org/specializations/python',
                'duration': 32,
                'difficulty_level': 'beginner',
                'learning_style': 'visual',
                'price': 49.00,
                'original_price': 79.00,
                'rating': 4.8,
                'review_count': 125000,
                'enrollment_count': 2500000,
                'skills_taught': 'Python, Data Analysis, Web Scraping, Databases',
                'categories': ['Programming', 'Data Science'],
            },
            {
                'title': 'Machine Learning Course',
                'description': 'A broad introduction to machine learning, datamining, and statistical pattern recognition.',
                'instructor': 'Andrew Ng',
                'platform': 'coursera',
                'external_url': 'https://www.coursera.org/learn/machine-learning',
                'duration': 60,
                'difficulty_level': 'intermediate',
                'learning_style': 'visual',
                'price': 79.00,
                'rating': 4.9,
                'review_count': 180000,
                'enrollment_count': 4200000,
                'skills_taught': 'Machine Learning, Neural Networks, Deep Learning',
                'categories': ['AI/ML', 'Data Science'],
            },
            {
                'title': 'Google Data Analytics Professional Certificate',
                'description': 'Prepare for a career in the high-growth field of data analytics, no experience or degree required.',
                'instructor': 'Google Career Certificates',
                'platform': 'coursera',
                'external_url': 'https://www.coursera.org/professional-certificates/google-data-analytics',
                'duration': 180,
                'difficulty_level': 'beginner',
                'learning_style': 'kinesthetic',
                'price': 49.00,
                'rating': 4.7,
                'review_count': 95000,
                'enrollment_count': 1800000,
                'skills_taught': 'Data Analysis, SQL, Tableau, R Programming',
                'categories': ['Data Science', 'Business'],
            },
            
            # Udemy courses
            {
                'title': 'The Complete JavaScript Course 2024',
                'description': 'The modern JavaScript course for everyone! Master JavaScript with projects, challenges and theory.',
                'instructor': 'Jonas Schmedtmann',
                'platform': 'udemy',
                'external_url': 'https://www.udemy.com/course/the-complete-javascript-course/',
                'duration': 69,
                'difficulty_level': 'beginner',
                'learning_style': 'kinesthetic',
                'price': 84.99,
                'original_price': 199.99,
                'rating': 4.7,
                'review_count': 165000,
                'enrollment_count': 750000,
                'skills_taught': 'JavaScript, ES6+, DOM Manipulation, Async Programming',
                'categories': ['Programming', 'Web Development'],
            },
            {
                'title': 'React - The Complete Guide',
                'description': 'Dive in and learn React.js from scratch! Learn Reactjs, Hooks, Redux, React Routing, Animations, Next.js and way more!',
                'instructor': 'Maximilian Schwarzmüller',
                'platform': 'udemy',
                'external_url': 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/',
                'duration': 48,
                'difficulty_level': 'intermediate',
                'learning_style': 'kinesthetic',
                'price': 89.99,
                'original_price': 199.99,
                'rating': 4.6,
                'review_count': 195000,
                'enrollment_count': 680000,
                'skills_taught': 'React, Redux, Next.js, JavaScript',
                'categories': ['Web Development', 'Programming'],
            },
            {
                'title': 'The Complete Digital Marketing Course',
                'description': '12 Courses in 1. Learn everything about Digital Marketing, Analytics, Facebook Ads, Google Ads, SEO, YouTube, Email & more!',
                'instructor': 'Rob Percival',
                'platform': 'udemy',
                'external_url': 'https://www.udemy.com/course/learn-digital-marketing-course/',
                'duration': 23,
                'difficulty_level': 'beginner',
                'learning_style': 'visual',
                'price': 74.99,
                'original_price': 199.99,
                'rating': 4.5,
                'review_count': 85000,
                'enrollment_count': 420000,
                'skills_taught': 'SEO, Google Ads, Facebook Marketing, Email Marketing',
                'categories': ['Marketing', 'Business'],
            },
            
            # edX courses
            {
                'title': 'Introduction to Computer Science and Programming Using Python',
                'description': 'An introduction to computer science as a tool to solve real-world analytical problems using Python 3.5.',
                'instructor': 'MIT',
                'platform': 'edx',
                'external_url': 'https://www.edx.org/course/introduction-to-computer-science-and-programming-7',
                'duration': 135,
                'difficulty_level': 'beginner',
                'learning_style': 'reading',
                'price': 0.00,
                'rating': 4.5,
                'review_count': 45000,
                'enrollment_count': 1200000,
                'skills_taught': 'Python, Computer Science, Problem Solving',
                'categories': ['Programming'],
            },
            {
                'title': 'CS50: Introduction to Computer Science',
                'description': 'An introduction to the intellectual enterprises of computer science and the art of programming.',
                'instructor': 'Harvard University',
                'platform': 'edx',
                'external_url': 'https://www.edx.org/course/introduction-computer-science-harvardx-cs50x',
                'duration': 120,
                'difficulty_level': 'beginner',
                'learning_style': 'visual',
                'price': 0.00,
                'rating': 4.8,
                'review_count': 75000,
                'enrollment_count': 3500000,
                'skills_taught': 'C, Python, SQL, JavaScript, CSS, HTML',
                'categories': ['Programming', 'Web Development'],
            },
            {
                'title': 'Artificial Intelligence',
                'description': 'Learn the fundamentals of Artificial Intelligence (AI), and apply them. Design intelligent agents to solve real-world problems.',
                'instructor': 'UC Berkeley',
                'platform': 'edx',
                'external_url': 'https://www.edx.org/course/artificial-intelligence-uc-berkeleyx-cs188-1x',
                'duration': 150,
                'difficulty_level': 'advanced',
                'learning_style': 'reading',
                'price': 99.00,
                'rating': 4.6,
                'review_count': 25000,
                'enrollment_count': 180000,
                'skills_taught': 'AI, Search Algorithms, Game Theory, Machine Learning',
                'categories': ['AI/ML'],
            },
            
            # Additional diverse courses
            {
                'title': 'iOS App Development with Swift',
                'description': 'Learn to build iOS apps using Swift and Xcode. Create your first iPhone app from scratch.',
                'instructor': 'Apple Developer Academy',
                'platform': 'udemy',
                'external_url': 'https://www.udemy.com/course/ios-13-app-development-bootcamp/',
                'duration': 55,
                'difficulty_level': 'intermediate',
                'learning_style': 'kinesthetic',
                'price': 94.99,
                'original_price': 199.99,
                'rating': 4.6,
                'review_count': 45000,
                'enrollment_count': 280000,
                'skills_taught': 'Swift, iOS Development, Xcode, UIKit',
                'categories': ['Mobile Development', 'Programming'],
            },
            {
                'title': 'Cybersecurity Fundamentals',
                'description': 'Learn the basics of cybersecurity, including network security, cryptography, and risk management.',
                'instructor': 'IBM',
                'platform': 'coursera',
                'external_url': 'https://www.coursera.org/learn/cybersecurity-basics',
                'duration': 40,
                'difficulty_level': 'beginner',
                'learning_style': 'visual',
                'price': 49.00,
                'rating': 4.4,
                'review_count': 15000,
                'enrollment_count': 95000,
                'skills_taught': 'Network Security, Cryptography, Risk Assessment',
                'categories': ['Cybersecurity'],
            },
            {
                'title': 'UX/UI Design Bootcamp',
                'description': 'Master user experience and user interface design. Learn design thinking, prototyping, and user research.',
                'instructor': 'Design Academy',
                'platform': 'udemy',
                'external_url': 'https://www.udemy.com/course/ux-web-design-master-course-strategy-design-development/',
                'duration': 42,
                'difficulty_level': 'beginner',
                'learning_style': 'visual',
                'price': 79.99,
                'original_price': 199.99,
                'rating': 4.5,
                'review_count': 32000,
                'enrollment_count': 185000,
                'skills_taught': 'UX Design, UI Design, Figma, User Research',
                'categories': ['Design', 'Web Development'],
            },
            {
                'title': 'Project Management Professional (PMP)',
                'description': 'Prepare for the PMP certification exam. Learn project management best practices and methodologies.',
                'instructor': 'PMI',
                'platform': 'coursera',
                'external_url': 'https://www.coursera.org/learn/project-management',
                'duration': 80,
                'difficulty_level': 'intermediate',
                'learning_style': 'reading',
                'price': 79.00,
                'rating': 4.7,
                'review_count': 28000,
                'enrollment_count': 150000,
                'skills_taught': 'Project Management, Agile, Scrum, Risk Management',
                'categories': ['Project Management', 'Business'],
            },
        ]

        # Create courses
        for course_data in courses_data:
            course_categories = course_data.pop('categories', [])
            course, created = Course.objects.get_or_create(
                title=course_data['title'],
                platform=course_data['platform'],
                defaults=course_data
            )
            
            if created:
                # Add categories
                for cat_name in course_categories:
                    if cat_name in categories:
                        course.categories.add(categories[cat_name])
                
                self.stdout.write(f'Created course: {course.title} ({course.platform})')

        # Create assessment questions
        questions_data = [
            {
                'question_text': 'What is your current programming experience level?',
                'question_type': 'multiple_choice',
                'order': 1,
                'options': [
                    {'option_text': 'No programming experience', 'value': 1},
                    {'option_text': 'Basic (can write simple scripts)', 'value': 2},
                    {'option_text': 'Intermediate (can build small applications)', 'value': 3},
                    {'option_text': 'Advanced (can architect complex systems)', 'value': 4},
                    {'option_text': 'Expert (industry professional)', 'value': 5},
                ]
            },
            {
                'question_text': 'How much time can you dedicate to learning per week?',
                'question_type': 'multiple_choice',
                'order': 2,
                'options': [
                    {'option_text': '1-5 hours', 'value': 1},
                    {'option_text': '6-10 hours', 'value': 2},
                    {'option_text': '11-20 hours', 'value': 3},
                    {'option_text': '20+ hours', 'value': 4},
                ]
            },
            {
                'question_text': 'What is your preferred learning style?',
                'question_type': 'multiple_choice',
                'order': 3,
                'options': [
                    {'option_text': 'Visual (videos, diagrams)', 'value': 1},
                    {'option_text': 'Hands-on (coding exercises)', 'value': 2},
                    {'option_text': 'Reading (documentation, books)', 'value': 3},
                    {'option_text': 'Audio (podcasts, lectures)', 'value': 4},
                ]
            },
            {
                'question_text': 'What is your primary learning goal?',
                'question_type': 'multiple_choice',
                'order': 4,
                'options': [
                    {'option_text': 'Career change', 'value': 1},
                    {'option_text': 'Skill upgrade for current job', 'value': 2},
                    {'option_text': 'Personal interest/hobby', 'value': 3},
                    {'option_text': 'Academic requirements', 'value': 4},
                    {'option_text': 'Start a business', 'value': 5},
                ]
            },
            {
                'question_text': 'Rate your interest in Data Science and Analytics (1-5)',
                'question_type': 'rating',
                'order': 5,
                'options': []
            },
            {
                'question_text': 'Rate your interest in Web Development (1-5)',
                'question_type': 'rating',
                'order': 6,
                'options': []
            },
            {
                'question_text': 'Rate your interest in Mobile App Development (1-5)',
                'question_type': 'rating',
                'order': 7,
                'options': []
            },
            {
                'question_text': 'Rate your interest in Artificial Intelligence/Machine Learning (1-5)',
                'question_type': 'rating',
                'order': 8,
                'options': []
            },
        ]

        for q_data in questions_data:
            options_data = q_data.pop('options', [])
            question, created = AssessmentQuestion.objects.get_or_create(
                question_text=q_data['question_text'],
                defaults=q_data
            )
            
            if created:
                # Create options for multiple choice questions
                for opt_data in options_data:
                    AssessmentOption.objects.create(
                        question=question,
                        **opt_data
                    )
                
                self.stdout.write(f'Created question: {question.question_text[:50]}...')

        self.stdout.write(self.style.SUCCESS('Successfully created comprehensive sample data'))
        self.stdout.write(f'Created {Course.objects.count()} courses across {Category.objects.count()} categories')
        self.stdout.write(f'Created {AssessmentQuestion.objects.count()} assessment questions')

