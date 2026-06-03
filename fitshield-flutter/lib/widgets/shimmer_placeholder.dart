import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

/// Loading placeholder using [AnimatedContainer] — no shimmer package.
class ShimmerPlaceholder extends StatefulWidget {
  const ShimmerPlaceholder({
    super.key,
    required this.height,
    this.width,
    this.borderRadius = 8,
  });

  final double height;
  final double? width;
  final double borderRadius;

  @override
  State<ShimmerPlaceholder> createState() => _ShimmerPlaceholderState();
}

class _ShimmerPlaceholderState extends State<ShimmerPlaceholder> {
  bool _bright = false;

  @override
  void initState() {
    super.initState();
    _pulse();
  }

  Future<void> _pulse() async {
    while (mounted) {
      await Future<void>.delayed(const Duration(milliseconds: 700));
      if (!mounted) return;
      setState(() => _bright = !_bright);
    }
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedContainer(
      duration: const Duration(milliseconds: 700),
      curve: Curves.easeInOut,
      width: widget.width,
      height: widget.height,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(widget.borderRadius),
        color: _bright ? AppColors.border : const Color(0xFFF1F5F9),
      ),
    );
  }
}
