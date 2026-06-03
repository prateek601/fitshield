import 'package:flutter/material.dart';

import '../api/mock_owner_menu_api.dart';
import '../models/dish_models.dart';
import '../screens/owner_submit_success_screen.dart';
import '../theme/app_theme.dart';
import '../utils/change_summary.dart';
import '../utils/review_progress.dart';
import '../widgets/dish_card.dart';
import '../widgets/shimmer_placeholder.dart';

class OwnerMenuScreen extends StatefulWidget {
  const OwnerMenuScreen({super.key});

  @override
  State<OwnerMenuScreen> createState() => _OwnerMenuScreenState();
}

class _OwnerMenuScreenState extends State<OwnerMenuScreen> {
  OwnerMenuJob? _job;
  List<Dish> _originalDishes = [];
  ReviewProgress? _reviewProgress;
  bool _loading = true;
  bool _submitting = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _reviewProgress?.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    if (mounted) {
      setState(() {
        _loading = true;
        _error = null;
      });
    }
    try {
      final job = await MockOwnerMenuApi.fetchOwnerMenu();
      if (!mounted) return;

      _reviewProgress?.dispose();
      final progress = ReviewProgress(job.dishes.length);
      if (job.ownerStatus == 'submitted_final') {
        progress.seedAll(job.dishes.map((d) => d.dishId));
      }

      setState(() {
        _job = job;
        _originalDishes = job.dishes
            .map(
              (d) => d.copyWith(
                ingredients: List.from(d.ingredients),
                tags: List.from(d.tags),
              ),
            )
            .toList();
        _reviewProgress = progress;
        _loading = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _error = 'Could not load menu.';
        _loading = false;
      });
    }
  }

  void _updateDish(Dish updated) {
    if (!mounted) return;
    final index = _job!.dishes.indexWhere((d) => d.dishId == updated.dishId);
    if (index < 0) return;
    setState(() {
      _job!.dishes[index] = updated;
    });
  }

  Future<void> _submit() async {
    final job = _job!;
    final changeCount = countMenuChanges(_originalDishes, job.dishes);

    final confirmed = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Submit for review?'),
        content: Text(
          changeCount == 0
              ? 'Submit ${job.dishes.length} dishes with no changes?'
              : 'You made changes to $changeCount dish${changeCount == 1 ? '' : 'es'}. '
                  'Submit ${job.dishes.length} dishes for final review?',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Confirm'),
          ),
        ],
      ),
    );
    if (!mounted || confirmed != true) return;

    setState(() => _submitting = true);
    try {
      await MockOwnerMenuApi.submitMenu();
      if (!mounted) return;
      await Navigator.of(context).pushReplacement(
        MaterialPageRoute<void>(
          builder: (_) => const OwnerSubmitSuccessScreen(),
        ),
      );
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _submitting = false;
        _error = 'Submission failed.';
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_submitting) {
      return const Scaffold(
        body: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              CircularProgressIndicator(color: AppColors.accent),
              SizedBox(height: 16),
              Text('Submitting…'),
            ],
          ),
        ),
      );
    }

    if (_loading) {
      return Scaffold(
        appBar: AppBar(title: const Text('My menu')),
        body: const Padding(
          padding: EdgeInsets.all(16),
          child: Column(
            children: [
              ShimmerPlaceholder(height: 8),
              SizedBox(height: 16),
              ShimmerPlaceholder(height: 88),
              SizedBox(height: 12),
              ShimmerPlaceholder(height: 88),
            ],
          ),
        ),
      );
    }

    if (_job?.ownerStatus == 'submitted_final') {
      return const OwnerSubmitSuccessScreen();
    }

    final job = _job!;
    final progress = _reviewProgress!;

    return Scaffold(
      appBar: AppBar(title: Text(job.restaurant.name)),
      body: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          ListenableBuilder(
            listenable: progress,
            builder: (context, _) {
              return Padding(
                padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      '${progress.reviewedCount} of ${progress.totalDishes} dishes reviewed',
                      style: const TextStyle(
                        fontWeight: FontWeight.w600,
                        fontSize: 14,
                      ),
                    ),
                    const SizedBox(height: 8),
                    ClipRRect(
                      borderRadius: BorderRadius.circular(999),
                      child: LinearProgressIndicator(
                        value: progress.progress,
                        minHeight: 8,
                        backgroundColor: AppColors.border,
                        color: AppColors.accent,
                      ),
                    ),
                    if (_error != null) ...[
                      const SizedBox(height: 8),
                      Text(
                        _error!,
                        style: const TextStyle(color: AppColors.danger),
                      ),
                    ],
                  ],
                ),
              );
            },
          ),
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              itemCount: job.dishes.length,
              itemBuilder: (context, index) {
                final dish = job.dishes[index];
                return DishCard(
                  key: ValueKey('dish_${dish.dishId}'),
                  dish: dish,
                  reviewProgress: progress,
                  onDishUpdated: _updateDish,
                );
              },
            ),
          ),
        ],
      ),
      floatingActionButton: ListenableBuilder(
        listenable: progress,
        builder: (context, _) {
          return FloatingActionButton.extended(
            onPressed: progress.allReviewed ? _submit : null,
            backgroundColor: AppColors.accent,
            disabledElevation: 0,
            icon: const Icon(Icons.send),
            label: const Text('Submit for review'),
          );
        },
      ),
    );
  }
}
