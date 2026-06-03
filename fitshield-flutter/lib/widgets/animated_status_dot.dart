import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

class AnimatedStatusDot extends StatefulWidget {
  const AnimatedStatusDot({super.key});

  @override
  State<AnimatedStatusDot> createState() => _AnimatedStatusDotState();
}

class _AnimatedStatusDotState extends State<AnimatedStatusDot> {
  bool _visible = true;

  @override
  void initState() {
    super.initState();
    _blink();
  }

  Future<void> _blink() async {
    while (mounted) {
      await Future<void>.delayed(const Duration(milliseconds: 600));
      if (!mounted) return;
      setState(() => _visible = !_visible);
    }
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedOpacity(
      duration: const Duration(milliseconds: 400),
      opacity: _visible ? 1 : 0.25,
      child: Container(
        width: 8,
        height: 8,
        decoration: const BoxDecoration(
          color: AppColors.accent,
          shape: BoxShape.circle,
        ),
      ),
    );
  }
}
