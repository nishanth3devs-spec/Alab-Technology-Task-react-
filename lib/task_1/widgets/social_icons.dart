import 'package:flutter/material.dart';

/// Helper widget to build individual social icon buttons with press feedback.
class SocialIconButton extends StatelessWidget {
  final Widget child;
  final VoidCallback? onPressed;

  const SocialIconButton({
    super.key,
    required this.child,
    this.onPressed,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onPressed,
      behavior: HitTestBehavior.opaque,
      child: Padding(
        padding: const EdgeInsets.all(4.0),
        child: child,
      ),
    );
  }
}

/// Custom painted widget for the X (formerly Twitter) logo.
class XIcon extends StatelessWidget {
  final Color color;
  final double size;

  const XIcon({
    super.key,
    required this.color,
    this.size = 20.0,
  });

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      size: Size(size, size),
      painter: _XLogoPainter(color),
    );
  }
}

/// Custom painted widget for the Instagram camera outline logo.
class InstagramIcon extends StatelessWidget {
  final Color color;
  final double size;

  const InstagramIcon({
    super.key,
    required this.color,
    this.size = 22.0,
  });

  @override
  Widget build(BuildContext context) {
    return CustomPaint(
      size: Size(size, size),
      painter: _InstagramPainter(color),
    );
  }
}

/// Custom painter for the mathematical outline/shape of the X logo.
class _XLogoPainter extends CustomPainter {
  final Color color;
  const _XLogoPainter(this.color);

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;

    final path = Path()
      ..moveTo(size.width * 0.05, 0)
      ..lineTo(size.width * 0.4, 0)
      ..lineTo(size.width * 0.62, size.height * 0.4)
      ..lineTo(size.width * 0.85, 0)
      ..lineTo(size.width * 0.95, 0)
      ..lineTo(size.width * 0.68, size.height * 0.5)
      ..lineTo(size.width * 0.95, size.height)
      ..lineTo(size.width * 0.6, size.height)
      ..lineTo(size.width * 0.38, size.height * 0.6)
      ..lineTo(size.width * 0.15, size.height)
      ..lineTo(size.width * 0.05, size.height)
      ..lineTo(size.width * 0.32, size.height * 0.5)
      ..close();

    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant _XLogoPainter oldDelegate) => oldDelegate.color != color;
}

/// Custom painter for the Instagram camera outline logo.
class _InstagramPainter extends CustomPainter {
  final Color color;
  const _InstagramPainter(this.color);

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2.0;

    // Outer rounded rect
    final outerRRect = RRect.fromRectAndRadius(
      Rect.fromLTWH(0, 0, size.width, size.height),
      Radius.circular(size.width * 0.28),
    );
    canvas.drawRRect(outerRRect, paint);

    // Center lens circle
    canvas.drawCircle(
      Offset(size.width / 2, size.height / 2),
      size.width * 0.24,
      paint,
    );

    // Top-right flash dot
    final dotPaint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;
    canvas.drawCircle(
      Offset(size.width * 0.74, size.height * 0.26),
      size.width * 0.065,
      dotPaint,
    );
  }

  @override
  bool shouldRepaint(covariant _InstagramPainter oldDelegate) => oldDelegate.color != color;
}
