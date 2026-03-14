from django.urls import path
import app.views as views

urlpatterns = [
    path("number/", views.GenerateNumberView.as_view(), name = "number"),
    path("games/", views.GamesView.as_view(), name = "games"),
    path("games/top/", views.TopView.as_view(), name = "top"),
path("news/", views.NewsView.as_view(), name = "news"),
    path("reviews/", views.ReviewsView.as_view(), name = "reviews"),
    path("", views.IndexView.as_view(), name = "index"),

    
]
