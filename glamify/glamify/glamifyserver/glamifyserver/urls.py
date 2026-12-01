"""
URL configuration for glamifyserver project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from api import views

urlpatterns = [
    # Authentication
    path("login/", views.login, name="login"),
    path("register/", views.register, name="register"),

    # Contact APIs
    path("contacts/", views.get_contacts, name="get_contacts"),
    path("contacts/create/", views.create_contact, name="create_contact"),
    path("contacts/<int:pk>/", views.get_contact, name="get_contact"),
    path("contacts/<int:pk>/update/", views.update_contact, name="update_contact"),
    path("contacts/<int:pk>/delete/", views.delete_contact, name="delete_contact"),

    # Blog APIs
    path("blogs/", views.get_blogs, name="get_blogs"),
    path("blogs/create/", views.create_blog, name="create_blog"),
    path("blogs/<int:pk>/", views.get_blog, name="get_blog"),
    path("blogs/<int:pk>/update/", views.update_blog, name="update_blog"),
    path("blogs/<int:pk>/delete/", views.delete_blog, name="delete_blog"),
    
    # Services APIs
    path("services/", views.get_services, name="get_services"),
    path("services/create/", views.create_service, name="create_service"),
    path("services/<int:pk>/", views.get_service, name="get_service"),
    path("services/<int:pk>/update/", views.update_service, name="update_service"),
    path("services/<int:pk>/delete/", views.delete_service, name="delete_service"),
    
    path("bookings/", views.get_bookings, name="get_bookings"),
    path("bookings/create/", views.create_booking, name="create_booking"),
    path("bookings/<int:pk>/", views.get_booking, name="get_booking"),
    path("bookings/<int:pk>/update/", views.update_booking, name="update_booking"),
    path("bookings/<int:pk>/delete/", views.delete_booking, name="delete_booking"),

    # Django Admin
    path("admin/", admin.site.urls),
]
