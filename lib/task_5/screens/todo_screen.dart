import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/todo_item.dart';
import '../providers/todo_provider.dart';
import '../widgets/filter_tab.dart';
import '../widgets/todo_input_panel.dart';
import '../widgets/todo_item_tile.dart';

class TodoScreen extends StatefulWidget {
  const TodoScreen({super.key});

  @override
  State<TodoScreen> createState() => _TodoScreenState();
}

enum TodoFilter { all, active, completed }

class _TodoScreenState extends State<TodoScreen> {
  TodoFilter _activeFilter = TodoFilter.all;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        // Filter Tabs at the top
        _buildFilterTabs(context),
        
        // Todo Checklist
        Expanded(
          // Wrapping the checklist in a Consumer ensures that task updates (adding/deleting/completing)
          // only rebuild this specific list subtree, leaving the rest of the screen (App Bar, 
          // filter tabs, and the bottom input panel) completely untouched.
          child: Consumer<TodoProvider>(
            builder: (context, todoProvider, child) {
              final allTodos = todoProvider.todos;

              final activeTodos = allTodos.where((todo) => !todo.isCompleted).toList();
              final completedTodos = allTodos.where((todo) => todo.isCompleted).toList();

              // Determine the list contents based on current filter selection
              List<TodoItem> displayedActive = [];
              List<TodoItem> displayedCompleted = [];
              bool showCompletedHeader = false;

              switch (_activeFilter) {
                case TodoFilter.all:
                  displayedActive = activeTodos;
                  displayedCompleted = completedTodos;
                  showCompletedHeader = completedTodos.isNotEmpty;
                  break;
                case TodoFilter.active:
                  displayedActive = activeTodos;
                  displayedCompleted = [];
                  showCompletedHeader = false;
                  break;
                case TodoFilter.completed:
                  displayedActive = [];
                  displayedCompleted = completedTodos;
                  showCompletedHeader = false;
                  break;
              }

              final int activeCount = displayedActive.length;
              final int completedCount = displayedCompleted.length;
              final int itemCount = activeCount + (showCompletedHeader ? 1 + completedCount : completedCount);

              if (todoProvider.isLoading) {
                return const Center(child: CircularProgressIndicator());
              }

              if (allTodos.isEmpty) {
                return _buildEmptyState(context, 'No tasks yet', 'Add a task below to get started');
              }

              if (itemCount == 0) {
                return _buildEmptyState(
                  context,
                  _activeFilter == TodoFilter.active 
                      ? 'No active tasks' 
                      : 'No completed tasks',
                  _activeFilter == TodoFilter.active 
                      ? 'All tasks are completed! 🎉' 
                      : 'Complete some tasks first!'
                );
              }

              return ListView.builder(
                padding: const EdgeInsets.only(top: 8, bottom: 8),
                itemCount: itemCount,
                itemBuilder: (context, index) {
                  if (index < activeCount) {
                    final todo = displayedActive[index];
                    return TodoItemTile(
                      key: ValueKey(todo.id),
                      todo: todo,
                      allTodos: allTodos,
                    );
                  } else if (showCompletedHeader && index == activeCount) {
                    return _buildCompletedHeader(context, completedTodos.length);
                  } else {
                    final completedIndex = index - activeCount - (showCompletedHeader ? 1 : 0);
                    final todo = displayedCompleted[completedIndex];
                    return TodoItemTile(
                      key: ValueKey(todo.id),
                      todo: todo,
                      allTodos: allTodos,
                    );
                  }
                },
              );
            },
          ),
        ),
        
        // Input panel at the bottom of the Column
        const TodoInputPanel(),
      ],
    );
  }

  Widget _buildFilterTabs(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.start,
        children: [
          FilterTab(
            label: 'All',
            isActive: _activeFilter == TodoFilter.all,
            onTap: () => setState(() => _activeFilter = TodoFilter.all),
          ),
          const SizedBox(width: 8),
          FilterTab(
            label: 'Active',
            isActive: _activeFilter == TodoFilter.active,
            onTap: () => setState(() => _activeFilter = TodoFilter.active),
          ),
          const SizedBox(width: 8),
          FilterTab(
            label: 'Completed',
            isActive: _activeFilter == TodoFilter.completed,
            onTap: () => setState(() => _activeFilter = TodoFilter.completed),
          ),
        ],
      ),
    );
  }

  Widget _buildEmptyState(BuildContext context, String title, String subtitle) {
    final theme = Theme.of(context);
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(32.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              Icons.check_circle_outline_outlined,
              size: 56,
              // ignore: deprecated_member_use
              color: theme.colorScheme.onSurfaceVariant.withOpacity(0.2),
            ),
            const SizedBox(height: 16),
            Text(
              title,
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.bold,
                // ignore: deprecated_member_use
                color: theme.colorScheme.onSurfaceVariant.withOpacity(0.6),
              ),
            ),
            const SizedBox(height: 6),
            Text(
              subtitle,
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 13,
                // ignore: deprecated_member_use
                color: theme.colorScheme.onSurfaceVariant.withOpacity(0.45),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildCompletedHeader(BuildContext context, int count) {
    final theme = Theme.of(context);
    return Padding(
      padding: const EdgeInsets.only(left: 20, right: 20, top: 24, bottom: 8),
      child: Row(
        children: [
          Text(
            'COMPLETED ($count)',
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.bold,
              // ignore: deprecated_member_use
              color: theme.colorScheme.onSurfaceVariant.withOpacity(0.45),
              letterSpacing: 1.2,
            ),
          ),
          const SizedBox(width: 8),
          Expanded(
            child: Divider(
              // ignore: deprecated_member_use
              color: theme.colorScheme.onSurfaceVariant.withOpacity(0.12),
              thickness: 1,
            ),
          ),
        ],
      ),
    );
  }
}
