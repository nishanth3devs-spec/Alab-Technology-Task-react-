import 'package:flutter/material.dart';
import '../models/profile_stat.dart';
import 'profile_card_components.dart';

/// A responsive, theme-aware Profile Card widget matching the reference design.
///
/// It displays an overlapping circular avatar, user name, handle, description bio,
/// custom brand social links, a 3-column stats row, and call-to-action buttons.
class ProfileCard extends StatelessWidget {
  final String name;
  final String handle;
  final String bio;
  final String avatarUrl;
  final List<ProfileStat> stats;
  final VoidCallback? onFollowPressed;
  final VoidCallback? onMessagePressed;

  const ProfileCard({
    super.key,
    required this.name,
    required this.handle,
    required this.bio,
    required this.avatarUrl,
    required this.stats,
    this.onFollowPressed,
    this.onMessagePressed,
  }) : assert(stats.length == 3, 'Exactly 3 stats must be provided.');

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;

    // Warning-free fallback surface color for image loaders and placeholders
    final fallbackSurface = theme.brightness == Brightness.light
        ? const Color(0xFFE5E5E5)
        : const Color(0xFF333333);

    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(
          maxWidth: 400, // Keeps card proportions clean on tablets (800dp)
        ),
        child: Container(
          margin: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: colorScheme.surface,
            borderRadius: BorderRadius.circular(32),
            boxShadow: [
              BoxShadow(
                // ignore: deprecated_member_use
                color: Colors.black.withOpacity(theme.brightness == Brightness.light ? 0.08 : 0.3),
                blurRadius: 24,
                offset: const Offset(0, 12),
              ),
            ],
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              // Header section (overlapping solid bg & circular avatar)
              ProfileHeader(
                avatarUrl: avatarUrl,
                headerColor: colorScheme.primary,
                avatarBorderColor: colorScheme.surface,
                fallbackSurfaceColor: fallbackSurface,
                iconColor: colorScheme.onSurfaceVariant,
              ),

              // Profile Content details
              Padding(
                padding: const EdgeInsets.fromLTRB(24, 16, 24, 32),
                child: Column(
                  children: [
                    // Profile Name
                    Text(
                      name,
                      style: theme.textTheme.headlineSmall?.copyWith(
                        fontWeight: FontWeight.bold,
                        color: colorScheme.onSurface,
                      ),
                      textAlign: TextAlign.center,
                    ),
                    const SizedBox(height: 6),

                    // Handle / Username
                    Text(
                      handle,
                      style: theme.textTheme.bodyMedium?.copyWith(
                        // ignore: deprecated_member_use
                        color: colorScheme.onSurfaceVariant.withOpacity(0.7),
                        fontWeight: FontWeight.w500,
                      ),
                      textAlign: TextAlign.center,
                    ),
                    const SizedBox(height: 12),

                    // Short Biography / Description
                    Text(
                      bio,
                      style: theme.textTheme.bodyMedium?.copyWith(
                        color: colorScheme.onSurfaceVariant,
                        height: 1.4,
                      ),
                      textAlign: TextAlign.center,
                    ),
                    const SizedBox(height: 24),

                    // Stats Row (Evenly spaced using Expanded inside component)
                    ProfileStatsRow(stats: stats),
                    const SizedBox(height: 24),

                    // Actions Row (Buttons)
                    ProfileActionsRow(
                      onFollowPressed: onFollowPressed,
                      onMessagePressed: onMessagePressed,
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
