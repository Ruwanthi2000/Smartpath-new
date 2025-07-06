from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, UserPreference

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    model = User

    # base fieldsets copy list 
    fieldsets = list(BaseUserAdmin.fieldsets)
    # 'bio' field 
    fieldsets.append(
        ('Additional Info', {
            'fields': ('bio',)
        })
    )
    # list to tuple add
    fieldsets = tuple(fieldsets)

    # add_fieldsets 
    add_fieldsets = list(BaseUserAdmin.add_fieldsets)
    add_fieldsets.append(
        ('Additional Info', {
            'fields': ('bio',)
        })
    )
    add_fieldsets = tuple(add_fieldsets)

@admin.register(UserPreference)
class UserPreferenceAdmin(admin.ModelAdmin):
    list_display = ('user', 'learning_style', 'time_availability', 'difficulty_preference')
    list_filter = ('learning_style', 'time_availability', 'difficulty_preference')
    search_fields = ('user__username',)
