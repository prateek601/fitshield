import 'package:flutter/material.dart';

import '../models/dish_models.dart';
import '../theme/app_theme.dart';
import '../utils/review_progress.dart';
import 'edit_dish_bottom_sheet.dart';

/// One dish row — owns reviewed / edited display state.
class DishCard extends StatefulWidget {
  const DishCard({
    super.key,
    required this.dish,
    required this.reviewProgress,
    required this.onDishUpdated,
  });

  final Dish dish;
  final ReviewProgress reviewProgress;
  final ValueChanged<Dish> onDishUpdated;

  @override
  State<DishCard> createState() => DishCardState();
}

class DishCardState extends State<DishCard> {
  bool _reviewed = false;
  bool _edited = false;

  @override
  void initState() {
    super.initState();
    _edited = widget.dish.editedByOwner;
  }

  @override
  void didUpdateWidget(covariant DishCard oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.dish.editedByOwner != widget.dish.editedByOwner) {
      _edited = widget.dish.editedByOwner;
    }
  }

  Future<void> _onTap() async {
    if (!_reviewed) {
      if (!mounted) return;
      setState(() => _reviewed = true);
      widget.reviewProgress.markReviewed(widget.dish.dishId);
    }

    await EditDishBottomSheet.show(
      context,
      dish: widget.dish,
      onSaved: (updated) {
        if (!mounted) return;
        setState(() {
          _edited = true;
        });
        widget.onDishUpdated(updated);
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final d = widget.dish;
    final opacity = _reviewed ? 1.0 : 0.55;

    return Opacity(
      opacity: opacity,
      child: Card(
        margin: const EdgeInsets.only(bottom: 10),
        child: InkWell(
          onTap: _onTap,
          borderRadius: BorderRadius.circular(12),
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Icon(
                      _reviewed ? Icons.check_circle : Icons.circle_outlined,
                      color: _reviewed ? AppColors.accent : AppColors.muted,
                      size: 22,
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        d.name,
                        style: const TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                    if (_edited)
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 8,
                          vertical: 2,
                        ),
                        decoration: BoxDecoration(
                          color: const Color(0xFFDBEAFE),
                          borderRadius: BorderRadius.circular(4),
                        ),
                        child: const Text(
                          'Modified',
                          style: TextStyle(
                            fontSize: 10,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFF1E40AF),
                          ),
                        ),
                      ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  'Ingredients: ${d.ingredients.join(', ')}',
                  style: const TextStyle(fontSize: 13, color: AppColors.muted),
                ),
                const SizedBox(height: 4),
                Text(
                  '₹${d.price} · Qty ${d.qty}',
                  style: const TextStyle(fontSize: 14),
                ),
                if (d.tags.isNotEmpty) ...[
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 6,
                    runSpacing: 4,
                    children: d.tags
                        .map(
                          (t) => Chip(
                            label: Text(t, style: const TextStyle(fontSize: 11)),
                            visualDensity: VisualDensity.compact,
                            padding: EdgeInsets.zero,
                            materialTapTargetSize:
                                MaterialTapTargetSize.shrinkWrap,
                          ),
                        )
                        .toList(),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}
