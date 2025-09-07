from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, UserPreference

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ('username', 'email', 'first_name', 'last_name', 'is_staff', 'date_joined')
    list_filter = ('is_staff', 'is_superuser', 'is_active', 'date_joined')
    search_fields = ('username', 'first_name', 'last_name', 'email')
    ordering = ('username',)
    
    fieldsets = BaseUserAdmin.fieldsets + (
        ('Additional Info', {'fields': ('bio', 'date_of_birth', 'phone_number', 'profile_picture')}),
        ('Learning Profile', {'fields': ('current_skill_level', 'preferred_languages')}),
    )

@admin.register(UserPreference)
class UserPreferenceAdmin(admin.ModelAdmin):
    list_display = ('user', 'preferred_difficulty', 'learning_style', 'time_availability', 'budget_range')
    list_filter = ('preferred_difficulty', 'learning_style', 'time_availability', 'budget_range')
    search_fields = ('user__username', 'career_goals', 'interests')
    readonly_fields = ('created_at', 'updated_at')
