/// Model representing a single profile stat (e.g., Posts, Followers, Following).
class ProfileStat {
  final String label;
  final String value;

  const ProfileStat({
    required this.label,
    required this.value,
  });
}
