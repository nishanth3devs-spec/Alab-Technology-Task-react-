import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:google_nav_bar/google_nav_bar.dart';
import 'task_1/screens/profile_card_demo.dart';
import 'task_2/providers/counter_provider.dart';
import 'task_2/screens/counter_screen.dart';
import 'task_3/screens/user_list_screen.dart';
import 'task_4/screens/signup_form_screen.dart';
import 'task_4/providers/signup_provider.dart';
import 'task_5/screens/todo_screen.dart';
import 'task_5/providers/todo_provider.dart';
import 'task_5/repositories/todo_repository.dart';

void main() {
  runApp(const MultiTaskApp());
}

class MultiTaskApp extends StatefulWidget {
  const MultiTaskApp({super.key});

  @override
  State<MultiTaskApp> createState() => _MultiTaskAppState();
}

class _MultiTaskAppState extends State<MultiTaskApp> {
  ThemeMode _themeMode = ThemeMode.dark;

  void _toggleTheme() {
    setState(() {
      _themeMode = _themeMode == ThemeMode.dark
          ? ThemeMode.light
          : ThemeMode.dark;
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Coding Task Repository',
      debugShowCheckedModeBanner: false,
      themeMode: _themeMode,
      // Common Light Theme matching the requirements
      theme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.light,
        scaffoldBackgroundColor: const Color(
          0xFFF7F4E9,
        ), // Light cream background
        colorScheme: const ColorScheme.light(
          primary: Color(0xFF982055), // Maroon plum brand color
          onPrimary: Colors.white,
          surface: Colors.white,
          onSurface: Color(0xFF1E1E1E),
          onSurfaceVariant: Color(0xFF5A5A5A),
        ),
      ),
      // Common Dark Theme
      darkTheme: ThemeData(
        useMaterial3: true,
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF121212),
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFFC74980),
          onPrimary: Colors.black,
          surface: Color(0xFF1E1E1E),
          onSurface: Color(0xFFECECEC),
          onSurfaceVariant: Color(0xFFA0A0A0),
        ),
      ),
      home: DashboardShell(
        onToggleTheme: _toggleTheme,
        isDarkMode: _themeMode == ThemeMode.dark,
      ),
    );
  }
}

class DashboardShell extends StatefulWidget {
  final VoidCallback onToggleTheme;
  final bool isDarkMode;

  const DashboardShell({
    super.key,
    required this.onToggleTheme,
    required this.isDarkMode,
  });

  @override
  State<DashboardShell> createState() => _DashboardShellState();
}

class _DashboardShellState extends State<DashboardShell> {
  int _currentTaskIndex = 0;

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;

    // Instantiating providers inline for specific tasks means they are created on-demand.
    // When the user switches tabs, the inactive screens and their providers get cleaned up,
    // which keeps the app memory footprint super lightweight.
    final List<Widget> taskScreens = [
      const ProfileCardDemoScreen(),
      ChangeNotifierProvider(
        create: (context) => CounterProvider(),
        child: const CounterScreen(),
      ),
      const UserListScreen(),
      ChangeNotifierProvider(
        create: (context) => SignUpProvider(),
        child: const SignUpFormScreen(),
      ),
      ChangeNotifierProvider(
        create: (context) => TodoProvider(TodoRepository()),
        child: const TodoScreen(),
      ),
    ];

    final List<String> taskTitles = [
      'Task 1: Profile Card',
      'Task 2: Counter Screen',
      'Task 3: User List',
      'Task 4: Sign-up Form',
      'Task 5: To-Do List',
    ];

    // Using a single root Scaffold here to host the screens prevents nested Scaffold issues.
    // This allows keyboard resize events (resizeToAvoidBottomInset) to propagate naturally,
    // so input fields automatically lift up without getting blocked by the soft keyboard.
    return Scaffold(
      appBar: AppBar(
        title: Text(
          taskTitles[_currentTaskIndex],
          style: const TextStyle(fontWeight: FontWeight.bold),
        ),
        actions: [
          IconButton(
            icon: Icon(widget.isDarkMode ? Icons.light_mode : Icons.dark_mode),
            onPressed: widget.onToggleTheme,
            tooltip: 'Toggle Theme',
          ),
        ],
      ),
      body: SafeArea(child: taskScreens[_currentTaskIndex]),
      bottomNavigationBar: Container(
        decoration: BoxDecoration(
          color: colorScheme.surface,
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.04),
              blurRadius: 10,
              offset: const Offset(0, -4),
            ),
          ],
        ),
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 12),
            child: GNav(
              gap: 8,
              activeColor: colorScheme.primary,
              iconSize: 22,
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              duration: const Duration(milliseconds: 350),
              tabBackgroundColor: colorScheme.primary.withOpacity(0.08),
              color: colorScheme.onSurfaceVariant.withOpacity(0.7),
              selectedIndex: _currentTaskIndex,
              onTabChange: (index) {
                setState(() {
                  _currentTaskIndex = index;
                });
              },
              tabs: const [
                GButton(icon: Icons.badge_outlined, text: 'Profile'),
                GButton(
                  icon: Icons.add_circle_outline_rounded,
                  text: 'Counter',
                ),
                GButton(icon: Icons.group_outlined, text: 'Users'),
                GButton(icon: Icons.app_registration_outlined, text: 'Sign up'),
                GButton(icon: Icons.playlist_add_check_outlined, text: 'To-Do'),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
