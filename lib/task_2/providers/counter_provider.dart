import 'package:flutter/foundation.dart';

/// State management provider for the undo/redo counter logic.
///
/// It encapsulates the current counter value, state history stacks (capped to 10),
/// and a recent action log, decoupling business logic from UI widgets.
class CounterProvider extends ChangeNotifier {
  int _counter = 0;
  final List<int> _undoStack = [];
  final List<int> _redoStack = [];
  final List<String> _actionLog = [];

  // Getters
  int get counter => _counter;
  bool get canUndo => _undoStack.isNotEmpty;
  bool get canRedo => _redoStack.isNotEmpty;
  
  /// Returns the last 3 action logs in reverse-chronological order (newest first).
  List<String> get recentLogs {
    if (_actionLog.isEmpty) return const [];
    return _actionLog.reversed.take(3).toList();
  }

  /// Increments the counter and saves state to the undo history.
  void increment() {
    _saveStateToUndo();
    _counter++;
    _redoStack.clear(); // A new action clears redo history
    _logAction('Incremented to $_counter');
    notifyListeners();
  }

  /// Decrements the counter and saves state to the undo history.
  void decrement() {
    _saveStateToUndo();
    _counter--;
    _redoStack.clear(); // A new action clears redo history
    _logAction('Decremented to $_counter');
    notifyListeners();
  }

  /// Reverts the counter to the previous state.
  void undo() {
    if (!canUndo) return;
    
    // Save current state to redo stack
    _redoStack.add(_counter);
    
    // Pop previous state and apply it
    _counter = _undoStack.removeLast();
    
    _logAction('Undid action (now $_counter)');
    notifyListeners();
  }

  /// Re-applies the last undone state change.
  void redo() {
    if (!canRedo) return;
    
    // Save current state to undo stack
    _undoStack.add(_counter);
    _capUndoStack();
    
    // Pop next state from redo stack and apply it
    _counter = _redoStack.removeLast();
    
    _logAction('Redid action (now $_counter)');
    notifyListeners();
  }

  /// Helper to record the current state to the undo stack.
  void _saveStateToUndo() {
    _undoStack.add(_counter);
    _capUndoStack();
  }

  /// Caps the undo stack to a maximum of 10 items.
  void _capUndoStack() {
    if (_undoStack.length > 10) {
      _undoStack.removeAt(0); // Discard the oldest state
    }
  }

  /// Appends a message to the activity log.
  void _logAction(String message) {
    _actionLog.add(message);
    // Keep logs list lean, we only need the recent ones
    if (_actionLog.length > 10) {
      _actionLog.removeAt(0);
    }
  }
}
