from django.urls import path, include
from .views import ContactListCreateView, ContactDetailView
from rest_framework.authtoken.views import obtain_auth_token

urlpatterns = [
    path('contacts/', ContactListCreateView.as_view(), name='contact-list-create'),
    path('contacts/<int:pk>/', ContactDetailView.as_view(), name='contact-detail'),
    path('token/', obtain_auth_token, name='obtain-token'),
]