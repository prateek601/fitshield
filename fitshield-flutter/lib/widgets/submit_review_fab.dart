import 'package:flutter/material.dart';

import '../theme/app_theme.dart';

/// FAB with clear disabled vs enabled styling and a bounce when it unlocks.
class SubmitReviewFab extends StatefulWidget {
  const SubmitReviewFab({
    super.key,
    required this.enabled,
    required this.onSubmit,
  });

  final bool enabled;
  final VoidCallback onSubmit;

  @override
  State<SubmitReviewFab> createState() => _SubmitReviewFabState();
}

class _SubmitReviewFabState extends State<SubmitReviewFab>
    with SingleTickerProviderStateMixin {
  late final AnimationController _unlockController;
  late final Animation<double> _unlockScale;

  @override
  void initState() {
    super.initState();
    _unlockController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 520),
    );
    _unlockScale = TweenSequence<double>([
      TweenSequenceItem(tween: Tween(begin: 1.0, end: 1.12), weight: 40),
      TweenSequenceItem(tween: Tween(begin: 1.12, end: 1.0), weight: 60),
    ]).animate(
      CurvedAnimation(parent: _unlockController, curve: Curves.easeOut),
    );
    if (widget.enabled) {
      _unlockController.forward();
    }
  }

  @override
  void didUpdateWidget(covariant SubmitReviewFab oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (!oldWidget.enabled && widget.enabled) {
      _unlockController.forward(from: 0);
    }
  }

  @override
  void dispose() {
    _unlockController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final enabled = widget.enabled;

    return ScaleTransition(
      scale: enabled
          ? _unlockScale
          : const AlwaysStoppedAnimation<double>(0.94),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 280),
        curve: Curves.easeOut,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(16),
          boxShadow: enabled
              ? [
                  BoxShadow(
                    color: AppColors.accent.withValues(alpha: 0.5),
                    blurRadius: 20,
                    spreadRadius: 1,
                    offset: const Offset(0, 6),
                  ),
                ]
              : [],
        ),
        child: FloatingActionButton.extended(
          onPressed: enabled ? widget.onSubmit : null,
          elevation: enabled ? 8 : 0,
          disabledElevation: 0,
          backgroundColor:
              enabled ? AppColors.accent : const Color(0xFFE2E8F0),
          foregroundColor: enabled ? Colors.white : AppColors.muted,
          icon: Icon(
            Icons.send_rounded,
            color: enabled ? Colors.white : AppColors.muted,
          ),
          label: Text(
            enabled ? 'Submit for review' : 'Review all dishes first',
            style: TextStyle(
              fontWeight: enabled ? FontWeight.w700 : FontWeight.w500,
              color: enabled ? Colors.white : AppColors.muted,
            ),
          ),
        ),
      ),
    );
  }
}
