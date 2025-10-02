from django.shortcuts import render, HttpResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.conf import settings

# Create your views here.
@ensure_csrf_cookie
def index(request):
    return render(request, 'index.html', {
        'PUBLIC_API_TOKEN': getattr(settings, 'PUBLIC_API_TOKEN', ''),
    })