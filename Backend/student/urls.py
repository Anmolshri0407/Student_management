from django.urls import path
from . import views

urlpatterns = [
    path('/add',views.add),
    path('/show',views.show),
    path('/update/<int:id>',views.update),
    path('/remove/<int:id>',views.remove)
]
