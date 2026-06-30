import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/todo_item.dart';
import '../providers/todo_provider.dart';
import 'animated_checkbox.dart';

class TodoItemTile extends StatelessWidget {
  final TodoItem todo;
  final List<TodoItem> allTodos;

  const TodoItemTile({
    super.key,
    required this.todo,
    required this.allTodos,
  });

  String _formatTime(DateTime dateTime) {
    final hour = dateTime.hour > 12 ? dateTime.hour - 12 : (dateTime.hour == 0 ? 12 : dateTime.hour);
    final minute = dateTime.minute.toString().padLeft(2, '0');
    final period = dateTime.hour >= 12 ? 'PM' : 'AM';
    return '$hour:$minute $period';
  }

  Widget _buildDismissBackground(BuildContext context, Alignment alignment) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 24),
      alignment: alignment,
      color: Colors.redAccent.shade400,
      child: const Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(Icons.delete_sweep, color: Colors.white, size: 24),
          SizedBox(width: 8),
          Text(
            'Delete',
            style: TextStyle(
              color: Colors.white,
              fontWeight: FontWeight.bold,
              fontSize: 14,
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final todoProvider = context.read<TodoProvider>();

    return Dismissible(
      key: Key(todo.id),
      direction: DismissDirection.horizontal,
      background: _buildDismissBackground(context, Alignment.centerLeft),
      secondaryBackground: _buildDismissBackground(context, Alignment.centerRight),
      onDismissed: (direction) async {
        final originalIndex = allTodos.indexOf(todo);
        final messenger = ScaffoldMessenger.of(context);
        await todoProvider.deleteTodo(todo.id);

        messenger.clearSnackBars();
        messenger.showSnackBar(
          SnackBar(
            content: Text('Task "${todo.title}" deleted'),
            action: SnackBarAction(
              label: 'Undo',
              textColor: Colors.amberAccent,
              onPressed: () {
                todoProvider.undoDelete(todo, originalIndex);
              },
            ),
            duration: const Duration(seconds: 4),
            behavior: SnackBarBehavior.floating,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
            ),
          ),
        );
      },
      child: Container(
        decoration: BoxDecoration(
          // ignore: deprecated_member_use
          color: theme.colorScheme.surface.withOpacity(0.3),
          border: Border(
            bottom: BorderSide(
              // ignore: deprecated_member_use
              color: theme.colorScheme.onSurface.withOpacity(0.05),
              width: 1,
            ),
          ),
        ),
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
        child: Row(
          children: [
            // Custom Animated Checkbox
            AnimatedCheckbox(
              isChecked: todo.isCompleted,
              onChanged: (_) => todoProvider.toggleTodoComplete(todo.id),
            ),
            const SizedBox(width: 16),

            // Title & Date Layout
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  AnimatedDefaultTextStyle(
                    duration: const Duration(milliseconds: 250),
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w400,
                      color: todo.isCompleted
                          // ignore: deprecated_member_use
                          ? theme.colorScheme.onSurfaceVariant.withOpacity(0.5)
                          : theme.colorScheme.onSurface,
                      decoration: todo.isCompleted
                          ? TextDecoration.lineThrough
                          : TextDecoration.none,
                    ),
                    child: Text(
                      todo.title,
                      maxLines: 3,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    _formatTime(todo.createdAt),
                    style: TextStyle(
                      fontSize: 11,
                      // ignore: deprecated_member_use
                      color: theme.colorScheme.onSurfaceVariant.withOpacity(0.4),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
