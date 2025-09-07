#!/usr/bin/env python
import os
import sys
import django

# Add the project directory to the Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Set up Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'course_project.settings')
django.setup()

from django.contrib.auth.models import User

def create_test_user():
    """Create a test user for the system"""
    
    # Check if user already exists
    if User.objects.filter(username='testuser').exists():
        print("Test user 'testuser' already exists!")
        user = User.objects.get(username='testuser')
        print(f"User ID: {user.id}")
        print(f"Username: {user.username}")
        print(f"Email: {user.email}")
        return user
    
    # Create new test user
    user = User.objects.create_user(
        username='testuser',
        email='test@learnsmartly.com',
        password='testpass123',
        first_name='Test',
        last_name='User'
    )
    
    print("✅ Test user created successfully!")
    print(f"Username: testuser")
    print(f"Password: testpass123")
    print(f"Email: test@learnsmartly.com")
    print(f"User ID: {user.id}")
    
    return user

if __name__ == '__main__':
    create_test_user()
