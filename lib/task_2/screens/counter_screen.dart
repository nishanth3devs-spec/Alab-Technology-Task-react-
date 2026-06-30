// ignore_for_file: deprecated_member_use

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/counter_provider.dart';

/// The screen interface for Task 2, displaying counter controls and activity logs.
class CounterScreen extends StatelessWidget {
  const CounterScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<CounterProvider>();
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;

    return Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 380),
          child: Container(
            padding: const EdgeInsets.all(32.0),
            decoration: BoxDecoration(
              color: colorScheme.surface,
              borderRadius: BorderRadius.circular(28),
              border: Border.all(
                color: colorScheme.onSurface.withOpacity(0.08),
                width: 1,
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withOpacity(
                    theme.brightness == Brightness.light ? 0.04 : 0.2,
                  ),
                  blurRadius: 16,
                  offset: const Offset(0, 8),
                ),
              ],
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                // Minimal Header
                Text(
                  'COUNTER',
                  style: theme.textTheme.labelMedium?.copyWith(
                    letterSpacing: 1.5,
                    fontWeight: FontWeight.bold,
                    color: colorScheme.primary.withOpacity(0.8),
                  ),
                ),
                const SizedBox(height: 32),

                // Horizontal Controls Row: [-] Value [+]
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    _buildCircularButton(
                      icon: Icons.remove,
                      onPressed: provider.decrement,
                      colorScheme: colorScheme,
                    ),
                    const SizedBox(width: 24),
                    SizedBox(
                      width: 110,
                      child: Text(
                        '${provider.counter}',
                        style: theme.textTheme.displayLarge?.copyWith(
                          fontSize: 76,
                          fontWeight: FontWeight.w100, // Sleek thin weight
                          letterSpacing: -2,
                          color: colorScheme.onSurface,
                        ),
                        textAlign: TextAlign.center,
                      ),
                    ),
                    const SizedBox(width: 24),
                    _buildCircularButton(
                      icon: Icons.add,
                      onPressed: provider.increment,
                      colorScheme: colorScheme,
                    ),
                  ],
                ),
                const SizedBox(height: 24),

                // Clean Undo / Redo Row
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    _buildUndoRedoButton(
                      icon: Icons.undo,
                      label: 'Undo',
                      onPressed: provider.canUndo ? provider.undo : null,
                      colorScheme: colorScheme,
                    ),
                    const SizedBox(width: 16),
                    _buildUndoRedoButton(
                      icon: Icons.redo,
                      label: 'Redo',
                      onPressed: provider.canRedo ? provider.redo : null,
                      colorScheme: colorScheme,
                    ),
                  ],
                ),
                const SizedBox(height: 24),

                // Recent Activity Log Feed
                _buildLogsSection(context, provider),
              ],
            ),
          ),
        ),
      ),
    );
  }

  /// Helper to build outline circular buttons for increment / decrement
  Widget _buildCircularButton({
    required IconData icon,
    required VoidCallback? onPressed,
    required ColorScheme colorScheme,
  }) {
    final isEnabled = onPressed != null;
    return Container(
      width: 52,
      height: 52,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        border: Border.all(
          color: isEnabled
              ? colorScheme.primary
              : colorScheme.onSurface.withOpacity(0.12),
          width: 1.5,
        ),
        color: isEnabled
            ? colorScheme.primary.withOpacity(0.04)
            : Colors.transparent,
      ),
      child: IconButton(
        icon: Icon(icon, size: 20),
        color: isEnabled
            ? colorScheme.primary
            : colorScheme.onSurface.withOpacity(0.24),
        onPressed: onPressed,
      ),
    );
  }

  /// Helper to build Undo/Redo TextButtons
  Widget _buildUndoRedoButton({
    required IconData icon,
    required String label,
    required VoidCallback? onPressed,
    required ColorScheme colorScheme,
  }) {
    final isEnabled = onPressed != null;
    final color = isEnabled
        ? colorScheme.primary
        : colorScheme.onSurface.withOpacity(0.3);
    return TextButton.icon(
      onPressed: onPressed,
      icon: Icon(icon, size: 15, color: color),
      label: Text(
        label,
        style: TextStyle(
          color: color,
          fontWeight: FontWeight.w600,
          fontSize: 13,
        ),
      ),
      style: TextButton.styleFrom(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
        shape: const StadiumBorder(),
      ),
    );
  }

  Widget _buildLogsSection(BuildContext context, CounterProvider provider) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    final logs = provider.recentLogs;

    return SizedBox(
      height:
          145, // Fixed height prevents the card from shifting the counter when logs grow
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Divider(color: colorScheme.onSurface.withOpacity(0.08)),
          const SizedBox(height: 16),
          Text(
            'RECENT ACTIVITY',
            style: theme.textTheme.labelMedium?.copyWith(
              letterSpacing: 1.0,
              fontWeight: FontWeight.bold,
              color: colorScheme.onSurfaceVariant.withOpacity(0.6),
            ),
          ),
          const SizedBox(height: 12),
          if (logs.isEmpty)
            Text(
              'No actions recorded yet',
              style: theme.textTheme.bodyMedium?.copyWith(
                fontStyle: FontStyle.italic,
                color: colorScheme.onSurfaceVariant.withOpacity(0.4),
                fontSize: 13,
              ),
            )
          else
            ...logs.map((log) {
              final isReversion =
                  log.startsWith('Undid') || log.startsWith('Redid');
              return Padding(
                padding: const EdgeInsets.symmetric(vertical: 4.0),
                child: Row(
                  children: [
                    Container(
                      width: 6,
                      height: 6,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        color: isReversion
                            ? colorScheme.primary.withOpacity(0.6)
                            : colorScheme.onSurfaceVariant.withOpacity(0.3),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Text(
                        log,
                        style: theme.textTheme.bodyMedium?.copyWith(
                          color: colorScheme.onSurface.withOpacity(0.7),
                          fontSize: 13,
                        ),
                      ),
                    ),
                  ],
                ),
              );
            }),
        ],
      ),
    );
  }
}
