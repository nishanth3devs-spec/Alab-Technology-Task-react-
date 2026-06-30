import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/todo_item.dart';

class TodoRepository {
  static const String _storageKey = 'todo_items_list';

  // Load items from local storage
  Future<List<TodoItem>> loadTodos() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final String? jsonString = prefs.getString(_storageKey);
      if (jsonString == null) {
        return [];
      }
      final List<dynamic> decodedList = jsonDecode(jsonString);
      return decodedList
          .map((item) => TodoItem.fromJson(item as Map<String, dynamic>))
          .toList();
    } catch (e) {
      debugPrint('Error loading todos from SharedPreferences: $e');
      return [];
    }
  }

  // Save items to local storage
  Future<bool> saveTodos(List<TodoItem> todos) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final String jsonString = jsonEncode(
        todos.map((todo) => todo.toJson()).toList(),
      );
      return await prefs.setString(_storageKey, jsonString);
    } catch (e) {
      debugPrint('Error saving todos to SharedPreferences: $e');
      return false;
    }
  }
}
