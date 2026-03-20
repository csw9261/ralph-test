from rest_framework.routers import DefaultRouter

from todos.views import TodoViewSet

router = DefaultRouter(trailing_slash=True)
router.register(r"todos", TodoViewSet, basename="todo")

urlpatterns = router.urls
