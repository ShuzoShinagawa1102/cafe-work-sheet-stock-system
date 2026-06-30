from django.urls import path

from . import views

urlpatterns = [
    path("stores/", views.store_list, name="store-list"),
    path("stores/search/", views.store_search, name="store-search"),
    path("stores/<int:store_id>/", views.store_detail, name="store-detail"),
    path("passes/current/", views.current_pass, name="current-pass"),
]
