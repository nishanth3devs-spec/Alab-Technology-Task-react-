/// Model class representing a user fetched from the API.
///
/// It encapsulates data attributes and exposes a factory constructor [fromJson]
/// for safe type mapping, ensuring raw JSON maps do not leak to the UI.
class UserModel {
  final int id;
  final String name;
  final String username;
  final String email;
  final String phone;
  final String website;
  final String companyName;

  const UserModel({
    required this.id,
    required this.name,
    required this.username,
    required this.email,
    required this.phone,
    required this.website,
    required this.companyName,
  });

  /// Factory constructor to map the JSON schema from JSONPlaceholder to [UserModel].
  factory UserModel.fromJson(Map<String, dynamic> json) {
    // Nested company data extraction helper
    final company = json['company'] as Map<String, dynamic>?;
    final companyName = company?['name'] as String? ?? 'N/A';

    return UserModel(
      id: json['id'] as int? ?? 0,
      name: json['name'] as String? ?? 'Unknown',
      username: json['username'] as String? ?? 'N/A',
      email: json['email'] as String? ?? 'N/A',
      phone: json['phone'] as String? ?? 'N/A',
      website: json['website'] as String? ?? 'N/A',
      companyName: companyName,
    );
  }
}
