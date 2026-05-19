from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from accounts.views import AuthViewSet, UserViewSet
from restaurants.views import RestaurantViewSet
from orders.views import OrderViewSet
from delivery.views import DeliveryViewSet

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'restaurants', RestaurantViewSet)
router.register(r'orders', OrderViewSet, basename='order')
router.register(r'delivery', DeliveryViewSet, basename='delivery')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/register/', AuthViewSet.as_view({'post': 'register'}), name='register'),
    path('api/auth/login/', AuthViewSet.as_view({'post': 'login'}), name='login'),
    path('api/', include(router.urls)),
]
