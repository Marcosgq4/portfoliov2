from django.urls import path
from . import views

urlpatterns = [
    path('info/', views.portfolio_info, name='portfolio_info'),
    path('projects/', views.projects, name='projects'),
]
