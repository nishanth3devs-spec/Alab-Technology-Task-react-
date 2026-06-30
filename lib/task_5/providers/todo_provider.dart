import 'package:flutter/material.dart';
import '../models/todo_item.dart';
import '../repositories/todo_repository.dart';

class TodoProvider extends ChangeNotifier {
  final TodoRepository _repository;
  List<TodoItem> _todos = [];
  bool _isLoading = true;

  TodoProvider(this._repository) {
    _loadTodosFromRepository();
  }

  List<TodoItem> get todos => _todos;
  bool get isLoading => _isLoading;

  // Retrieve existing todos
  Future<void> _loadTodosFromRepository() async {
    _isLoading = true;
    notifyListeners();
    _todos = await _repository.loadTodos();
    _isLoading = false;
    notifyListeners();
  }

  // Create a new task
  Future<void> addTodo(String title) async {
    if (title.trim().isEmpty) return;
    
    final newTodo = TodoItem(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      title: title.trim(),
      createdAt: DateTime.now(),
    );
    
    // We update the local list and notify the UI immediately (Optimistic Update).
    // This makes the app feel incredibly snappy because the user doesn't have to wait 
    // for the disk write (shared_preferences) to finish.
    _todos.insert(0, newTodo); 
    notifyListeners();
    
    // Persist the changes asynchronously in the background.
    await _repository.saveTodos(_todos);
  }

  // Toggle completion status
  Future<void> toggleTodoComplete(String id) async {
    final index = _todos.indexWhere((todo) => todo.id == id);
    if (index != -1) {
      _todos[index] = _todos[index].copyWith(
        isCompleted: !_todos[index].isCompleted,
      );
      notifyListeners();
      await _repository.saveTodos(_todos);
    }
  }

  // Delete a task
  Future<void> deleteTodo(String id) async {
    _todos.removeWhere((todo) => todo.id == id);
    notifyListeners();
    await _repository.saveTodos(_todos);
  }

  // Undo delete by inserting it back at a specific index
  Future<void> undoDelete(TodoItem item, int index) async {
    // If the index is out of bounds (e.g. list shrunk), append it
    if (index < 0) {
      _todos.add(item);
    } else if (index >= _todos.length) {
      _todos.add(item);
    } else {
      _todos.insert(index, item);
    }
    notifyListeners();
    await _repository.saveTodos(_todos);
  }
}
