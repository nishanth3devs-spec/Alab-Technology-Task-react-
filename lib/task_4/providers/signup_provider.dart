import 'package:flutter/material.dart';

/// State management provider for the sign up form.
class SignUpProvider extends ChangeNotifier {
  String _registeredName = '';
  bool _obscurePassword = true;
  bool _obscureConfirmPassword = true;

  String get registeredName => _registeredName;
  bool get obscurePassword => _obscurePassword;
  bool get obscureConfirmPassword => _obscureConfirmPassword;

  /// Toggles visibility of the main password field.
  void togglePasswordVisibility() {
    _obscurePassword = !_obscurePassword;
    notifyListeners();
  }

  /// Toggles visibility of the confirm password field.
  void toggleConfirmPasswordVisibility() {
    _obscureConfirmPassword = !_obscureConfirmPassword;
    notifyListeners();
  }

  /// Saves the registered user name and notifies listeners.
  void registerUser(String name) {
    _registeredName = name;
    notifyListeners();
  }
}
