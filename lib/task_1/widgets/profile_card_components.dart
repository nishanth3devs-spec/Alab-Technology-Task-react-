import 'package:flutter/material.dart';
import '../models/profile_stat.dart';

/// The top header area containing the solid background and overlapping avatar.
class ProfileHeader extends StatelessWidget {
  final String avatarUrl;
  final Color headerColor;
  final Color avatarBorderColor;
  final Color fallbackSurfaceColor;
  final Color iconColor;

  const ProfileHeader({
    super.key,
    required this.avatarUrl,
    required this.headerColor,
    required this.avatarBorderColor,
    required this.fallbackSurfaceColor,
    required this.iconColor,
  });

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 185, // 130 (header height) + 55 (avatar radius)
      child: Stack(
        children: [
          // Solid Header Background
          Container(
            height: 130,
            decoration: BoxDecoration(
              color: headerColor,
              borderRadius: const BorderRadius.vertical(
                top: Radius.circular(32),
              ),
            ),
          ),
          // Centered Circular Avatar
          Positioned(
            bottom: 0,
            left: 0,
            right: 0,
            child: Center(
              child: Container(
                width: 110,
                height: 110,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  border: Border.all(
                    color: avatarBorderColor,
                    width: 4,
                  ),
                  boxShadow: [
                    BoxShadow(
                      // ignore: deprecated_member_use
                      color: Colors.black.withOpacity(0.15),
                      blurRadius: 10,
                      offset: const Offset(0, 4),
                    ),
                  ],
                ),
                child: ClipOval(
                  child: Image.network(
                    avatarUrl,
                    cacheWidth: 220,
                    fit: BoxFit.cover,
                    loadingBuilder: (context, child, loadingProgress) {
                      if (loadingProgress == null) return child;
                      return Container(
                        color: fallbackSurfaceColor,
                        child: Center(
                          child: SizedBox(
                            width: 24,
                            height: 24,
                            child: CircularProgressIndicator(
                              value: loadingProgress.expectedTotalBytes != null
                                  ? loadingProgress.cumulativeBytesLoaded /
                                      loadingProgress.expectedTotalBytes!
                                  : null,
                              strokeWidth: 2,
                            ),
                          ),
                        ),
                      );
                    },
                    errorBuilder: (context, error, stackTrace) {
                      return Container(
                        color: fallbackSurfaceColor,
                        child: Icon(
                          Icons.person,
                          size: 48,
                          color: iconColor,
                        ),
                      );
                    },
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// Stat representation row displaying 3 counts in columns.
class ProfileStatsRow extends StatelessWidget {
  final List<ProfileStat> stats;

  const ProfileStatsRow({
    super.key,
    required this.stats,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;

    return Row(
      children: stats.map((stat) {
        return Expanded(
          child: Column(
            children: [
              Text(
                stat.value,
                style: theme.textTheme.titleMedium?.copyWith(
                  fontWeight: FontWeight.bold,
                  color: colorScheme.onSurface,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                stat.label,
                style: theme.textTheme.bodySmall?.copyWith(
                  color: colorScheme.onSurfaceVariant,
                  fontWeight: FontWeight.w500,
                ),
              ),
            ],
          ),
        );
      }).toList(),
    );
  }
}

/// The Call-To-Action buttons row (Follow / Message).
class ProfileActionsRow extends StatelessWidget {
  final VoidCallback? onFollowPressed;
  final VoidCallback? onMessagePressed;

  const ProfileActionsRow({
    super.key,
    this.onFollowPressed,
    this.onMessagePressed,
  });

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;

    return Row(
      children: [
        // Follow Button
        Expanded(
          child: ElevatedButton(
            onPressed: onFollowPressed,
            style: ElevatedButton.styleFrom(
              backgroundColor: colorScheme.primary,
              foregroundColor: colorScheme.onPrimary,
              elevation: 0,
              minimumSize: const Size(0, 48),
              shape: const StadiumBorder(),
            ),
            child: const Text(
              'Follow',
              style: TextStyle(
                fontWeight: FontWeight.bold,
                fontSize: 16,
              ),
            ),
          ),
        ),
        const SizedBox(width: 16),
        // Message Button
        Expanded(
          child: OutlinedButton(
            onPressed: onMessagePressed,
            style: OutlinedButton.styleFrom(
              foregroundColor: colorScheme.primary,
              side: BorderSide(color: colorScheme.primary, width: 2),
              minimumSize: const Size(0, 48),
              shape: const StadiumBorder(),
            ),
            child: const Text(
              'Message',
              style: TextStyle(
                fontWeight: FontWeight.bold,
                fontSize: 16,
              ),
            ),
          ),
        ),
      ],
    );
  }
}
