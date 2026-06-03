import 'dart:async';

import 'package:flutter/material.dart';
import '../navigation/fade_scale_route.dart';
import '../theme/app_theme.dart';
import '../widgets/animated_status_dot.dart';
import 'owner_menu_screen.dart';

class ProcessingCountdownScreen extends StatefulWidget {
  const ProcessingCountdownScreen({
    super.key,
    required this.processingEndsAt,
    required this.restaurantName,
  });

  final DateTime processingEndsAt;
  final String restaurantName;

  @override
  State<ProcessingCountdownScreen> createState() =>
      _ProcessingCountdownScreenState();
}

class _ProcessingCountdownScreenState extends State<ProcessingCountdownScreen> {
  Timer? _timer;
  Duration _remaining = Duration.zero;

  @override
  void initState() {
    super.initState();
    _tick();
    _timer = Timer.periodic(const Duration(seconds: 1), (_) => _tick());
  }

  void _tick() {
    final diff = widget.processingEndsAt.difference(DateTime.now());
    if (!mounted) return;
    setState(() {
      _remaining = diff.isNegative ? Duration.zero : diff;
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  String _format(Duration d) {
    final h = d.inHours;
    final m = d.inMinutes.remainder(60);
    final s = d.inSeconds.remainder(60);
    String two(int n) => n.toString().padLeft(2, '0');
    return '${two(h)}:${two(m)}:${two(s)}';
  }

  void _openOwnerMenu() {
    Navigator.of(context).push(
      FadeScalePageRoute(page: const OwnerMenuScreen()),
    );
  }

  @override
  Widget build(BuildContext context) {
    final parts = _format(_remaining).split(':');

    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            children: [
              const Spacer(),
              Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                decoration: BoxDecoration(
                  color: AppColors.accent.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(999),
                ),
                child: const Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    AnimatedStatusDot(),
                    SizedBox(width: 8),
                    Text(
                      'Our team is preparing your menu',
                      style: TextStyle(
                        fontWeight: FontWeight.w600,
                        color: AppColors.accentDark,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 32),
              Text(
                widget.restaurantName,
                style: Theme.of(context).textTheme.titleLarge?.copyWith(
                      fontWeight: FontWeight.w600,
                    ),
              ),
              const SizedBox(height: 24),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  for (var i = 0; i < 3; i++) ...[
                    if (i > 0)
                      const Padding(
                        padding: EdgeInsets.symmetric(horizontal: 8),
                        child: Text(
                          ':',
                          style: TextStyle(
                            fontSize: 36,
                            fontWeight: FontWeight.w300,
                            color: AppColors.muted,
                          ),
                        ),
                      ),
                    Column(
                      children: [
                        Text(
                          parts[i],
                          style: const TextStyle(
                            fontSize: 48,
                            fontWeight: FontWeight.w600,
                            fontFeatures: [FontFeature.tabularFigures()],
                          ),
                        ),
                        Text(
                          ['Hours', 'Minutes', 'Seconds'][i],
                          style: const TextStyle(
                            fontSize: 11,
                            fontWeight: FontWeight.w600,
                            color: AppColors.muted,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ],
                    ),
                  ],
                ],
              ),
              const Spacer(),
              OutlinedButton(
                onPressed: _openOwnerMenu,
                child: const Text('Review menu when ready'),
              ),
              const SizedBox(height: 12),
            ],
          ),
        ),
      ),
    );
  }
}
