import 'package:flutter/material.dart';
import '../widgets/profile_card.dart';
import '../models/profile_stat.dart';

/// A simple demo page that displays the ProfileCard centered in the viewport.
class ProfileCardDemoScreen extends StatelessWidget {
  const ProfileCardDemoScreen({super.key});

  // Sample data matching the reference image
  final String _profileName = 'Test user';
  final String _profileHandle = '@Test-user001';
  final String _profileBio = 'I am a flutter developer';

  // Valid avatar URL
  final String _avatarUrl =
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

  final List<ProfileStat> _sampleStats = const [
    ProfileStat(label: 'Posts', value: '142'),
    ProfileStat(label: 'Followers', value: '2k'),
    ProfileStat(label: 'Following', value: '32'),
  ];

  @override
  Widget build(BuildContext context) {
    return Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(vertical: 24),
        child: ProfileCard(
          name: _profileName,
          handle: _profileHandle,
          bio: _profileBio,
          avatarUrl: _avatarUrl,
          stats: _sampleStats,
          onFollowPressed: () {},
          onMessagePressed: () {},
        ),
      ),
    );
  }
}
