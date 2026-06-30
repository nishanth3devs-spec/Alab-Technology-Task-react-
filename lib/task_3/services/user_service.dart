import 'package:dio/dio.dart';
import '../models/user_model.dart';

/// Networking service managing API requests to JSONPlaceholder using Dio.
class UserService {
  // Configuring Dio with timeout options. This prevents the request from hanging indefinitely 
  // if the network is sluggish, allowing the UI to react quickly with a timeout warning.
  final Dio _dio = Dio(
    BaseOptions(
      connectTimeout: const Duration(seconds: 10),
      receiveTimeout: const Duration(seconds: 10),
    ),
  );

  static const String _endpoint = 'https://jsonplaceholder.typicode.com/users';

  /// Fetches the user list from JSONPlaceholder.
  ///
  /// Throws an [Exception] with user-friendly error messages based on Dio exceptions.
  Future<List<UserModel>> fetchUsers() async {
    try {
      final response = await _dio.get<List<dynamic>>(_endpoint);

      if (response.statusCode == 200 && response.data != null) {
        // Dio automatically decodes JSON response strings into native lists/maps, 
        // saving us from calling jsonDecode() manually.
        return response.data!
            .map(
              (dynamic item) =>
                  UserModel.fromJson(item as Map<String, dynamic>),
            )
            .toList();
      } else {
        throw Exception(
          'Server responded with status code: ${response.statusCode}',
        );
      }
    } on DioException catch (e) {
      // By catching DioException and mapping specific error types, we can translate complex 
      // network exception codes into clean, actionable text for the UI to display directly.
      String errorMessage = 'Failed to load users';
      switch (e.type) {
        case DioExceptionType.connectionTimeout:
        case DioExceptionType.sendTimeout:
        case DioExceptionType.receiveTimeout:
          errorMessage = 'Connection timed out. Please try again.';
          break;
        case DioExceptionType.badResponse:
          errorMessage = 'Server error (${e.response?.statusCode ?? "Unknown"}).';
          break;
        case DioExceptionType.cancel:
          errorMessage = 'Request was cancelled.';
          break;
        case DioExceptionType.connectionError:
          errorMessage = 'No internet connection detected.';
          break;
        default:
          errorMessage = 'Network error: ${e.message ?? "Unknown"}';
          break;
      }
      throw Exception(errorMessage);
    } catch (e) {
      throw Exception('An unexpected error occurred: $e');
    }
  }
}
