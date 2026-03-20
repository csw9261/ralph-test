import pytest
from rest_framework.test import APIClient

from todos.models import Todo


@pytest.fixture
def client():
    return APIClient()


@pytest.fixture
def sample_todo(db):
    return Todo.objects.create(title="Test Todo")


# --- 모델 테스트 ---

@pytest.mark.django_db
def test_todo_default_completed_is_false():
    todo = Todo.objects.create(title="My Todo")
    assert todo.completed is False


@pytest.mark.django_db
def test_todo_has_created_at():
    todo = Todo.objects.create(title="My Todo")
    assert todo.created_at is not None


@pytest.mark.django_db
def test_todo_str():
    todo = Todo.objects.create(title="My Todo")
    assert str(todo) == "My Todo"


# --- GET /todos ---

@pytest.mark.django_db
def test_list_todos_empty(client):
    response = client.get("/todos/")
    assert response.status_code == 200
    assert response.json() == []


@pytest.mark.django_db
def test_list_todos_returns_all(client, sample_todo):
    response = client.get("/todos/")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["title"] == "Test Todo"
    assert data[0]["completed"] is False


# --- POST /todos ---

@pytest.mark.django_db
def test_create_todo(client):
    response = client.post("/todos/", {"title": "New Todo"}, format="json")
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "New Todo"
    assert data["completed"] is False
    assert "id" in data
    assert "created_at" in data


@pytest.mark.django_db
def test_create_todo_missing_title(client):
    response = client.post("/todos/", {}, format="json")
    assert response.status_code == 400


@pytest.mark.django_db
def test_create_todo_empty_title(client):
    response = client.post("/todos/", {"title": ""}, format="json")
    assert response.status_code == 400


# --- GET /todos/:id ---

@pytest.mark.django_db
def test_get_todo(client, sample_todo):
    response = client.get(f"/todos/{sample_todo.id}/")
    assert response.status_code == 200
    assert response.json()["title"] == "Test Todo"


@pytest.mark.django_db
def test_get_todo_not_found(client):
    response = client.get("/todos/9999/")
    assert response.status_code == 404


# --- PUT /todos/:id ---

@pytest.mark.django_db
def test_update_todo(client, sample_todo):
    response = client.put(
        f"/todos/{sample_todo.id}/",
        {"title": "Updated", "completed": True},
        format="json",
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Updated"
    assert data["completed"] is True


@pytest.mark.django_db
def test_update_todo_not_found(client):
    response = client.put("/todos/9999/", {"title": "X"}, format="json")
    assert response.status_code == 404


@pytest.mark.django_db
def test_partial_update_todo(client, sample_todo):
    response = client.patch(
        f"/todos/{sample_todo.id}/",
        {"completed": True},
        format="json",
    )
    assert response.status_code == 200
    assert response.json()["completed"] is True


# --- DELETE /todos/:id ---

@pytest.mark.django_db
def test_delete_todo(client, sample_todo):
    response = client.delete(f"/todos/{sample_todo.id}/")
    assert response.status_code == 204
    assert not Todo.objects.filter(id=sample_todo.id).exists()


@pytest.mark.django_db
def test_delete_todo_not_found(client):
    response = client.delete("/todos/9999/")
    assert response.status_code == 404
