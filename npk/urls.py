from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import RedirectView
from django.views.static import serve

urlpatterns = [
    # Root URL - redirect to home page
    path('', RedirectView.as_view(url='/static/index.html', permanent=False)),
    
    # The Admin Panel
    path('admin/', admin.site.urls),

    # The Main API (Frontend talks here)
    path('api/v1/', include('api.urls')),

    # USSD Handler (Telecom talks here)
    path('ussd/', include('ussd.urls')),
]

# Serve static files in development
if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATICFILES_DIRS[0])
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)